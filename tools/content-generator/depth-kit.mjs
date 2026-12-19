// Kit de geração determinística para temas de trilha completa.
//
// Cada spec em depth-specs/<disciplina>/<tema>.mjs descreve:
//   - metadados do tema (título, descrição, recursos externos);
//   - skills com 3+ pares [conceito, definição correta, erro comum];
//   - fórmulas opcionais e aplicações (mc/tf/numeric) opcionais.
//
// A partir disso o kit gera:
//   - skills.yml;
//   - uma lição Markdown por skill (sem H1, só teoria e exemplo);
//   - exatamente 10 questões por skill, com IDs <skill>-g01..g10.
//
// O RNG é local e semeado pelo ID da questão (não usa o RNG global de
// lib.mjs), então a saída não depende da ordem de geração dos arquivos.
import { optionValueKey, toYaml, yamlString } from './lib.mjs';

const LETTERS = ['a', 'b', 'c', 'd'];

export const LEVELS = Object.freeze({
  basic: { min: 101, max: 200, label: 'básico' },
  intermediate: { min: 201, max: 300, label: 'intermediário' },
  advanced: { min: 301, max: Number.MAX_SAFE_INTEGER, label: 'avançado' },
});

export function levelOf(orderIndex) {
  if (!Number.isInteger(orderIndex) || orderIndex < 0) {
    throw new Error(`order_index inválido: ${orderIndex}`);
  }
  if (orderIndex >= 301) return 3;
  if (orderIndex >= 201) return 2;
  return 1;
}

export function levelLabel(orderIndex) {
  return ['básico', 'intermediário', 'avançado'][levelOf(orderIndex) - 1];
}

