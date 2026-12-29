/**
 * Tema claro/escuro do site. A preferencia do usuario fica em localStorage
 * (`aprender-theme`); sem preferencia salva, o tema inicial segue
 * `prefers-color-scheme` do sistema. O script de inicializacao
 * (THEME_INIT_SCRIPT) e injetado no layout antes da hidratacao para evitar
 * flash do tema errado na primeira pintura.
 */

export const THEME_STORAGE_KEY = 'aprender-theme';

export type Theme = 'light' | 'dark';

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

export function getStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function getSystemTheme(): Theme {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function resolveTheme(): Theme {
  return getStoredTheme() ?? getSystemTheme();
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // localStorage indisponivel (ex.: navegacao restrita): a pagina continua
    // com o tema escolhido, mas ele nao sera lembrado na proxima visita.
  }
}

/**
 * Script autocontido executado no carregamento do HTML, antes da hidratacao:
 * aplica o tema salvo ou, na ausencia dele, o preferido pelo sistema. Precisa
 * ser uma string estatica (sem imports nem funcoes externas) para caber
 * inline no layout; a logica replica resolveTheme() de forma minima.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');var dark=typeof window.matchMedia==='function'&&window.matchMedia('(prefers-color-scheme: dark)').matches;var theme=(t==='light'||t==='dark')?t:(dark?'dark':'light');document.documentElement.setAttribute('data-theme',theme);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;
