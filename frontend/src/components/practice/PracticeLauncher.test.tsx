import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import PracticeLauncher from './PracticeLauncher';
import { api, Question } from '@/services/api';
import { SubjectOverview } from '@/lib/content';

vi.mock('@/services/api', () => ({
  api: {
    listQuestions: vi.fn(),
  },
}));

vi.mock('@/components/practice/PracticeRunner', () => ({
  default: () => <div data-testid="practice-runner" />,
}));

function subject(
  id: string,
  discipline: string,
  orderIndex: number
): SubjectOverview {
  return {
    id,
    title: `Tema ${id}`,
    slug: id,
    discipline,
    orderIndex,
    questionCount: 2,
    skills: [
      {
        id: `skill-${id}`,
        code: `code-${id}`,
        name: `Habilidade ${id}`,
        description: null,
        orderIndex: 101,
        prerequisiteCodes: null,
        difficulty: null,
        questionCount: 2,
        difficultyCounts: { easy: 1, medium: 1, hard: 0 },
      },
    ],
  };
}

const subjects = [
  subject('fundamentos', 'mathematics', 1),
  subject('fracoes', 'mathematics', 2),
  subject('ortografia', 'portuguese', 1),
];

const mediumQuestion: Question = {
  id: 'question-medium',
  type: 'numeric',
  difficulty: 'medium',
  slug: 'question-medium',
  statement: 'Quanto é 7 + 8?',
  options: [],
};

describe('PracticeLauncher', () => {
  beforeEach(() => {
    vi.mocked(api.listQuestions).mockReset();
    window.scrollTo = vi.fn();
  });

  it('lista cada disciplina uma única vez e mostra as contagens por dificuldade', () => {
    render(<PracticeLauncher subjects={subjects} />);

    const disciplineSelect = screen.getByLabelText('Disciplina');
    const disciplineLabels = Array.from(
      disciplineSelect.querySelectorAll('option')
    ).map((option) => option.textContent);
    expect(disciplineLabels).toHaveLength(2);
    expect(
      disciplineLabels.filter((label) => label === 'Matemática')
    ).toHaveLength(1);
    expect(disciplineLabels).toContain('Língua Portuguesa');

    expect(screen.getByRole('option', { name: 'Todas (2)' })).toBeTruthy();
    expect(screen.getByRole('option', { name: 'Fácil (1)' })).toBeTruthy();
    expect(screen.getByRole('option', { name: 'Média (1)' })).toBeTruthy();
    expect(screen.getByRole('option', { name: 'Difícil (0)' })).toBeTruthy();
  });

  it('começa pelo primeiro tema na ordem do currículo, não na ordem da API', () => {
    const unsorted = [
      subject('algebra', 'mathematics', 7),
      subject('fundamentos', 'mathematics', 1),
    ];
    render(<PracticeLauncher subjects={unsorted} />);

    expect((screen.getByLabelText('Tema') as HTMLSelectElement).value).toBe(
      'fundamentos'
    );
  });

  it('solicita ao servidor somente questões da dificuldade escolhida', async () => {
    vi.mocked(api.listQuestions).mockResolvedValue([mediumQuestion]);
    render(<PracticeLauncher subjects={subjects} />);

    fireEvent.change(screen.getByLabelText('Dificuldade'), {
      target: { value: 'medium' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Iniciar sessão' }));

    await waitFor(() => {
      expect(api.listQuestions).toHaveBeenCalledWith(
        'skill-fundamentos',
        'medium'
      );
    });
    expect(await screen.findByTestId('practice-runner')).toBeTruthy();
  });
});
