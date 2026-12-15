export const RESOURCE_SEEN_EVENT = 'projeto-aprender:resource-seen';

const SEEN_KEY = 'projeto-aprender:resources:v1';

function canUseStorage(): boolean {
  try {
    return typeof window !== 'undefined' && Boolean(window.localStorage);
  } catch {
    return false;
  }
}

/**
 * URLs de recursos externos já marcadas como vistas neste navegador. O estado
 * fica no localStorage (ADR-0003): vídeos e leituras não geram escrita no
 * backend nem exigem autenticação.
 */
export function readSeenResourceUrls(): Set<string> {
  if (!canUseStorage()) return new Set();

  try {
    const raw = window.localStorage.getItem(SEEN_KEY);
    if (!raw) return new Set();

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();

    return new Set(
      parsed.filter(
        (url): url is string => typeof url === 'string' && url.length > 0
      )
    );
  } catch {
    return new Set();
  }
}

export function isResourceSeen(url: string): boolean {
  return readSeenResourceUrls().has(url);
}

export function setResourceSeen(url: string, seen: boolean): void {
  if (!canUseStorage() || !url) return;

  const urls = readSeenResourceUrls();
  if (seen) {
    urls.add(url);
  } else {
    urls.delete(url);
  }

  try {
    window.localStorage.setItem(SEEN_KEY, JSON.stringify([...urls]));
    window.dispatchEvent(new Event(RESOURCE_SEEN_EVENT));
  } catch {
    // Armazenamento cheio ou bloqueado: o restante do app continua funcionando.
  }
}
