// Lista enunciados duplicados entre skills/temas do catálogo.
//
// O analyze-questions trata duplicata como erro global; este utilitário é a
// visão focada: filtra por subject para trabalhar uma trilha por vez.
//
// Uso (na raiz do repositório):
//   node tools/quality/duplicates.mjs
//   node tools/quality/duplicates.mjs --subject mecanica-quantica --subject bioquimica
//
// Exit code: 1 se houver duplicata (depois do filtro); 0 caso contrário.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, 'content');

const subjects = [];
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === '--subject') subjects.push(process.argv[++i]);
  else throw new Error(`argumento desconhecido: ${process.argv[i]} (use --subject <slug>)`);
}
const filter = new Set(subjects);

function unquote(raw) {
  const text = raw.trim();
  if (text.length >= 2 && text.startsWith('"') && text.endsWith('"')) {
    return text.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  }
  return text;
}

function collect() {
  const entries = [];
  for (const disc of readdirSync(CONTENT)) {
    const discDir = path.join(CONTENT, disc);
    if (!statSync(discDir).isDirectory()) continue;
    for (const slug of readdirSync(discDir)) {
      const file = path.join(discDir, slug, 'questions', 'questoes.yml');
      let yml;
      try {
        yml = readFileSync(file, 'utf8');
      } catch {
        continue;
      }
      for (const block of yml.split(/^  - id: /m).slice(1)) {
        const id = block.match(/^(\S+)/)?.[1];
        const statement = block.match(/^    statement: (.*)$/m)?.[1];
        if (!id || !statement) continue;
        entries.push({ id, subject: slug, discipline: disc, statement: unquote(statement) });
      }
    }
  }
  return entries;
}

function main() {
  const byStatement = new Map();
  for (const entry of collect()) {
    const key = entry.statement.toLowerCase();
    if (!key) continue;
    if (!byStatement.has(key)) byStatement.set(key, []);
    byStatement.get(key).push(entry);
  }
  const pairs = [];
  for (const group of byStatement.values()) {
    if (group.length < 2) continue;
    for (let i = 1; i < group.length; i++) {
      const a = group[0];
      const b = group[i];
      if (filter.size > 0 && !filter.has(a.subject) && !filter.has(b.subject)) continue;
      pairs.push({ a, b });
    }
  }
  for (const { a, b } of pairs) {
    console.log(`${a.id} (${a.subject})  <=>  ${b.id} (${b.subject})`);
    console.log(`    "${a.statement}"`);
  }
  console.log(`\n${pairs.length} par(es) duplicado(s)${filter.size > 0 ? ' no filtro' : ''}.`);
  process.exit(pairs.length > 0 ? 1 : 0);
}

main();
