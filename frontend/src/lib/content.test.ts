import { describe, expect, it } from 'vitest';
import { disciplineIcon, disciplineLabel } from './content';

describe('content', () => {
  it('disciplineIcon devolve o emoji de cada disciplina', () => {
    expect(disciplineIcon('mathematics')).toBe('📐');
    expect(disciplineIcon('physics')).toBe('⚛️');
    expect(disciplineIcon('chemistry')).toBe('🧪');
    expect(disciplineIcon('portuguese')).toBe('📖');
  });

  it('disciplineIcon usa um ícone padrão para disciplina desconhecida', () => {
    expect(disciplineIcon('astronomia')).toBe('📘');
  });

  it('disciplineLabel mantém o rótulo em pt-BR e o fallback do id', () => {
    expect(disciplineLabel('mathematics')).toBe('Matemática');
    expect(disciplineLabel('quimica-antiga')).toBe('quimica-antiga');
  });
});
