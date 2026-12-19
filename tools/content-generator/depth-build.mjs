// Gera skills.yml, lições e questões de todos os temas descritos em
// tools/content-generator/depth-specs/<disciplina>/<tema>.mjs.
//
// Uso (na raiz do repositório):
//   node tools/content-generator/depth-build.mjs                         # gera tudo
//   node tools/content-generator/depth-build.mjs --disc physics         # uma disciplina
//   node tools/content-generator/depth-build.mjs --subject physics/mecanica-analitica
//   node tools/content-generator/depth-build.mjs --check                 # só confere drift
//   node tools/content-generator/depth-build.mjs --list                  # lista specs
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  checkAppPolicy,
  levelOf,
  makeLesson,
  makeQuestions,
  makeQuestionsYml,
  makeSkillsYml,
  validateSpec,
} from './depth-kit.mjs';

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, 'content');
const SPECS = path.join(ROOT, 'tools', 'content-generator', 'depth-specs');
const MARKER = '# gerado por tools/content-generator/depth-build.mjs';

function parseArgs(argv) {
  const out = { check: false, list: false, disc: null, subject: null };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--check') out.check = true;
    else if (arg === '--list') out.list = true;
    else if (arg === '--disc') out.disc = argv[++i];
    else if (arg === '--subject') out.subject = argv[++i];
    else if (arg.startsWith('--subject=')) out.subject = arg.slice('--subject='.length);
    else if (arg.startsWith('--disc=')) out.disc = arg.slice('--disc='.length);
    else throw new Error(`Argumento desconhecido: ${arg}`);
  }
  if (out.disc && out.subject) throw new Error('Use --disc OU --subject, não ambos');
  return out;
}

function listSpecFiles({ disc, subject }) {
  if (!existsSync(SPECS)) return [];
  if (subject) {
    const [d, s] = subject.includes('/') ? subject.split('/') : [null, subject];
    if (!d || !s) throw new Error('Use --subject <disciplina>/<tema>');
    const file = path.join(SPECS, d, `${s}.mjs`);
    if (!existsSync(file)) throw new Error(`Spec não encontrado: ${path.relative(ROOT, file)}`);
    return [file];
  }
  const files = [];
  const discs = disc ? [disc] : readdirSync(SPECS).filter((d) => statSync(path.join(SPECS, d)).isDirectory());
  for (const d of discs) {
    const dir = path.join(SPECS, d);
    if (!existsSync(dir)) throw new Error(`Disciplina sem specs: ${d}`);
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.mjs')).sort()) {
      files.push(path.join(dir, f));
    }
  }
  return files;
}

async function loadSpecs(files) {
  const specs = [];
  for (const file of files) {
    const mod = await import(pathToFileURL(file).href);
    const spec = mod.default;
    validateSpec(spec);
    const rel = path.relative(SPECS, file);
    const [dirDisc, fileSubject] = rel.split(path.sep);
    const slug = fileSubject.replace(/\.mjs$/, '');
    if (spec.discipline !== dirDisc || spec.subject !== slug) {
      throw new Error(`${rel}: discipline/subject deve ser ${dirDisc}/${slug}`);
    }
    specs.push({ spec, file, rel });
  }
  return specs;
}

function scanExistingSkills(excludeSubjectDirs = new Set()) {
  const ids = new Map();
  if (!existsSync(CONTENT)) return ids;
  const discs = readdirSync(CONTENT).filter((d) => statSync(path.join(CONTENT, d)).isDirectory());
  for (const disc of discs) {
    const dir = path.join(CONTENT, disc);
    for (const slug of readdirSync(dir)) {
      const subjectDir = path.join(dir, slug);
      if (!statSync(subjectDir).isDirectory()) continue;
      const skillsPath = path.join(subjectDir, 'skills.yml');
      if (!existsSync(skillsPath)) continue;
      const key = `${disc}/${slug}`;
      if (excludeSubjectDirs.has(key)) continue;
      const yml = readFileSync(skillsPath, 'utf8');
      for (const m of yml.matchAll(/^  - id: (\S+)/gm)) {
        if (ids.has(m[1])) throw new Error(`skill duplicada no catálogo existente: ${m[1]}`);
        ids.set(m[1], key);
      }
    }
  }
  return ids;
}

