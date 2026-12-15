// Encerra o backend iniciado pelo global-setup. Se um backend já estava no ar
// (reused), não mexe nele. No Windows, kill via taskkill /T cobre a árvore
// mvn -> java -> postgres embutido; por garantia, também derruba um postgres
// embutido órfão ouvindo na porta usada pelo E2E (padrão 5435).
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { execSync, spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const stateFile = path.join(here, '.state.json');
const isWin = process.platform === 'win32';

const E2E_PG_PORT = Number(process.env.E2E_PG_PORT ?? 5435);

function killEmbeddedPostgresOnE2ePort() {
  if (!isWin) return;
  try {
    const ps =
      `$c = Get-NetTCPConnection -LocalPort ${E2E_PG_PORT} -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1; ` +
      'if ($c) { ' +
      '$p = Get-Process -Id $c.OwningProcess -ErrorAction SilentlyContinue; ' +
      "if ($p -and $p.Path -and ($p.Path -like '*embedded-pg*' -or $p.Path -like '*embedded-postgres*')) { " +
      'Stop-Process -Id $p.Id -Force' +
      ' } }';
    execSync(`powershell -NoProfile -Command "${ps}"`, { stdio: 'inherit' });
  } catch {
    // Sem listener ou sem permissão: nada a fazer.
  }
}

export default async function globalTeardown() {
  if (!existsSync(stateFile)) return;
  let state = null;
  try {
    state = JSON.parse(readFileSync(stateFile, 'utf8'));
  } catch {
    state = null;
  }
  rmSync(stateFile, { force: true });
  if (!state || state.reused || !state.pid) return;

  if (isWin) {
    spawnSync('taskkill', ['/PID', String(state.pid), '/T', '/F'], {
      stdio: 'ignore',
    });
    // Aguarda a porta 8080 liberar e derruba o postgres embutido se órfão.
    const deadline = Date.now() + 15_000;
    while (Date.now() < deadline) {
      try {
        await fetch('http://127.0.0.1:8080/api/v1/health', {
          signal: AbortSignal.timeout(1000),
        });
        await new Promise((r) => setTimeout(r, 500));
      } catch {
        break;
      }
    }
    killEmbeddedPostgresOnE2ePort();
    return;
  }
  try {
    process.kill(-state.pid, 'SIGTERM');
  } catch {
    try {
      process.kill(state.pid, 'SIGTERM');
    } catch {
      // já encerrado
    }
  }
}
