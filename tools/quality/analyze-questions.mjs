// Análise de qualidade editorial + cobertura do banco de questões.
//
// O importador (Java) já valida estrutura: IDs, tipos, skills, gabarito
// coerente, referências. O teste frontend content-math valida o LaTeX em modo
// estrito. Este cobre o que nenhum dos dois cobre — a QUALIDADE editorial:
//
//   - distrator numericamente/textualmente igual ao gabarito (inclusive
//     frações equivalentes, como 4/10 = 2/5 = 0.4, e \frac{a}{b});
//   - distratores duplicados entre si;
//   - common_error no lugar errado (correto não tem "erro comum");
//   - enunciado/explicação truncados ou sem pontuação;
//   - questões numéricas exact_integer com valor não inteiro;
//   - enunciados duplicados no catálogo;
//   - distribuição de dificuldade por skill;
//   - cobertura por tema (meta: 10 questões por skill) e ranking dos temas
//     não cobertos por impacto a jusante (habilidades que dependem deles).
//
// Uso (na raiz do repositório):
//   node tools/quality/analyze-questions.mjs            # relatório completo
//   node tools/quality/analyze-questions.mjs --rank     # ordem dos temas a cobrir
//   node tools/quality/analyze-questions.mjs --json     # saída machine-readable
//
// Exit code: 1 se houver ERROS editoriais (bloqueiam publicação); avisos não.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, 'content');
const require = createRequire(path.join(ROOT, 'frontend', 'noop.js'));
let yaml;
try {
  yaml = require('js-yaml');
} catch {
  console.error('js-yaml não encontrado em frontend/node_modules (rode npm ci em frontend/).');
  process.exit(2);
}

const META_QUESTOES_POR_SKILL = 10;

// ---------------------------------------------------------------- carregamento

// Mesma regra de descoberta do importador: um subject é qualquer diretório
// com skills.yml; o diretório pai é a disciplina (content/mathematics/<tema>).
function loadCatalog() {
  const themes = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const sub = path.join(dir, entry.name);
      const skillsPath = path.join(sub, 'skills.yml');
      if (existsSync(skillsPath)) {
        const doc = yaml.load(readFileSync(skillsPath, 'utf8'));
        const questionsPath = path.join(sub, 'questions', 'questoes.yml');
        const questions = existsSync(questionsPath)
          ? (yaml.load(readFileSync(questionsPath, 'utf8'))?.questions ?? [])
          : [];
        themes.push({
          slug: entry.name,
          discipline: path.basename(dir),
          title: doc.title ?? entry.name,
          skills: doc.skills ?? [],
          questions,
          hasQuestionsFile: existsSync(questionsPath),
        });
      } else {
        walk(sub);
      }
    }
  };
  walk(CONTENT);
  return themes;
}

// ------------------------------------------------------------- normalização

const DOLLAR_MARK = '\u0001';
const maskDollars = (t) => t.replace(/\\\$/g, DOLLAR_MARK);

function rationalKey(num, den) {
  if (den < 0) { num = -num; den = -den; }
  const g = gcd(Math.abs(num), den) || 1;
  return `@${num / g}/${den / g}`;
}

function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

// Chave canônica de valor de alternativa (mesma lógica da guarda do gerador em
// tools/content-generator/lib.mjs): frações (incl. \frac{a}{b}), decimais
// (vírgula ou ponto) e milhar pt-BR comparam por valor racional —
// 0.5 = 1/2 = 2/4; 7.000 = 7000 ≠ 7. Texto não numérico: minúsculas.
function normalizeOption(text) {
  let t = maskDollars(text)
    .replace(/\\%/g, '%')
    .replace(/%/g, '')
    .replace(/R\s*/g, '')
    .toLowerCase()
    .replace(/\s+/g, '');
  t = t.replace(/\\d?frac\{(-?\d+)\}\{(\d+)\}/g, '$1/$2');
  t = t.replace(/[{}$]/g, '');
  const frac = t.match(/^(-?\d+)\/(\d+)$/);
  if (frac && Number(frac[2]) !== 0) return rationalKey(Number(frac[1]), Number(frac[2]));
  // Separador de milhar pt-BR: parte inteira sem zero à esquerda e grupos de
  // exatamente 3 dígitos (7.000 = sete mil; 1.000.000 = um milhão). Sem isso,
  // "7.000" colide com "7" — falso positivo em questões de números grandes.
  if (/^(-?[1-9]\d*)([.,]\d{3})+$/.test(t)) return rationalKey(Number(t.replace(/[.,]/g, '')), 1);
  const dec = t.match(/^(-?\d+)?[.,](\d+)$/);
  if (dec) {
    const sign = t.startsWith('-') ? -1 : 1;
    const intDigits = dec[1] ? dec[1].replace('-', '') : '0';
    return rationalKey(sign * Number(intDigits + dec[2]), 10 ** dec[2].length);
  }
  if (/^-?\d+$/.test(t)) return rationalKey(Number(t), 1);
  return t;
}

// ------------------------------------------------------------------ análise