function buildFiles(spec) {
  const questions = makeQuestions(spec);
  if (questions.length !== spec.skills.length * 10) {
    throw new Error(`${spec.discipline}/${spec.subject}: ${questions.length} questões (esperado ${spec.skills.length * 10})`);
  }
  const bySkill = new Map(spec.skills.map((s) => [s.id, []]));
  for (const q of questions) {
    if (q.skills.length !== 1) throw new Error(`${q.id}: questão de subject deve ter 1 skill`);
    const list = bySkill.get(q.skills[0]);
    if (!list) throw new Error(`${q.id}: skill desconhecida`);
    list.push(q);
  }
  for (const skill of spec.skills) {
    const list = bySkill.get(skill.id) ?? [];
    if (list.length !== 10) throw new Error(`${skill.id}: ${list.length} questões (esperado 10)`);
    for (let i = 0; i < 10; i++) {
      const expected = `${skill.id}-g${String(i + 1).padStart(2, '0')}`;
      if (list[i].id !== expected) throw new Error(`${skill.id}: id fora do padrão (${list[i].id})`);
    }
  }
  const files = new Map();
  files.set('skills.yml', makeSkillsYml(spec));
  for (const skill of spec.skills) {
    const name = `${String(skill.order).padStart(3, '0')}-${skill.id}.md`;
    files.set(path.join('lessons', name), makeLesson(spec, skill, bySkill.get(skill.id)));
  }
  files.set(path.join('questions', 'questoes.yml'), makeQuestionsYml(questions));
  return { files, questions };
}

