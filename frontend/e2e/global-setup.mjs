// Sobe o backend (PostgreSQL embutido + Flyway) e importa o conteúdo antes
// dos testes E2E. Idempotente: se o backend já responde, NÃO importa de novo
// (veja abaixo) — importar às cegas reconciliaria o banco de desenvolvimento.
//
// Isolamento: quando o próprio setup inicia o backend, ele usa um banco
// separado do de desenvolvimento (.pgdata/e2e, porta 5435). Se um backend já
// estiver ouvindo em 8080 (desenvolvimento), o setup reutiliza sem reimportar
// e avisa: o E2E então roda sobre o banco que esse backend usa.
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, openSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const frontendDir = path.resolve(here, '..');
const repoRoot = path.resolve(frontendDir, '..');
const logsDir = path.join(here, '.logs');
const stateFile = path.join(here, '.state.json');
const API = process.env.E2E_API_URL ?? 'http://127.0.0.1:8080';
const E2E_PG_PORT = Number(process.env.E2E_PG_PORT ?? 5435);
const E2E_DATA_DIR = path.join(repoRoot, 'backend', '.pgdata', 'e2e');
const isWin = process.platform === 'win32';
const mvn = isWin ? 'mvn.cmd' : 'mvn';

async function isHealthy() {
  try {
    const res = await fetch(`${API}/api/v1/health`, {
      signal: AbortSignal.timeout(2000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export default async function globalSetup() {
  mkdirSync(logsDir, { recursive: true });

  if (await isHealthy()) {
    writeFileSync(stateFile, JSON.stringify({ reused: true }));
    console.warn(
      '[e2e] AVISO: um backend já responde em ' +
        `${API}; ele será reutilizado SEM reimportar. ` +
        'Se quiser um banco isolado, pare-o e rode de novo (o setup cria .pgdata/e2e).'
    );
    return;
  }

  const out = openSync(path.join(logsDir, 'backend.log'), 'a');
  const err = openSync(path.join(logsDir, 'backend.err.log'), 'a');
  // Os argumentos com espacos nao sobrevivem ao cmd.exe, entao as
  // propriedades vao via SPRING_APPLICATION_JSON (JSON compacto, um token so).
  const springJson = JSON.stringify({
    'app.embedded-postgres.port': E2E_PG_PORT,
    'app.embedded-postgres.data-dir': E2E_DATA_DIR.replaceAll('\\', '/'),
  });
  const child = spawn(
    mvn,
    [
      '-B',
      '-f',
      'pom.xml',
      'spring-boot:run',
      '-Dspring-boot.run.profiles=local',
      '-Dspring-boot.run.testClasspath=all',
    ],
    {
      cwd: path.join(repoRoot, 'backend'),
      detached: !isWin,
      shell: isWin,
      // PORT explícito: um PORT vazio herdado do shell venceria o default do
      // application.properties (${PORT:8080} resolve para vazio -> porta 0).
      env: {
        ...process.env,
        SPRING_APPLICATION_JSON: springJson,
        PORT: '8080',
      },
      stdio: ['ignore', out, err],
    }
  );

  const deadline = Date.now() + 300_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null && child.exitCode !== 0) {
      throw new Error(
        `Backend encerrou com código ${child.exitCode}. Veja ${path.join(logsDir, 'backend.err.log')}`
      );
    }
    if (await isHealthy()) break;
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }
  if (!(await isHealthy())) {
    throw new Error(
      'Backend não respondeu em 300s; veja e2e/.logs/backend.err.log'
    );
  }

  // Importa o conteúdo no banco de E2E (porta própria), nunca no .pgdata/dev.
  const importer = spawnSync(
    mvn,
    [
      '-B',
      '-f',
      path.join('tools', 'content-importer', 'pom.xml'),
      'compile',
      'exec:java',
      `-Ddb.url=jdbc:postgresql://localhost:${E2E_PG_PORT}/aprender`,
      '-Ddb.user=postgres',
      '-Ddb.pass=',
    ],
    { cwd: repoRoot, stdio: 'inherit', shell: isWin }
  );
  if (importer.status !== 0) {
    throw new Error('Importador de conteúdo falhou; ver saída acima.');
  }

  writeFileSync(stateFile, JSON.stringify({ pid: child.pid, reused: false }));
  console.log(
    `[e2e] backend no ar (pid ${child.pid}) com banco isolado em .pgdata/e2e (porta ${E2E_PG_PORT}); conteúdo importado.`
  );
}