function hashString(value) {
  let h = 2166136261;
  const text = String(value);
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** RNG local determinístico para funções `apps(ctx)` das specs. */
export function makeAppContext(seedText) {
  const rng = mulberry32(hashString(seedText));
  const randint = (min, max) => {
    if (!Number.isInteger(min) || !Number.isInteger(max) || max < min) {
      throw new Error(`randint inválido: ${min}..${max}`);
    }
    return Math.floor(rng() * (max - min + 1)) + min;
  };
  const pick = (list) => {
    if (!Array.isArray(list) || list.length === 0) {
      throw new Error('pick espera uma lista não vazia');
    }
    return list[Math.floor(rng() * list.length)];
  };
  const shuffle = (list) => {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  const decimal = (value) => {
    const n = Number(value);
    if (!Number.isFinite(n)) throw new Error(`decimal inválido: ${value}`);
    return String(Math.round(n * 1000) / 1000).replace('.', ',');
  };
  return { rng, randint, pick, shuffle, decimal };
}

function shuffled(list, seedText) {
  const rng = mulberry32(hashString(seedText));
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function requireText(value, what) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${what}: texto obrigatório ausente`);
  }
  return value.trim();
}

function ensureDistinctTexts(texts, what) {
  const seen = new Map();
  for (const text of texts) {
    const key = optionValueKey(text);
    if (seen.has(key)) {
      throw new Error(`${what}: opções repetidas/equiparadas — "${text}" e "${seen.get(key)}"`);
    }
    seen.set(key, text);
  }
}

function formatNumericValue(value) {
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new Error(`valor numérico inválido: ${value}`);
    if (Number.isInteger(value)) return { type: 'exact_integer', value };
    const rounded = Math.round(value * 1000) / 1000;
    return { type: 'exact_value', value: String(rounded).replace('.', ',') };
  }
  const text = requireText(value, 'gabarito numérico').replace('.', ',');
  if (/^-?\d+\/\d+$/.test(text)) return { type: 'exact_value', value: text };
  if (/^-?\d+$/.test(text)) return { type: 'exact_integer', value: Number(text) };
  if (/^-?\d+,\d+$/.test(text)) return { type: 'exact_value', value: text };
  throw new Error(`gabarito numérico não reconhecido: ${value}`);
}

function toNumericAnswer(value, answerType) {
  if (value !== null && typeof value === 'object') {
    throw new TypeError('numeric espera um valor escalar; use apps com value/número, não objeto');
  }
  if (answerType === 'exact_integer') {
    const n = Number(value);
    if (!Number.isInteger(n)) throw new Error(`exact_integer exige inteiro: ${value}`);
    return { type: 'exact_integer', value: n };
  }
  if (answerType === 'exact_value') {
    const text = typeof value === 'number'
      ? String(Math.round(value * 1000) / 1000).replace('.', ',')
      : requireText(value, 'gabarito exact_value').replace('.', ',');
    return { type: 'exact_value', value: text };
  }
  if (answerType != null) throw new Error(`answerType desconhecido: ${answerType}`);
  return formatNumericValue(value);
}

function materialize(app, id, skillId, defaultDifficulty) {
  const difficulty = app.difficulty ?? defaultDifficulty;
  if (!['easy', 'medium', 'hard'].includes(difficulty)) {
    throw new Error(`${id}: difficulty inválida (${difficulty})`);
  }
  if (app.type === 'mc') {
    const statement = requireText(app.statement, `${id} [mc] statement`);
    const correct = requireText(app.correct, `${id} [mc] correct`);
    if (!Array.isArray(app.wrong) || app.wrong.length !== 3) {
      throw new Error(`${id}: mc exige exatamente 3 distratores em wrong`);
    }
    const wrong = app.wrong.map((w, i) => requireText(w, `${id} [mc] wrong[${i}]`));
    ensureDistinctTexts([correct, ...wrong], id);
    const explanation = requireText(app.explanation, `${id} explanation`);
    const entries = [{ text: correct, correct: true }, ...wrong.map((text) => ({ text, correct: false }))];
    const order = shuffled(entries.map((_, i) => i), `${id}:options`);
    const options = order.map((idx, slot) => ({ id: LETTERS[slot], text: entries[idx].text }));
    const answer = options[order.findIndex((idx) => entries[idx].correct)].id;
    return {
      id, type: 'multiple_choice', difficulty, skills: [skillId], statement, options, answer, explanation,
    };
  }
  if (app.type === 'tf') {
    if (typeof app.answer !== 'boolean') throw new Error(`${id}: tf exige answer booleano`);
    return {
      id,
      type: 'true_false',
      difficulty,
      skills: [skillId],
      statement: requireText(app.statement, `${id} [tf] statement`),
      answer: app.answer,
      explanation: requireText(app.explanation, `${id} explanation`),
    };
  }
  if (app.type === 'numeric') {
    let statement = requireText(app.statement, `${id} [numeric] statement`);
    if (!/responda/i.test(statement)) statement += ' (responda apenas com o número)';
    return {
      id,
      type: 'numeric',
      difficulty,
      skills: [skillId],
      statement,
      answer: toNumericAnswer(app.value, app.answerType),
      explanation: requireText(app.explanation, `${id} explanation`),
    };
  }
  throw new Error(`${id}: tipo de aplicação desconhecido (${app.type})`);
}

function validateSkillBasics(skill, subject) {
  requireText(skill.id, `${subject}: skill sem id`);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(skill.id)) {
    throw new Error(`${subject}/${skill.id}: id deve ser kebab-case`);
  }
  requireText(skill.name, `${skill.id}: name`);
  requireText(skill.description, `${skill.id}: description`);
  if (!Number.isInteger(skill.order) || skill.order < 0) {
    throw new Error(`${skill.id}: order inválido`);
  }
  if (!Array.isArray(skill.concepts) || skill.concepts.length < 3) {
    throw new Error(`${skill.id}: informe ao menos 3 conceitos [termo, correta, erro comum]`);
  }
  for (const [i, row] of skill.concepts.entries()) {
    if (!Array.isArray(row) || row.length !== 3) {
      throw new Error(`${skill.id}: concepts[${i}] deve ser [termo, correta, erro comum]`);
    }
    requireText(row[0], `${skill.id}: concepts[${i}][0]`);
    requireText(row[1], `${skill.id}: concepts[${i}][1]`);
    requireText(row[2], `${skill.id}: concepts[${i}][2]`);
  }
  if (skill.formulas != null && !Array.isArray(skill.formulas)) {
    throw new Error(`${skill.id}: formulas deve ser lista`);
  }
  for (const [i, f] of (skill.formulas ?? []).entries()) {
    requireText(f, `${skill.id}: formulas[${i}]`);
  }
}

/**
 * Política de aplicações autorais por skill: cada skill precisa de questões
 * próprias (apps), não só das variações conceituais do template. Skills com
 * fórmulas (quantitativas) exigem uma aplicação a mais.
 */
export const APP_POLICY = Object.freeze({
  minApps: 2,
  minAppsWithFormulas: 3,
});

/** Resolve as apps de uma skill (array fixo ou função do contexto). */
export function resolveApps(skill, discipline, subject) {
  const ctx = makeAppContext(`${discipline}/${subject}/${skill.id}`);
  let apps = skill.apps;
  if (typeof apps === 'function') apps = apps(ctx);
  if (apps == null) apps = [];
  if (!Array.isArray(apps)) throw new Error(`${skill.id}: apps deve retornar lista`);
  return apps;
}

/** Garante a política de apps autorais e devolve a lista resolvida. */
export function checkAppPolicy(skill, discipline, subject) {
  const apps = resolveApps(skill, discipline, subject);
  const min = Array.isArray(skill.formulas) && skill.formulas.length > 0
    ? APP_POLICY.minAppsWithFormulas
    : APP_POLICY.minApps;
  if (apps.length < min) {
    throw new Error(
      `${skill.id}: ${apps.length} aplicação(ões) autoral(is) (mínimo ${min} para ` +
      `${min === APP_POLICY.minAppsWithFormulas ? 'skill com fórmulas' : 'skill'})`
    );
  }
  return apps;
}

/** Valida e gera as 10 questões de uma skill. */
export function buildSkillQuestions(skill, subjectEngine, subjectTerms) {
  validateSkillBasics(skill, subjectEngine.subject);
  const apps = resolveApps(skill, subjectEngine.discipline, subjectEngine.subject);
  if (apps.length > 10) throw new Error(`${skill.id}: apps retornou ${apps.length} questões (máximo 10)`);

  const level = levelOf(skill.order);
  const levelDefaults = [1, 2, 3];
  const defaultAppDifficulty = level === 1 ? 'easy' : level === 2 ? 'medium' : 'hard';
  const cycles = [
    ['easy', 'easy', 'medium', 'medium'],
    ['easy', 'medium', 'medium', 'hard'],
    ['medium', 'medium', 'hard', 'hard'],
  ];
  const cycle = cycles[level - 1];

  const descriptors = [];
  for (const app of apps) {
    descriptors.push({ kind: 'app', app });
  }

  const concepts = skill.concepts;
  const termsInSkill = concepts.map((c) => c[0].trim());
  const extraTerms = (subjectTerms ?? []).filter((t) => !termsInSkill.includes(t));

  for (let ci = 0; ci < concepts.length && descriptors.length < 10; ci++) {
    const [rawTerm, rawCorrect, rawWrong] = concepts[ci];
    const term = rawTerm.trim();
    const correct = rawCorrect.trim();
    const wrong = rawWrong.trim();

    // 1) múltipla escolha direta: definição correta + erro comum + definições de
    // outros conceitos da mesma skill.
    if (descriptors.length < 10) {
      const otherDefs = [];
      for (let k = 1; k < concepts.length && otherDefs.length < 2; k++) {
        const cand = concepts[(ci + k) % concepts.length][1].trim();
        if (cand !== correct && !otherDefs.includes(cand)) otherDefs.push(cand);
      }
      const wrongs = [wrong, ...otherDefs].slice(0, 3);
      if (wrongs.length < 3) throw new Error(`${skill.id}: conceitos insuficientes para distratores de ${term}`);
      ensureDistinctTexts([correct, ...wrongs], `${skill.id}: mc direta de ${term}`);
      descriptors.push({
        kind: 'mcDef',
        difficulty: cycle[0],
        statement: `Em relação a ${term}, qual afirmação está correta?`,
        correct,
        wrongs,
        explanation: `${term}: ${correct}.`,
      });
    }
    // 2) verdadeiro/falso verdadeira.
    if (descriptors.length < 10) {
      descriptors.push({
        kind: 'tfTrue',
        difficulty: cycle[1],
        statement: `${term}: ${correct}.`,
        answer: true,
        explanation: `Correto. ${term}: ${correct}.`,
      });
    }
    // 3) múltipla escolha inversa: descrição -> conceito.
    if (descriptors.length < 10) {
      const candidates = [...termsInSkill.filter((t) => t !== term), ...extraTerms];
      const wrongTerms = [];
      for (const cand of candidates) {
        if (cand === term || wrongTerms.includes(cand)) continue;
        if (optionValueKey(cand) === optionValueKey(term)) continue;
        if (wrongTerms.some((w) => optionValueKey(w) === optionValueKey(cand))) continue;
        wrongTerms.push(cand);
        if (wrongTerms.length === 3) break;
      }
      if (wrongTerms.length < 3) {
        throw new Error(`${skill.id}: não há 3 conceitos distintos para os distratores de ${term}`);
      }
      descriptors.push({
        kind: 'mcReverse',
        difficulty: cycle[2],
        statement: `Qual conceito corresponde à descrição: ${correct}?`,
        correct: term,
        wrongs: wrongTerms,
        explanation: `A descrição corresponde a ${term}: ${correct}.`,
      });
    }
    // 4) verdadeiro/falso falsa.
    if (descriptors.length < 10) {
      descriptors.push({
        kind: 'tfFalse',
        difficulty: cycle[3],
        statement: `${term}: ${wrong}.`,
        answer: false,
        explanation: `Incorreto. ${term}: ${correct}. A formulação "${wrong}" é um erro comum.`,
      });
    }
    if (descriptors.length >= 10) break;
  }

  if (descriptors.length < 10) {
    throw new Error(`${skill.id}: só foi possível gerar ${descriptors.length} questões (meta: 10)`);
  }

  return descriptors.slice(0, 10).map((desc, index) => {
    const id = `${skill.id}-g${String(index + 1).padStart(2, '0')}`;
    if (desc.kind === 'app') {
      return materialize(desc.app, id, skill.id, defaultAppDifficulty);
    }
    if (desc.kind === 'tfTrue' || desc.kind === 'tfFalse') {
      return {
        id,
        type: 'true_false',
        difficulty: desc.difficulty,
        skills: [skill.id],
        statement: desc.statement,
        answer: desc.answer,
        explanation: desc.explanation,
      };
    }
    const entries = [{ text: desc.correct, correct: true }, ...desc.wrongs.map((text) => ({ text, correct: false }))];
    const order = shuffled(entries.map((_, i) => i), `${id}:options`);
    const options = order.map((idx, slot) => ({ id: LETTERS[slot], text: entries[idx].text }));
    const answer = options[order.findIndex((idx) => entries[idx].correct)].id;
    return {
      id,
      type: 'multiple_choice',
      difficulty: desc.difficulty,
      skills: [skill.id],
      statement: desc.statement,
      options,
      answer,
      explanation: desc.explanation,
    };
  });
}

/** Gera todas as questões de um subject (10 por skill, na ordem de skills). */
export function makeQuestions(spec) {
  validateSpec(spec);
  const subjectTerms = [];
  for (const skill of spec.skills) {
    for (const row of skill.concepts) subjectTerms.push(row[0].trim());
  }
  const uniqueTerms = [...new Set(subjectTerms)];
  const questions = [];
  for (const skill of spec.skills) {
    const qs = buildSkillQuestions(skill, spec, uniqueTerms);
    if (qs.length !== 10) throw new Error(`${skill.id}: ${qs.length} questões geradas (esperado 10)`);
    questions.push(...qs);
  }
  return questions;
}

export function validateSpec(spec) {
  if (!spec || typeof spec !== 'object') throw new Error('spec inválida');
  requireText(spec.discipline, 'spec.discipline');
  requireText(spec.subject, 'spec.subject');
  requireText(spec.title, `${spec.subject}: title`);
  requireText(spec.description, `${spec.subject}: description`);
  if (!Number.isInteger(spec.orderIndex) || spec.orderIndex < 0) {
    throw new Error(`${spec.subject}: orderIndex inválido`);
  }
  if (!Array.isArray(spec.resources) || spec.resources.length === 0) {
    throw new Error(`${spec.subject}: informe ao menos um recurso externo`);
  }
  const urls = new Set();
  for (const [i, r] of spec.resources.entries()) {
    requireText(r.title, `${spec.subject}: resources[${i}].title`);
    const url = requireText(r.url, `${spec.subject}: resources[${i}].url`);
    if (!/^https?:\/\//i.test(url)) throw new Error(`${spec.subject}: URL inválida ${url}`);
    if (urls.has(url)) throw new Error(`${spec.subject}: URL duplicada ${url}`);
    urls.add(url);
    if (!['article', 'video'].includes(r.kind)) {
      throw new Error(`${spec.subject}: kind inválido em resources[${i}] (${r.kind})`);
    }
  }
  if (!Array.isArray(spec.skills) || spec.skills.length === 0) {
    throw new Error(`${spec.subject}: skills vazio`);
  }
  const ids = new Set();
  for (const skill of spec.skills) {
    validateSkillBasics(skill, spec.subject);
    if (ids.has(skill.id)) throw new Error(`${spec.subject}: id repetido ${skill.id}`);
    ids.add(skill.id);
  }
}

export function makeSkillsYml(spec) {
  validateSpec(spec);
  const out = [];
  out.push('# gerado por tools/content-generator/depth-build.mjs — edite o spec em depth-specs/');
  out.push(`discipline: ${spec.discipline}`);
  out.push(`subject: ${spec.subject}`);
  out.push(`order_index: ${spec.orderIndex}`);
  out.push(`title: "${yamlString(spec.title)}"`);
  out.push(`description: "${yamlString(spec.description)}"`);
  out.push('');
  out.push('resources:');
  for (const r of spec.resources) {
    out.push(`  - title: "${yamlString(r.title)}"`);
    out.push(`    url: "${yamlString(r.url)}"`);
    out.push(`    kind: ${r.kind}`);
  }
  out.push('');
  out.push('skills:');
  for (const skill of spec.skills) {
    out.push(`  - id: ${skill.id}`);
    out.push(`    name: "${yamlString(skill.name)}"`);
    out.push(`    description: "${yamlString(skill.description)}"`);
    out.push(`    order_index: ${skill.order}`);
    const prereqs = Array.isArray(skill.prerequisites) ? skill.prerequisites : [];
    out.push(`    prerequisites: [${prereqs.join(', ')}]`);
    out.push('');
  }
  return out.join('\n');
}

export function makeLesson(spec, skill, questions) {
  validateSkillBasics(skill, spec.subject);
  const level = levelLabel(skill.order);
  const context = spec.context?.trim()
    ? spec.context.trim()
    : `Este tema aprofunda ${spec.title}, conectando definições, relações e aplicações verificáveis.`;
  const lines = [];
  lines.push('---');
  lines.push(`skill: ${skill.id}`);
  lines.push(`title: "${yamlString(skill.name)}"`);
  lines.push('---');
  lines.push('');
  lines.push(context);
  lines.push('');
  lines.push(`**Neste tópico:** ${skill.description} Este tópico pertence ao tema **${spec.title}** e está no nível **${level}**.`);
  lines.push('');
  lines.push('### Conceitos essenciais');
  lines.push('');
  for (const [term, correct] of skill.concepts) {
    lines.push(`- **${term.trim()}** — ${correct.trim()}.`);
  }
  lines.push('');
  if (Array.isArray(skill.formulas) && skill.formulas.length > 0) {
    lines.push('### Fórmulas e propriedades');
    lines.push('');
    for (const formula of skill.formulas) {
      const f = formula.trim();
      lines.push(f.endsWith('.') ? `- ${f}` : `- ${f}.`);
    }
    lines.push('');
  }
  lines.push('### Exemplo');
  lines.push('');
  const appQ = questions.find((q) => q.type === 'numeric') ?? questions[0];
  if (appQ) {
    let resolution = appQ.explanation;
    if (appQ.type === 'numeric') {
      const v = appQ.answer.value;
      resolution = `${appQ.explanation} Resposta: ${String(v).replace('.', ',')}.`;
    }
    lines.push(`**Pergunta:** ${appQ.statement}`);
    lines.push('');
    lines.push(`**Resolução:** ${resolution}`);
  } else {
    const [term, correct, wrong] = skill.concepts[0];
    lines.push(`**Pergunta:** Em relação a ${term.trim()}, qual afirmação está correta?`);
    lines.push('');
    lines.push(`**Resolução:** ${correct.trim()}. A formulação "${wrong.trim()}" é um erro comum e contraria essa definição.`);
  }
  lines.push('');
  return lines.join('\n');
}

export function makeQuestionsYml(questions) {
  return `questions:\n${toYaml(questions)}\n`;
}
