// Política de profundidade do catálogo.
//
// Toda disciplina deve cobrir do básico ao avançado: pelo menos uma skill em
// cada nível (order_index 101–199 básico, 201–299 intermediário, 301+ avançado).
// Não há piso de número de subjects nem de skills totais: uma disciplina pequena
// mas completa nos três níveis é válida; uma disciplina grande presa em um único
// nível não é.
//
// Uso (na raiz do repositório):
//   node tools/quality/check-depth.mjs
//
// Exit code: 0 se todas as disciplinas cumprem; 1 caso contrário.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

export const DEPTH_POLICY = Object.freeze({
  levels: ['basic', 'intermediate', 'advanced'],
});

const CONTENT = path.join(process.cwd(), 'content');

const LEVEL_LABELS = {
  basic: 'skills básicas',
  intermediate: 'skills intermediárias',
  advanced: 'skills avançadas',
};

export function levelOf(orderIndex) {
  if (orderIndex >= 301) return 'advanced';
  if (orderIndex >= 201) return 'intermediate';
  return 'basic';
}

/** Lê o catálogo e devolve as contagens por disciplina. */
export function measureDisciplines(contentDir = CONTENT) {
  const disciplines = new Map();
  for (const disc of readdirSync(contentDir)) {
    const discDir = path.join(contentDir, disc);
    if (!statSync(discDir).isDirectory()) continue;
    const counts = { subjects: 0, skills: 0, basic: 0, intermediate: 0, advanced: 0 };
    for (const slug of readdirSync(discDir)) {
      const subjectDir = path.join(discDir, slug);
      if (!statSync(subjectDir).isDirectory()) continue;
      const skillsPath = path.join(subjectDir, 'skills.yml');
      let yml;
      try {
        yml = readFileSync(skillsPath, 'utf8');
      } catch {
        continue;
      }
      counts.subjects++;
      // O order_index do topo é o do subject; só as linhas indentadas são skills.
      for (const m of yml.matchAll(/^ {4}order_index: (\d+)/gm)) {
        counts.skills++;
        counts[levelOf(Number(m[1]))]++;
      }
    }
    if (counts.subjects > 0) disciplines.set(disc, counts);
  }
  return disciplines;
}

/** Lista as violações da política para um mapa disciplina -> contagens. */
export function violations(disciplines, policy = DEPTH_POLICY) {
  const problems = [];
  for (const [disc, c] of disciplines) {
    for (const level of policy.levels) {
      if (c[level] === 0) {
        problems.push(`${disc}: sem ${LEVEL_LABELS[level]} (order_index do nível ausente)`);
      }
    }
  }
  return problems;
}

function main() {
  const disciplines = measureDisciplines();
  if (disciplines.size === 0) {
    console.error('Nenhuma disciplina encontrada em content/.');
    process.exit(1);
  }
  const width = Math.max(...[...disciplines.keys()].map((d) => d.length));
  console.log('Disciplina'.padEnd(width) + '  subjects  skills  básico  inter  avançado');
  for (const [disc, c] of [...disciplines].sort(([a], [b]) => a.localeCompare(b))) {
    console.log(
      disc.padEnd(width) +
        String(c.subjects).padStart(10) +
        String(c.skills).padStart(8) +
        String(c.basic).padStart(8) +
        String(c.intermediate).padStart(7) +
        String(c.advanced).padStart(10)
    );
  }
  const problems = violations(disciplines);
  if (problems.length > 0) {
    console.error('\nPolítica de profundidade violada:');
    for (const p of problems) console.error(`  - ${p}`);
    process.exit(1);
  }
  console.log('\nOK: todas as disciplinas cumprem a política de profundidade.');
}

main();