// Enunciados já vistos no catálogo inteiro (chave: minúsculas) — duplicados
// valem aviso mesmo entre temas diferentes.
const globalStatements = new Map();

function analyzeTheme(theme) {
  const issues = [];
  const add = (severity, questionId, message) =>
    issues.push({ severity, theme: theme.slug, questionId, message });

  const bySkill = new Map();

  for (const q of theme.questions) {
    const id = q.id ?? '(sem id)';
    const statement = (q.statement ?? '').trim();
    const explanation = (q.explanation ?? '').trim();

    // enunciado — terminais aceitos: ? . ! … : ) (introdução de alternativas
    // ou instrução entre parênteses), com fechamento opcional de aspas.
    if (statement.length < 15) add('warn', id, `enunciado muito curto (${statement.length} chars)`);
    else if (!/[?.!…:)]["”']?$/.test(statement))
      add('warn', id, 'enunciado não termina com pontuação');

    // explicação
    if (explanation.length === 0) add('error', id, 'explicação vazia');
    else if (explanation.length < 20) add('warn', id, `explicação muito curta (${explanation.length} chars)`);

    // duplicação de enunciado no catálogo (mesmo tema ou entre temas)
    if (statement) {
      const key = statement.toLowerCase();
      const prev = globalStatements.get(key);
      if (prev) add('error', id, `enunciado duplicado de ${prev.id} (${prev.theme})`);
      else globalStatements.set(key, { theme: theme.slug, id });
    }

    if (q.type === 'multiple_choice') {
      const options = q.options ?? [];
      const answerId = q.answer;
      const correct = options.find((o) => o.id === answerId);
      if (!correct) {
        add('error', id, `answer "${answerId}" não existe nas alternativas`);
      } else {
        if (correct.common_error) add('error', id, 'common_error na alternativa correta');
        const correctKey = normalizeOption(correct.text ?? '');
        const seen = new Map([[correctKey, `gabarito "${correct.text}"`]]);
        for (const o of options) {
          if (o.id === answerId) continue;
          const key = normalizeOption(o.text ?? '');
          if (seen.has(key)) {
            add('error', id, `distrator "${o.text}" equivalente a ${seen.get(key)}`);
          } else {
            seen.set(key, `distrator "${o.text}"`);
          }
        }
        if (options.length < 4) add('warn', id, `apenas ${options.length} alternativas (meta: 4)`);
      }
    } else if (q.type === 'numeric') {
      const answer = q.answer ?? {};
      if (answer.type === 'exact_integer' && !Number.isInteger(Number(answer.value)))
        add('error', id, `exact_integer com valor não inteiro: ${answer.value}`);
    } else if (q.type === 'true_false') {
      const ok = q.answer === true || q.answer === false || q.answer === 'true' || q.answer === 'false';
      if (!ok) add('error', id, `answer true_false inválido: ${JSON.stringify(q.answer)}`);
    }

    for (const skill of q.skills ?? []) {
      if (!bySkill.has(skill)) bySkill.set(skill, []);
      bySkill.get(skill).push(q.difficulty ?? '?');
    }
  }

  // dificuldade uniforme por skill
  for (const [skill, difficulties] of bySkill) {
    const uniq = new Set(difficulties);
    if (difficulties.length >= 5 && uniq.size === 1)
      add('warn', `(skill ${skill})`, `todas as ${difficulties.length} questões com dificuldade "${difficulties[0]}"`);
  }

  return issues;
}

function coverage(themes) {
  return themes.map((t) => {
    const perSkill = new Map(t.skills.map((s) => [s.id ?? s.code, 0]));
    for (const q of t.questions) for (const s of q.skills ?? []) if (perSkill.has(s)) perSkill.set(s, perSkill.get(s) + 1);
    const gaps = [...perSkill.entries()].filter(([, n]) => n < META_QUESTOES_POR_SKILL);
    return {
      slug: t.slug,
      title: t.title,
      skills: t.skills.length,
      questions: t.questions.length,
      skillsComQuestoes: [...perSkill.values()].filter((n) => n > 0).length,
      gaps: gaps.length,
      completo: gaps.length === 0,
    };
  });
}

// ------------------------------------------------- ranking por dependências

function rankUncovered(themes, covBySlug) {
  // Grafo reverso: skill -> skills que a citam como pré-requisito.
  const dependentsMap = new Map();
  const allSkills = [];
  for (const t of themes) {
    for (const s of t.skills) {
      const code = s.id ?? s.code;
      allSkills.push(code);
      dependentsMap.set(code, dependentsMap.get(code) ?? []);
      for (const p of s.prerequisites ?? []) {
        dependentsMap.set(p, [...(dependentsMap.get(p) ?? []), code]);
      }
    }
  }
  // Descendentes de uma skill = habilidades que dependem dela, direta ou
  // indiretamente (fecho transitivo no grafo reverso).
  const descendantsOf = (code) => {
    const seen = new Set();
    const stack = [...(dependentsMap.get(code) ?? [])];
    while (stack.length) {
      const cur = stack.pop();
      if (seen.has(cur)) continue;
      seen.add(cur);
      stack.push(...(dependentsMap.get(cur) ?? []));
    }
    return seen;
  };

  const rows = [];
  for (const t of themes) {
    if (covBySlug.get(t.slug)?.completo) continue;
    // Impacto do tema = união dos descendentes das suas skills (sem contar
    // duas vezes o que já é descendente de mais de uma skill do tema).
    const union = new Set();
    for (const s of t.skills) for (const d of descendantsOf(s.id ?? s.code)) union.add(d);
    rows.push({ slug: t.slug, title: t.title, skills: t.skills.length, impacto: union.size });
  }
  return rows.sort((a, b) => b.impacto - a.impacto || b.skills - a.skills);
}

// ------------------------------------------------------------------- output

const themes = loadCatalog();
const cov = coverage(themes);
const covBySlug = new Map(cov.map((c) => [c.slug, c]));
const allIssues = themes.flatMap(analyzeTheme);
const errors = allIssues.filter((i) => i.severity === 'error');
const warnings = allIssues.filter((i) => i.severity === 'warn');

const mode = process.argv[2];
if (mode === '--review') {
  // Dump legível para revisão humana de gabaritos (ROADMAP: "revisar gabaritos
  // e explicações com revisão humana antes de publicar"). Redirecione para um
  // arquivo: node tools/quality/analyze-questions.mjs --review > revisao.txt
  for (const t of themes) {
    if (t.questions.length === 0) continue;
    console.log(`\n# ${t.title} (${t.slug}) — ${t.questions.length} questões`);
    const bySkill = new Map();
    for (const q of t.questions) {
      const sk = q.skills?.[0] ?? '(sem skill)';
      if (!bySkill.has(sk)) bySkill.set(sk, []);
      bySkill.get(sk).push(q);
    }
    for (const [sk, qs] of bySkill) {
      console.log(`\n## ${sk} (${qs.length})`);
      for (const q of qs) {
        const ans = q.type === 'multiple_choice'
          ? (q.options.find((o) => o.id === q.answer)?.text ?? '?')
          : q.type === 'numeric' ? String(q.answer?.value ?? '?') : String(q.answer);
        console.log(`- [${q.type}/${q.difficulty}] ${q.id}`);
        console.log(`  Q: ${q.statement}`);
        console.log(`  Gabarito: ${ans}`);
        console.log(`  Explicação: ${q.explanation}`);
      }
    }
  }
  process.exit(0);
}
if (mode === '--rank') {
  console.log('Temas sem meta 10/skill, ordenados por impacto em habilidades dependentes:');
  for (const r of rankUncovered(themes, covBySlug)) {
    console.log(`  ${r.slug.padEnd(28)} skills=${String(r.skills).padStart(2)} impacto=${String(r.impacto).padStart(4)}  ${r.title}`);
  }
  process.exit(0);
}

const totals = {
  themes: themes.length,
  skills: themes.reduce((a, t) => a + t.skills.length, 0),
  questions: themes.reduce((a, t) => a + t.questions.length, 0),
  temasCompletos: cov.filter((c) => c.completo).length,
};
const typeCounts = {};
const diffCounts = {};
for (const t of themes) for (const q of t.questions) {
  typeCounts[q.type] = (typeCounts[q.type] ?? 0) + 1;
  diffCounts[q.difficulty] = (diffCounts[q.difficulty] ?? 0) + 1;
}

if (mode === '--json') {
  console.log(JSON.stringify({ totals, coverage: cov, types: typeCounts, difficulties: diffCounts, errors, warnings }, null, 1));
} else {
  console.log('== Cobertura por tema (meta: 10 questões por skill) ==');
  for (const c of cov.sort((a, b) => a.questions - b.questions)) {
    const mark = c.completo ? 'OK ' : ' gap';
    console.log(` ${mark} ${c.slug.padEnd(28)} skills=${String(c.skills).padStart(2)} questoes=${String(c.questions).padStart(3)} skills_com_questao=${String(c.skillsComQuestoes).padStart(2)}`);
  }
  console.log('\n== Totais ==');
  console.log(` ${totals.themes} temas, ${totals.skills} skills, ${totals.questions} questões, ${totals.temasCompletos} tema(s) completo(s)`);
  console.log(` tipos: ${JSON.stringify(typeCounts)}`);
  console.log(` dificuldades: ${JSON.stringify(diffCounts)}`);
  console.log(`\n== Problemas editoriais ==\n ERROS: ${errors.length} | AVISOS: ${warnings.length}`);
  for (const i of errors) console.log(` ERRO  [${i.theme}] ${i.questionId}: ${i.message}`);
  const byTheme = {};
  for (const w of warnings) (byTheme[w.theme] ??= []).push(w);
  for (const [theme, ws] of Object.entries(byTheme)) {
    console.log(` -- ${theme}: ${ws.length} aviso(s)`);
    for (const w of ws.slice(0, 8)) console.log(`    AVISO ${w.questionId}: ${w.message}`);
    if (ws.length > 8) console.log(`    ... e mais ${ws.length - 8}`);
  }
}
process.exit(errors.length > 0 ? 1 : 0);