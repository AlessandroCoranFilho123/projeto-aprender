import { describe, expect, it } from 'vitest';
import {
  accuracyOf,
  attemptsByDay,
  attemptsForSkill,
  masteredSkillIds,
  type Attempt,
} from './progress';

const attempts: Attempt[] = [
  { id: '1', skillId: 'a', questionId: 'q1', correct: true, at: new Date().toISOString() },
  { id: '2', skillId: 'a', questionId: 'q2', correct: true, at: new Date().toISOString() },
  { id: '3', skillId: 'b', questionId: 'q3', correct: false, at: new Date().toISOString() },
];

describe('progress', () => {
  it('calcula a acurácia', () => {
    expect(accuracyOf(attempts)).toBe(67);
    expect(accuracyOf([])).toBeNull();
  });

  it('filtra tentativas por habilidade', () => {
    expect(attemptsForSkill(attempts, 'a')).toHaveLength(2);
    expect(attemptsForSkill(attempts, 'b')).toHaveLength(1);
  });

  it('marca habilidades dominadas somente com pelo menos 2 acertos de 75%', () => {
    expect([...masteredSkillIds(attempts)]).toEqual(['a']);
  });

  it('devolve a contagem dos últimos sete dias', () => {
    const days = attemptsByDay(attempts, 7);
    expect(days).toHaveLength(7);
    expect(days.reduce((total, day) => total + day.count, 0)).toBe(3);
  });
});
