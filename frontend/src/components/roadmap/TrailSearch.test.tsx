import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SubjectOverview } from '@/lib/content';
import TrailSearch from './TrailSearch';

function makeSkill(
  subjectId: string,
  subjectTitle: string,
  discipline: string,
  id: string,
  name: string,
  orderIndex: number
): SubjectOverview['skills'][number] {
  return {
    id,
    code: id.toUpperCase(),
    name,
    description: null,
    orderIndex,
    prerequisiteCodes: [],
    questionCount: 10,
    difficultyCounts: { easy: 4, medium: 3, hard: 3 },
    subjectId,
    subjectSlug: subjectId,
    subjectTitle,
    discipline,
  };
}

const subjects: SubjectOverview[] = [
  {
    id: 'probabilidade',
    title: 'Probabilidade',
    slug: 'probabilidade',
    discipline: 'mathematics',
    orderIndex: 2,
    questionCount: 20,
    resources: [],
    skills: [
      makeSkill(
        'probabilidade',
        'Probabilidade',
        'mathematics',
        'mat-variaveis-aleatorias',
        'Variáveis aleatórias',
        101
      ),
      makeSkill(
        'probabilidade',
        'Probabilidade',
        'mathematics',
        'mat-valor-esperado',
        'Valor esperado',
        102
      ),
    ],
  },
  {
    id: 'semantica',
    title: 'Semântica',
    slug: 'semantica',
    discipline: 'portuguese',
    orderIndex: 1,
    questionCount: 10,
    resources: [],
    skills: [
      makeSkill(
        'semantica',
        'Semântica',
        'portuguese',
        'por-variacao',
        'Variação linguística',
        101
      ),
    ],
  },
];

function renderSearch(discipline?: string) {
  return render(
    <TrailSearch subjects={subjects} discipline={discipline}>
      <p>Listagem padrão da trilha</p>
    </TrailSearch>
  );
}

describe('TrailSearch', () => {
  it('não cita uma habilidade específica no placeholder', () => {
    renderSearch();

    expect(
      screen
        .getByRole('searchbox', { name: 'Pesquisar na trilha' })
        .getAttribute('placeholder')
    ).toBe('Disciplina, tema ou habilidade');
  });

  it('mostra a listagem padrão enquanto não há consulta', () => {
    renderSearch();

    expect(
      screen.getByRole('searchbox', { name: 'Pesquisar na trilha' })
    ).toBeTruthy();
    expect(screen.getByText('Listagem padrão da trilha')).toBeTruthy();
    expect(screen.queryByText('Habilidades')).toBeNull();
  });

  it('busca habilidades e temas ignorando acentos e maiúsculas', () => {
    renderSearch();
    const input = screen.getByRole('searchbox', {
      name: 'Pesquisar na trilha',
    });

    fireEvent.change(input, { target: { value: 'VARIAVEIS aleatorias' } });

    expect(screen.queryByText('Listagem padrão da trilha')).toBeNull();
    expect(screen.getByRole('status').textContent).toBe(
      '1 resultado para “VARIAVEIS aleatorias”.'
    );

    const skillsGroup = screen.getByRole('heading', {
      name: 'Habilidades',
    }).parentElement as HTMLElement;
    const link = within(skillsGroup).getByRole('link');
    expect(link.getAttribute('href')).toBe(
      '/subjects/probabilidade#skill-mat-variaveis-aleatorias'
    );
    expect(link.textContent).toContain('Variáveis aleatórias');
    expect(link.textContent).toContain('Matemática');
    expect(link.textContent).toContain('Probabilidade');
    expect(link.textContent).toContain('Habilidade');
  });

  it('busca tema e disciplina e monta os links de navegação', () => {
    renderSearch();
    const input = screen.getByRole('searchbox', {
      name: 'Pesquisar na trilha',
    });

    fireEvent.change(input, { target: { value: 'semantica' } });

    expect(screen.getByRole('heading', { name: 'Temas' })).toBeTruthy();
    const tema = screen.getByRole('link', { name: /Semântica/ });
    expect(tema.getAttribute('href')).toBe('/subjects/semantica');
    expect(tema.textContent).toContain('Língua Portuguesa');

    fireEvent.change(input, { target: { value: 'matematica' } });
    expect(screen.getByRole('heading', { name: 'Disciplinas' })).toBeTruthy();
    const disciplina = screen.getByRole('link', { name: /Matemática/ });
    expect(disciplina.getAttribute('href')).toBe('/disciplinas/mathematics');
    expect(disciplina.textContent).toContain('1 tema');
    expect(disciplina.textContent).toContain('2 habilidades');
  });

  it('informa quando não há resultados e restaura a listagem ao limpar', () => {
    renderSearch();
    const input = screen.getByRole('searchbox', {
      name: 'Pesquisar na trilha',
    });

    fireEvent.change(input, { target: { value: 'inexistente' } });

    expect(screen.getByRole('status').textContent).toBe(
      'Nenhum resultado para “inexistente”.'
    );
    expect(screen.queryByText('Listagem padrão da trilha')).toBeNull();
    expect(screen.queryByRole('link')).toBeNull();

    fireEvent.change(input, { target: { value: '  ' } });
    expect(screen.getByText('Listagem padrão da trilha')).toBeTruthy();
  });

  it('restringe a busca à disciplina quando informada', () => {
    renderSearch('mathematics');
    const input = screen.getByRole('searchbox', {
      name: 'Pesquisar na trilha',
    });

    fireEvent.change(input, { target: { value: 'semantica' } });
    expect(screen.getByRole('status').textContent).toBe(
      'Nenhum resultado para “semantica”.'
    );

    fireEvent.change(input, { target: { value: 'probabilidade' } });
    expect(
      screen.getByRole('link', { name: /Probabilidade/ }).getAttribute('href')
    ).toBe('/subjects/probabilidade');
    expect(screen.queryByRole('heading', { name: 'Disciplinas' })).toBeNull();
  });
});
