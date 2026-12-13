// Sobe o backend (PostgreSQL embutido + Flyway) e importa o conteúdo antes
// dos testes E2E. Idempotente: se o backend já responde, reutiliza em vez de
// subir outro processo. O frontend é gerenciado pelo `webServer` do Playwright.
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
    console.log('[e2e] backend já responde; reutilizando instância existente.');
    return;
  }

  const out = openSync(path.join(logsDir, 'backend.log'), 'a');
  const err = openSync(path.join(logsDir, 'backend.err.log'), 'a');
  const child = spawn(
    mvn,
    [
      '-B',
      '-f',
      'pom.xml',
      'spring-boot:run',
      '-Dspring-boot.run.profiles=local',
    ],
    {
      cwd: path.join(repoRoot, 'backend'),
      detached: !isWin,
      shell: isWin,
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

  // Importa o conteúdo de forma idempotente (snapshot reconciliado, ADR-0015).
  const importer = spawnSync(
    mvn,
    [
      '-B',
      '-f',
      path.join('tools', 'content-importer', 'pom.xml'),
      'compile',
      'exec:java',
      '-Ddb.url=jdbc:postgresql://localhost:5434/aprender',
      '-Ddb.user=postgres',
      '-Ddb.pass=',
    ],
    { cwd: repoRoot, stdio: 'inherit', shell: isWin }
  );
  if (importer.status !== 0) {
    throw new Error('Importador de conteúdo falhou; ver saída acima.');
  }

  writeFileSync(stateFile, JSON.stringify({ pid: child.pid, reused: false }));
  console.log(`[e2e] backend no ar (pid ${child.pid}) e conteúdo importado.`);
}
