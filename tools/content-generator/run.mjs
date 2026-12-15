// Gera as questões de um tema e mescla com as curadas existentes.
// Uso: node tools/content-generator/run.mjs <generator.mjs> <questions.yml> [--write]
// Sem --write, apenas imprime um relatório do que seria gerado.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { toYaml } from './lib.mjs';

const [generator, target] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!generator || !target) {
  console.error('Uso: node run.mjs <generator.mjs> <questions.yml> [--write]');
  process.exit(1);
}

const gen = (await import(pathToFileURL(resolve(generator)).href)).default;
if (!Array.isArray(gen)) {
  console.error('O gerador deve exportar um array de questões (default export).');
  process.exit(1);
}

const targetPath = resolve(target);
const current = existsSync(targetPath) ? readFileSync(targetPath, 'utf8') : 'questions:\n';
const generatedYaml = toYaml(gen);

const existingIds = new Set([...current.matchAll(/^\s*- id: (\S+)/gm)].map((m) => m[1]));
const duplicates = gen.filter((q) => existingIds.has(q.id));
if (duplicates.length > 0) {
  console.error('ERRO: ids duplicados:', duplicates.map((q) => q.id).join(', '));
  process.exit(1);
}

const counts = {};
for (const q of gen) counts[q.skills[0]] = (counts[q.skills[0]] ?? 0) + 1;

console.log('Questões geradas:', gen.length);
for (const [skill, n] of Object.entries(counts)) {
  console.log(`  ${skill}: +${n}`);
}

if (process.argv.includes('--write')) {
  mkdirSync(dirname(targetPath), { recursive: true });
  const separator = current.endsWith('\n') ? '' : '\n';
  writeFileSync(targetPath, current + separator + generatedYaml, 'utf8');
  console.log('\nGravado em', targetPath);
} else {
  console.log('\n(simulação — rode com --write para alterar o arquivo)');
}
