import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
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
});
