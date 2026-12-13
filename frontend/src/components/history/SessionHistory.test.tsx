import { act, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import SessionHistory from './SessionHistory';
import { recordAttempt, recordSession } from '@/lib/progress';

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

  it('mostra tentativas mesmo sem sessão concluída e exibe a versão', async () => {
    recordAttempt({
      skillId: 'skill-1',
      skillName: 'Adição',
      questionId: 'q1',
      correct: true,
      questionVersionId: 'version-2',
      versionNumber: 2,
    });
    recordAttempt({
      skillId: 'skill-1',
      skillName: 'Adição',
      questionId: 'q2',
      correct: false,
      questionVersionId: 'version-1',
      versionNumber: 1,
    });

    render(<SessionHistory />);

    expect(await screen.findByText('Tentativas por questão')).toBeTruthy();
    expect(screen.getAllByText('Adição')).toHaveLength(2);
    expect(screen.getByText('versão 2')).toBeTruthy();
    expect(screen.getByText('versão 1')).toBeTruthy();
    expect(screen.getByText('Acertou')).toBeTruthy();
    expect(screen.getByText('Errou')).toBeTruthy();
    expect(screen.queryByText('sessões concluídas')).toBeNull();
  });

  it('não inventa versão para tentativa migrada de v1', async () => {
    window.localStorage.setItem(
      'projeto-aprender:attempts:v1',
      JSON.stringify([
        {
          id: 'legacy',
          skillId: 'skill-1',
          questionId: 'q1',
          correct: true,
          at: new Date().toISOString(),
        },
      ])
    );

    render(<SessionHistory />);

    expect(await screen.findByText('versão não registrada')).toBeTruthy();
    expect(screen.getByText('Habilidade não registrada')).toBeTruthy();
  });
});