function checkGenerated(targetDir, files) {
  const problems = [];
  for (const [rel, content] of files) {
    const file = path.join(targetDir, rel);
    if (!existsSync(file)) problems.push(`ausente: ${path.relative(ROOT, file)}`);
    else if (readFileSync(file, 'utf8') !== content) problems.push(`desatualizado: ${path.relative(ROOT, file)}`);
  }
  const lessonsDir = path.join(targetDir, 'lessons');
  if (existsSync(lessonsDir)) {
    for (const f of readdirSync(lessonsDir)) {
      if (f.endsWith('.md') && !files.has(path.join('lessons', f))) {
        problems.push(`lição obsoleta: ${path.relative(ROOT, path.join(lessonsDir, f))}`);
      }
    }
  }
  return problems;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const files = listSpecFiles(args);
  if (args.list) {
    for (const file of files) console.log(path.relative(ROOT, file).replace(/\\/g, '/'));
    return;
  }
  const loaded = await loadSpecs(files);
  if (loaded.length === 0) {
    console.log('Nenhum spec encontrado em tools/content-generator/depth-specs.');
    return;
  }

  const targets = loaded.map(({ spec }) => `${spec.discipline}/${spec.subject}`);
  const exclude = new Set(targets);
  const existingIds = scanExistingSkills(exclude);
  const seenSpecIds = new Map();
  const specSkillIds = new Set();
  for (const { spec, rel } of loaded) {
    for (const skill of spec.skills) {
      if (seenSpecIds.has(skill.id)) {
        throw new Error(`${rel}: id ${skill.id} repetido em ${seenSpecIds.get(skill.id)}`);
      }
      seenSpecIds.set(skill.id, rel);
      specSkillIds.add(skill.id);
      if (existingIds.has(skill.id)) {
        throw new Error(`${rel}: id ${skill.id} já existe em content/${existingIds.get(skill.id)}`);
      }
    }
  }
  for (const { spec, rel } of loaded) {
    for (const skill of spec.skills) {
      const reqs = Array.isArray(skill.prerequisites) ? skill.prerequisites : [];
      for (const req of reqs) {
        if (!specSkillIds.has(req) && !existingIds.has(req)) {
          throw new Error(`${rel}/${skill.id}: pré-requisito inexistente: ${req}`);
        }
      }
    }
  }

  // Ordem única por disciplina dentro dos subjects gerados e contra os existentes.
  const existingOrders = new Map();
  if (existsSync(CONTENT)) {
    for (const disc of readdirSync(CONTENT)) {
      const discDir = path.join(CONTENT, disc);
      if (!statSync(discDir).isDirectory()) continue;
      for (const slug of readdirSync(discDir)) {
        if (exclude.has(`${disc}/${slug}`)) continue;
        const skillsPath = path.join(discDir, slug, 'skills.yml');
        if (!existsSync(skillsPath)) continue;
        const m = readFileSync(skillsPath, 'utf8').match(/^order_index: (\d+)/m);
        if (m) existingOrders.set(`${disc}::${Number(m[1])}`, `${disc}/${slug}`);
      }
    }
  }
  const orders = new Map(existingOrders);
  for (const { spec, rel } of loaded) {
    const key = `${spec.discipline}::${spec.orderIndex}`;
    if (orders.has(key)) {
      throw new Error(`${rel}: orderIndex ${spec.orderIndex} repetido em ${orders.get(key)}`);
    }
    orders.set(key, rel);
  }

  let totalSkills = 0;
  let totalQuestions = 0;
  let problems = 0;
  for (const { spec } of loaded) {
    for (const skill of spec.skills) checkAppPolicy(skill, spec.discipline, spec.subject);
    const { files: outFiles, questions } = buildFiles(spec);
    const targetDir = path.join(CONTENT, spec.discipline, spec.subject);
    if (args.check) {
      const probs = checkGenerated(targetDir, outFiles);
      if (probs.length > 0) {
        problems += probs.length;
        console.error(`DRIFT ${spec.discipline}/${spec.subject}:`);
        for (const p of probs.slice(0, 8)) console.error(`  ${p}`);
        if (probs.length > 8) console.error(`  ... e mais ${probs.length - 8}`);
      }
      continue;
    }
    if (existsSync(targetDir)) {
      const skillsPath = path.join(targetDir, 'skills.yml');
      if (!existsSync(skillsPath) || !readFileSync(skillsPath, 'utf8').startsWith(MARKER)) {
        throw new Error(
          `Recusado: content/${spec.discipline}/${spec.subject} existe e não foi gerado por depth-build ` +
          '(não sobrescrevo tema curado manualmente)'
        );
      }
    }
    const lessonsDir = path.join(targetDir, 'lessons');
    if (existsSync(lessonsDir)) rmSync(lessonsDir, { recursive: true, force: true });
    for (const [rel, content] of outFiles) {
      const target = path.join(targetDir, rel);
      mkdirSync(path.dirname(target), { recursive: true });
      writeFileSync(target, content, 'utf8');
    }
    const basic = spec.skills.filter((s) => levelOf(s.order) === 1).length;
    const inter = spec.skills.filter((s) => levelOf(s.order) === 2).length;
    const adv = spec.skills.filter((s) => levelOf(s.order) === 3).length;
    totalSkills += spec.skills.length;
    totalQuestions += questions.length;
    console.log(
      `${args.subject ? 'OK' : 'gerado'} ${spec.discipline}/${spec.subject}: ` +
      `${spec.skills.length} skills (${basic}/${inter}/${adv}), ${outFiles.size - 2} lições, ${questions.length} questões`
    );
  }
  if (args.check) {
    if (problems > 0) {
      console.error(`${problems} divergência(s) entre specs e content/. Rode sem --check para regenerar.`);
      process.exit(1);
    }
    console.log(`OK: ${loaded.length} subjects em dia com os specs.`);
    return;
  }
  console.log(`Total gerado: ${loaded.length} subjects, ${totalSkills} skills, ${totalSkills} lições, ${totalQuestions} questões.`);
}

main().catch((err) => {
  console.error(`ERRO: ${err.message}`);
  process.exit(1);
});
