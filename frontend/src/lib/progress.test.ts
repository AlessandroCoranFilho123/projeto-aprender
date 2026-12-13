import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  PROGRESS_EVENT,
  accuracyOf,
  attemptsByDay,
  attemptsForSkill,
  attemptsForSkills,
  attemptsInLastDays,
  masteredSkillIds,
  readAttempts,
  readSessions,
  recordAttempt,
  recordSession,
  type Attempt,
} from './progress';

const attempts: Attempt[] = [
  {
    id: '1',
    skillId: 'a',
    questionId: 'q1',
    correct: true,
    at: new Date().toISOString(),
  },
  {
    id: '2',
    skillId: 'a',
    questionId: 'q2',
    correct: true,
    at: new Date().toISOString(),
  },
  {
    id: '3',
    skillId: 'b',
    questionId: 'q3',
    correct: false,
    at: new Date().toISOString(),
  },
];

describe('progress', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('calcula a acurácia', () => {
    expect(accuracyOf(attempts)).toBe(67);
    expect(accuracyOf([])).toBeNull();
  });

  it('filtra tentativas por habilidade', () => {
    expect(attemptsForSkill(attempts, 'a')).toHaveLength(2);
    expect(attemptsForSkill(attempts, 'b')).toHaveLength(1);
    expect(attemptsForSkills(attempts, ['a', 'b'])).toHaveLength(3);
    expect(attemptsForSkills(attempts, ['c'])).toHaveLength(0);
  });

  it('marca habilidades dominadas somente com pelo menos 2 acertos de 75%', () => {
    expect([...masteredSkillIds(attempts)]).toEqual(['a']);
  });

  it('devolve a contagem dos últimos sete dias', () => {
    const days = attemptsByDay(attempts, 7);
    expect(days).toHaveLength(7);
    expect(days.reduce((total, day) => total + day.count, 0)).toBe(3);
  });

  it('considera apenas tentativas recentes em attemptsInLastDays', () => {
    const old = new Date();
    old.setDate(old.getDate() - 10);
    const recent = [
      ...attempts,
      {
        id: '4',
        skillId: 'a',
        questionId: 'q4',
        correct: true,
        at: old.toISOString(),
      },
    ];

    expect(attemptsInLastDays(recent, 7)).toHaveLength(3);
    expect(attemptsInLastDays(recent, 30)).toHaveLength(4);
  });

  it('persiste tentativas no localStorage e avisa os ouvintes', () => {
    const listener = vi.fn();
    window.addEventListener(PROGRESS_EVENT, listener);

    const attempt = recordAttempt({
      skillId: 'a',
      questionId: 'q1',
      correct: true,
    });

    window.removeEventListener(PROGRESS_EVENT, listener);

    expect(listener).toHaveBeenCalledTimes(1);
    expect(attempt.id).toBeTruthy();
    expect(Number.isNaN(new Date(attempt.at).getTime())).toBe(false);
    expect(readAttempts()).toEqual([attempt]);
  });

  it('persiste sessões da mais recente para a mais antiga', () => {
    const first = recordSession({
      subjectTitle: 'Fundamentos',
      skillNames: ['Adição'],
      total: 3,
      correct: 2,
    });
    const second = recordSession({
      subjectTitle: 'Frações',
      skillNames: ['Frações'],
      total: 4,
      correct: 1,
    });

    const sessions = readSessions();
    expect(sessions).toHaveLength(2);
    expect(sessions[0].id).toBe(second.id);
    expect(sessions[1].id).toBe(first.id);
    expect(sessions[0].subjectTitle).toBe('Frações');
  });

  it('mantém no máximo 50 sessões no histórico', () => {
    for (let index = 0; index < 51; index += 1) {
      recordSession({
        subjectTitle: 'Fundamentos',
        skillNames: ['Adição'],
        total: 1,
        correct: index % 2,
      });
    }

    expect(readSessions()).toHaveLength(50);
  });

  it('ignora armazenamento corrompido ou com formato inesperado', () => {
    window.localStorage.setItem('projeto-aprender:attempts:v1', '{nao-e-json');
    expect(readAttempts()).toEqual([]);

    window.localStorage.setItem('projeto-aprender:attempts:v1', '{"a":1}');
    expect(readAttempts()).toEqual([]);

    window.localStorage.setItem('projeto-aprender:sessions:v1', '"texto"');
    expect(readSessions()).toEqual([]);
  });
});
