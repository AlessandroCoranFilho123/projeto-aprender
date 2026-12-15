import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import SubjectResources from './SubjectResources';

const resources = [
  {
    title: 'Toda Matéria — Frações',
    url: 'https://www.todamateria.com.br/fracoes/',
    kind: 'article',
  },
  {
    title: 'Vídeo de frações',
    url: 'https://www.youtube.com/watch?v=BWFnqKYxgMo',
    kind: 'video',
  },
];

describe('SubjectResources', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('abre os links em outra aba com rel seguro', () => {
    render(<SubjectResources resources={resources} />);

    const article = screen.getByRole('link', {
      name: 'Toda Matéria — Frações',
    });
    expect(article.getAttribute('href')).toBe(
      'https://www.todamateria.com.br/fracoes/'
    );
    expect(article.getAttribute('target')).toBe('_blank');
    expect(article.getAttribute('rel')).toBe('noopener noreferrer');
    expect(screen.queryByText('Leitura')).not.toBeNull();
    expect(screen.queryByText('Vídeo')).not.toBeNull();
  });

  it('marca e desmarca o recurso como visto no localStorage', async () => {
    render(<SubjectResources resources={resources} />);

    const first = screen.getAllByRole('button', {
      name: 'Marcar como visto',
    })[0];
    fireEvent.click(first);

    await waitFor(() =>
      expect(
        screen
          .getByRole('button', { name: 'Visto ✓' })
          .getAttribute('aria-pressed')
      ).toBe('true')
    );
    expect(
      JSON.parse(
        window.localStorage.getItem('projeto-aprender:resources:v1') ?? '[]'
      )
    ).toEqual(['https://www.todamateria.com.br/fracoes/']);

    fireEvent.click(screen.getByRole('button', { name: 'Visto ✓' }));

    await waitFor(() =>
      expect(
        screen.getAllByRole('button', { name: 'Marcar como visto' })
      ).toHaveLength(2)
    );
    expect(
      JSON.parse(
        window.localStorage.getItem('projeto-aprender:resources:v1') ?? '[]'
      )
    ).toEqual([]);
  });

  it('não renderiza a seção quando o tema não tem recursos', () => {
    const { container } = render(<SubjectResources resources={[]} />);

    expect(container.childElementCount).toBe(0);
  });
});
