import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import PracticeLauncher from './PracticeLauncher';
import { api, Question } from '@/services/api';
import { SubjectOverview } from '@/lib/content';

vi.mock('@/services/api', () => ({
  api: {
    practiceSession: vi.fn(),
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
    resources: [],
    skills: [
      {
        id: `skill-${id}`,
        code: `code-${id}`,
        name: `Habilidade ${id}`,
        description: null,
        orderIndex: 101,
        prerequisiteCodes: [],
        questionCount: 2,
        difficultyCounts: { easy: 1, medium: 1, hard: 0 },
        subjectId: id,
        subjectSlug: id,
        subjectTitle: `Tema ${id}`,
        discipline,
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
  questionVersionId: 'version-medium',
  versionNumber: 1,
  type: 'numeric',
  difficulty: 'medium',
  slug: 'question-medium',
  statement: 'Quanto é 7 + 8?',
  options: [],
};

describe('PracticeLauncher', () => {
  beforeEach(() => {
    vi.mocked(api.practiceSession).mockReset();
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

  it('solicita ao servidor a sessão amostrada da dificuldade escolhida', async () => {
    vi.mocked(api.practiceSession).mockResolvedValue({
      skillId: 'skill-fundamentos',
      limit: 10,
      availableCount: 1,
      items: [mediumQuestion],
    });
    render(<PracticeLauncher subjects={subjects} />);

    fireEvent.change(screen.getByLabelText('Dificuldade'), {
      target: { value: 'medium' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Iniciar sessão' }));

    await waitFor(() => {
      expect(api.practiceSession).toHaveBeenCalledWith('skill-fundamentos', {
        limit: 10,
        difficulty: 'medium',
      });
    });
    expect(await screen.findByTestId('practice-runner')).toBeTruthy();
  });

  it('explica quando a sessão vem vazia sem tratar como erro de rede', async () => {
    vi.mocked(api.practiceSession).mockResolvedValue({
      skillId: 'skill-fundamentos',
      limit: 10,
      availableCount: 0,
      items: [],
    });
    render(<PracticeLauncher subjects={subjects} />);

    fireEvent.click(screen.getByRole('button', { name: 'Iniciar sessão' }));

    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toContain('Nenhuma questão neste tópico');
    expect(screen.queryByTestId('practice-runner')).toBeNull();
  });
});
