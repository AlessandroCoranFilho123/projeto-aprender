import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import ThemeToggle from './ThemeToggle';
import { THEME_STORAGE_KEY } from '@/lib/theme';

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = 'light';
  });

  it('oferece o tema escuro quando o tema atual e claro', () => {
    render(<ThemeToggle />);
    expect(
      screen.getByRole('button', { name: 'Ativar tema escuro' })
    ).toBeTruthy();
  });

  it('oferece o tema claro quando o tema atual e escuro', () => {
    document.documentElement.dataset.theme = 'dark';
    render(<ThemeToggle />);
    expect(
      screen.getByRole('button', { name: 'Ativar tema claro' })
    ).toBeTruthy();
  });

  it('alterna para escuro, reflete no documento e persiste', async () => {
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole('button', { name: 'Ativar tema escuro' }));

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    await waitFor(() =>
      expect(
        screen.getByRole('button', { name: 'Ativar tema claro' })
      ).toBeTruthy()
    );
  });

  it('alterna de volta para claro', async () => {
    document.documentElement.dataset.theme = 'dark';
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole('button', { name: 'Ativar tema claro' }));

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
    await waitFor(() =>
      expect(
        screen.getByRole('button', { name: 'Ativar tema escuro' })
      ).toBeTruthy()
    );
  });

  it('sincroniza com outra aba via evento storage', async () => {
    render(<ThemeToggle />);
    // Simula outra aba: grava a preferencia e dispara o evento storage.
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    window.dispatchEvent(
      new StorageEvent('storage', {
        key: THEME_STORAGE_KEY,
        newValue: 'dark',
      })
    );
    await waitFor(() =>
      expect(document.documentElement.dataset.theme).toBe('dark')
    );
  });

  it('sincroniza mesmo sem newValue no evento', async () => {
    render(<ThemeToggle />);
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    window.dispatchEvent(
      new StorageEvent('storage', { key: THEME_STORAGE_KEY })
    );
    await waitFor(() =>
      expect(document.documentElement.dataset.theme).toBe('dark')
    );
  });

  it('ignora eventos storage de outras chaves', () => {
    render(<ThemeToggle />);
    window.dispatchEvent(
      new StorageEvent('storage', {
        key: 'outra-chave',
        newValue: 'dark',
      })
    );
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
