import React from 'react';
import { act, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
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
});
