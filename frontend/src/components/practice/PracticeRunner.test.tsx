import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import PracticeRunner from './PracticeRunner';
import { api, Question } from '@/services/api';
import { ApiError } from '@/services/api-error';
import { readAttempts, readSessions } from '@/lib/progress';

vi.mock('@/services/api', () => ({
  api: {
    submitAttempt: vi.fn(),
  },
}));

const multipleChoice: Question = {
  id: 'q-mc',
  type: 'multiple_choice',
  difficulty: 'easy',
  slug: 'q-mc',
  statement: 'Quanto é 2 + 3?',
  options: [
    { optionId: 'a', text: '4' },
    { optionId: 'b', text: '5' },
  ],
};

const numeric: Question = {
  id: 'q-num',
  type: 'numeric',
  difficulty: 'medium',
  slug: 'q-num',
  statement: 'Quanto é 1/2?',
  options: [],
};

function renderRunner(questions: Question[], onRestart?: () => void) {
  return render(
    <PracticeRunner
      questions={questions}
      skillId="skill-1"
      skillName="Adição"
      subjectTitle="Fundamentos"
      onRestart={onRestart}
    />
  );
}

function submit() {
  const form = screen
    .getByRole('button', { name: /Responder/ })
    .closest('form');
  fireEvent.submit(form as HTMLFormElement);
}

describe('PracticeRunner', () => {
  beforeEach(() => {
    vi.mocked(api.submitAttempt).mockReset();
    window.localStorage.clear();
    window.scrollTo = vi.fn();
  });

  it('corrige a alternativa, salva a tentativa e fecha a sessão no histórico', async () => {
    vi.mocked(api.submitAttempt).mockResolvedValue({
      correct: true,
      explanation: '**Muito bem.**',
      correctAnswer: 'b',
    });

    const onRestart = vi.fn();
    renderRunner([multipleChoice], onRestart);

    fireEvent.click(screen.getByRole('button', { name: /B\s*5/ }));
    submit();

    expect(await screen.findByText('Correto.')).toBeTruthy();
    await waitFor(() => {
      expect(api.submitAttempt).toHaveBeenCalledWith('skill-1', 'q-mc', 'b');
    });
    expect(readAttempts()).toHaveLength(1);
    expect(readAttempts()[0]).toMatchObject({
      skillId: 'skill-1',
      questionId: 'q-mc',
      correct: true,
    });

    fireEvent.click(screen.getByRole('button', { name: 'Finalizar sessão' }));

    expect(screen.getByText('Sessão concluída')).toBeTruthy();
    expect(screen.getByText(/de acerto \(1 de 1\)/)).toBeTruthy();
    expect(readSessions()).toHaveLength(1);
    expect(readSessions()[0]).toMatchObject({
      subjectTitle: 'Fundamentos',
      skillNames: ['Adição'],
      total: 1,
      correct: 1,
    });

    fireEvent.click(screen.getByRole('button', { name: 'Refazer sessão' }));

    expect(onRestart).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/Questão 1 de 1/)).toBeTruthy();
    expect(screen.getByText('Quanto é 2 + 3?')).toBeTruthy();
  });

  it('corrige resposta numérica com vírgula e mostra o gabarito quando erra', async () => {
    vi.mocked(api.submitAttempt).mockResolvedValue({
      correct: false,
      explanation: 'Revise a fração equivalente.',
      correctAnswer: '1/2',
    });

    renderRunner([numeric]);

    fireEvent.change(screen.getByLabelText(/Sua resposta/), {
      target: { value: '0,3' },
    });
    submit();

    expect(await screen.findByText('Não foi desta vez.')).toBeTruthy();
    const feedback = screen.getByRole('status');
    expect(feedback.textContent).toContain('Resposta correta:');
    expect(feedback.textContent).toContain('1/2');
    expect(api.submitAttempt).toHaveBeenCalledWith('skill-1', 'q-num', '0,3');
    expect(readAttempts()).toHaveLength(1);
    expect(readAttempts()[0]).toMatchObject({
      questionId: 'q-num',
      correct: false,
    });
  });

  it('mostra o erro da API e não registra tentativa quando a correção falha', async () => {
    vi.mocked(api.submitAttempt).mockRejectedValue(
      new ApiError('API 500', { kind: 'server', status: 500 })
    );

    renderRunner([multipleChoice]);

    fireEvent.click(screen.getByRole('button', { name: /A\s*4/ }));
    submit();

    const alert = await screen.findByRole('alert');
    expect(alert.textContent).not.toContain('API 500');
    expect(alert.textContent).toContain(
      'O servico de correcao esta indisponivel'
    );
    expect(readAttempts()).toEqual([]);
    expect(screen.queryByText('Correto.')).toBeNull();
    expect(
      (screen.getByRole('button', { name: 'Responder' }) as HTMLButtonElement)
        .disabled
    ).toBe(false);
  });

  it('não permite responder antes de selecionar uma alternativa', () => {
    renderRunner([multipleChoice]);

    expect(
      (screen.getByRole('button', { name: 'Responder' }) as HTMLButtonElement)
        .disabled
    ).toBe(true);
    expect(api.submitAttempt).not.toHaveBeenCalled();
  });

  it('avisa quando não há questões disponíveis', () => {
    renderRunner([]);

    expect(screen.getByText('Sem questões disponíveis')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Responder' })).toBeNull();
  });
});
