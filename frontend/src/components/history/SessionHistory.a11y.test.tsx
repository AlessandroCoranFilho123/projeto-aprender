import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { axe } from 'jest-axe';
import SessionHistory from './SessionHistory';
import Dashboard from '@/components/dashboard/Dashboard';
import { recordAttempt, recordSession } from '@/lib/progress';
import type { SubjectOverview } from '@/lib/content';

const subjects: SubjectOverview[] = [
  {
    id: 'subject-1',
    title: 'Fundamentos',
    slug: 'fundamentos',
    discipline: 'mathematics',
    orderIndex: 1,
    questionCount: 2,
    resources: [],
    skills: [
      {
        id: 'skill-1',
        code: 'mat-add',
        name: 'Adição',
        description: null,
        orderIndex: 101,
        prerequisiteCodes: [],
        questionCount: 2,
        difficultyCounts: { easy: 2 },
        subjectId: 'subject-1',
        subjectSlug: 'fundamentos',
        subjectTitle: 'Fundamentos',
        discipline: 'mathematics',
      },
    ],
  },
];

describe('acessibilidade (axe)', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('histórico vazio e preenchido não têm violações', async () => {
    const empty = render(<SessionHistory />);
    expect((await axe(empty.container)).violations).toEqual([]);
    empty.unmount();

    recordSession({
      subjectTitle: 'Fundamentos',
      skillNames: ['Adição'],
      total: 2,
      correct: 2,
    });
    recordAttempt({
      skillId: 'skill-1',
      skillName: 'Adição',
      questionId: 'q1',
      correct: true,
      questionVersionId: 'v1',
      versionNumber: 1,
    });

    const filled = render(<SessionHistory />);
    expect((await axe(filled.container)).violations).toEqual([]);
  });

  it('painel com gráfico e dados não tem violações', async () => {
    recordAttempt({
      skillId: 'skill-1',
      skillName: 'Adição',
      questionId: 'q1',
      correct: true,
      questionVersionId: 'v1',
      versionNumber: 1,
    });

    const { container } = render(<Dashboard subjects={subjects} />);
    expect((await axe(container)).violations).toEqual([]);
  });
});
