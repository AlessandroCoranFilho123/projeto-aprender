import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import TrailDetail from './TrailDetail';
import { recordAttempt } from '@/lib/progress';
import { SubjectOverview } from '@/lib/content';

const skill: SubjectOverview['skills'][number] = {
  id: 'mat-subtracao',
  code: 'MAT-SUB-101',
  name: 'Subtração simples',
  description: null,
  orderIndex: 101,
  prerequisiteCodes: [],
  questionCount: 10,
  difficultyCounts: { easy: 10, medium: 0, hard: 0 },
  subjectId: 'fundamentos-mat',
  subjectSlug: 'fundamentos-mat',
  subjectTitle: 'Fundamentos',
  discipline: 'mathematics',
};

const subject: SubjectOverview = {
  id: 'fundamentos-mat',
  title: 'Fundamentos',
  slug: 'fundamentos-mat',
  discipline: 'mathematics',
  orderIndex: 1,
  questionCount: 10,
  resources: [],
  skills: [skill],
};

function answer(questionId: string, correct: boolean): void {
  recordAttempt({
    skillId: skill.id,
    skillName: skill.name,
    questionId,
    correct,
    questionVersionId: 'v1',
    versionNumber: 1,
  });
}

describe('TrailDetail', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('mostra Dominado 100% quando a refação corrigiu o único erro', async () => {
    answer('q1', false);
    answer('q1', true);
    answer('q2', true);

    render(<TrailDetail subject={subject} />);

    // No histórico completo o rótulo diria "Dominado 67%" (2 de 3 tentativas
    // corretas); ele acompanha o estado atual: última tentativa por questão.
    expect(await screen.findByText('Dominado 100%')).toBeTruthy();
  });

  it('mostra a acurácia atual, não o histórico, em skill não dominada', async () => {
    answer('q1', false);
    answer('q1', true);
    answer('q2', false);

    render(<TrailDetail subject={subject} />);

    // Histórico completo daria 33% ("Revisar"); o estado atual é 50%.
    expect(await screen.findByText('Em andamento 50%')).toBeTruthy();
  });
});
