import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { SubjectOverview } from '@/lib/content';
import DisciplineTrail from './DisciplineTrail';

describe('DisciplineTrail', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('mostra o emoji da disciplina sem poluir o nome acessível do título', () => {
    render(<DisciplineTrail discipline="mathematics" subjects={[]} />);

    // O ícone é decorativo: aparece visualmente, mas o nome acessível do
    // título permanece exatamente o rótulo (contrato usado pelo E2E).
    expect(screen.getByText('📐')).toBeTruthy();
    // O `name` string do byRole já é comparação exata do nome acessível.
    expect(
      screen.getByRole('heading', { level: 1, name: 'Matemática' })
    ).toBeTruthy();
  });

  it('mantém a tag de progresso no cabeçalho do card, ao lado do título', () => {
    const subject: SubjectOverview = {
      id: 'algebra-linear',
      title: 'Álgebra linear — espaços vetoriais e transformações',
      slug: 'algebra-linear',
      discipline: 'mathematics',
      orderIndex: 2,
      questionCount: 10,
      resources: [],
      skills: [],
    };

    render(<DisciplineTrail discipline="mathematics" subjects={[subject]} />);

    const progress = screen.getByText('0% progresso');
    const head = progress.parentElement;
    expect(head?.className).toBe('card-head');
    expect(head?.children).toHaveLength(2);
    expect(head?.children[1]).toBe(progress);
    expect(head?.querySelector('h2')?.textContent).toBe(
      'Álgebra linear — espaços vetoriais e transformações'
    );
  });
});
