import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import SessionHistory from './SessionHistory';
import { recordSession } from '@/lib/progress';

describe('SessionHistory', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('mostra o estado vazio quando ainda não há sessões', async () => {
    render(<SessionHistory />);

    expect(await screen.findByText('Nenhuma sessão ainda')).toBeTruthy();
  });

  it('resume as sessões salvas com totais e percentual médio', async () => {
    recordSession({
      subjectTitle: 'Fundamentos',
      skillNames: ['Adição'],
      total: 4,
      correct: 3,
    });
    recordSession({
      subjectTitle: 'Frações',
      skillNames: ['Frações equivalentes'],
      total: 2,
      correct: 1,
    });

    render(<SessionHistory />);

    expect(await screen.findByText('sessões concluídas')).toBeTruthy();
    expect(screen.getByText('de acerto nas sessões')).toBeTruthy();
    expect(screen.getByText('67%')).toBeTruthy();
    expect(screen.getByText('Adição')).toBeTruthy();
    expect(screen.getByText('Frações equivalentes')).toBeTruthy();
    expect(screen.getByText('75%')).toBeTruthy();
    expect(screen.getByText('50%')).toBeTruthy();
    expect(screen.getByText('Sessão 1')).toBeTruthy();
    expect(screen.getByText('Sessão 2')).toBeTruthy();
    expect(screen.getByText('6')).toBeTruthy();
  });

  it('atualiza a lista quando uma nova sessão é registrada', async () => {
    render(<SessionHistory />);
    expect(await screen.findByText('Nenhuma sessão ainda')).toBeTruthy();

    act(() => {
      recordSession({
        subjectTitle: 'Fundamentos',
        skillNames: ['Adição'],
        total: 1,
        correct: 1,
      });
    });

    expect(await screen.findByText('Adição')).toBeTruthy();
    expect(screen.queryByText('Nenhuma sessão ainda')).toBeNull();
    expect(screen.getAllByText('100%').length).toBeGreaterThan(0);
  });

  it('pagina as sessões de 10 em 10, mantendo a numeração global', async () => {
    for (let index = 0; index < 12; index += 1) {
      recordSession({
        subjectTitle: 'Fundamentos',
        skillNames: ['Adição'],
        total: 1,
        correct: 1,
      });
    }

    render(<SessionHistory />);

    // Página 1: as 10 mais recentes (Sessão 12 a Sessão 3).
    expect(await screen.findByText('Sessão 12')).toBeTruthy();
    expect(screen.getByText('Sessão 3')).toBeTruthy();
    expect(screen.queryByText('Sessão 2')).toBeNull();
    expect(screen.getByText('Página 1 de 2')).toBeTruthy();
    expect(
      (
        screen.getByRole('button', {
          name: '← Mais recentes',
        }) as HTMLButtonElement
      ).disabled
    ).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Mais antigas →' }));

    // Página 2: as duas mais antigas (Sessão 2 e Sessão 1).
    expect(screen.getByText('Sessão 2')).toBeTruthy();
    expect(screen.getByText('Sessão 1')).toBeTruthy();
    expect(screen.getByText('Página 2 de 2')).toBeTruthy();
    expect(
      (
        screen.getByRole('button', {
          name: 'Mais antigas →',
        }) as HTMLButtonElement
      ).disabled
    ).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: '← Mais recentes' }));
    expect(screen.getByText('Sessão 12')).toBeTruthy();
  });

  it('não mostra paginação quando cabem 10 sessões ou menos', async () => {
    recordSession({
      subjectTitle: 'Fundamentos',
      skillNames: ['Adição'],
      total: 1,
      correct: 1,
    });

    render(<SessionHistory />);

    expect(await screen.findByText('Sessão 1')).toBeTruthy();
    expect(screen.queryByText(/Página \d+ de \d+/)).toBeNull();
  });
});
