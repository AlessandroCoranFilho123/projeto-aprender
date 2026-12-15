// Copia os assets estaticos para junto do servidor standalone, como o
// Dockerfile faz no estagio de producao. Sem isso o `node .next/standalone/
// server.js` sobe, mas sem /_next/static nem arquivos de public/.
import { cpSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const standalone = path.join(root, '.next', 'standalone');

if (!existsSync(path.join(standalone, 'server.js'))) {
  console.error(
    '[standalone] .next/standalone/server.js nao existe. Rode `npm run build` antes.'
  );
  process.exit(1);
}

if (existsSync(path.join(root, 'public'))) {
  cpSync(path.join(root, 'public'), path.join(standalone, 'public'), {
    recursive: true,
  });
}
cpSync(
  path.join(root, '.next', 'static'),
  path.join(standalone, '.next', 'static'),
  {
    recursive: true,
  }
);
console.log(
  '[standalone] public/ e .next/static copiados para .next/standalone'
);
