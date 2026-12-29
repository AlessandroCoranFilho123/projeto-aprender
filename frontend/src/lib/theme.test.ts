import { beforeEach, describe, expect, it } from 'vitest';
import {
  THEME_INIT_SCRIPT,
  THEME_STORAGE_KEY,
  applyTheme,
  getStoredTheme,
  getSystemTheme,
  isTheme,
  resolveTheme,
} from './theme';

describe('theme', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('isTheme aceita apenas light e dark', () => {
    expect(isTheme('light')).toBe(true);
    expect(isTheme('dark')).toBe(true);
    expect(isTheme('sepia')).toBe(false);
    expect(isTheme(null)).toBe(false);
    expect(isTheme(undefined)).toBe(false);
    expect(isTheme(42)).toBe(false);
  });

  it('getStoredTheme devolve null sem preferencia salva', () => {
    expect(getStoredTheme()).toBeNull();
  });

  it('getStoredTheme descarta valores invalidos', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'roxo');
    expect(getStoredTheme()).toBeNull();
  });

  it('getStoredTheme le a preferencia salva', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    expect(getStoredTheme()).toBe('dark');
  });

  it('getSystemTheme cai em claro sem matchMedia (SSR/jsdom)', () => {
    // jsdom nao expoe matchMedia por padrao; o modulo precisa se proteger.
    expect(getSystemTheme()).toBe('light');
  });

  it('resolveTheme prioriza a preferencia salva sobre o sistema', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    expect(resolveTheme()).toBe('dark');
  });

  it('resolveTheme usa o sistema sem preferencia salva', () => {
    expect(resolveTheme()).toBe('light');
  });

  it('applyTheme grava o atributo data-theme e persiste', () => {
    applyTheme('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });

  it('applyTheme sobrevive a localStorage indisponivel', () => {
    const original = window.localStorage;
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('localStorage indisponivel');
      },
    });
    try {
      expect(() => applyTheme('dark')).not.toThrow();
      expect(document.documentElement.dataset.theme).toBe('dark');
      expect(getStoredTheme()).toBeNull();
    } finally {
      Object.defineProperty(window, 'localStorage', {
        configurable: true,
        value: original,
      });
    }
  });

  it('THEME_INIT_SCRIPT referencia a chave de armazenamento e o atributo', () => {
    expect(THEME_INIT_SCRIPT).toContain(THEME_STORAGE_KEY);
    expect(THEME_INIT_SCRIPT).toContain('data-theme');
    expect(THEME_INIT_SCRIPT).toContain('prefers-color-scheme');
  });
});
