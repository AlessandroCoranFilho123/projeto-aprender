import { describe, expect, it } from 'vitest';
import { SubjectOverview } from './content';
import { normalizeSearchText, searchTrail } from './trailSearch';

function skill(
  subject: Pick<SubjectOverview, 'id' | 'slug' | 'title' | 'discipline'>,
  overrides: Partial<SubjectOverview['skills'][number]> & {
    id: string;
    name: string;
    orderIndex: number;
  }
): SubjectOverview['skills'][number] {
  return {
    code: overrides.id.toUpperCase(),
    description: null,
    prerequisiteCodes: [],
    questionCount: 10,
    difficultyCounts: { easy: 4, medium: 3, hard: 3 },
    subjectId: subject.id,
    subjectSlug: subject.slug,
    subjectTitle: subject.title,
    discipline: subject.discipline,
    ...overrides,
  };
}

function subject(
  overrides: Partial<SubjectOverview> & {
    id: string;
    title: string;
    discipline: string;
    orderIndex: number;
  },
  skillDefs: Array<{
    id: string;
    name: string;
    orderIndex: number;
  }>
): SubjectOverview {
  const base = {
    slug: overrides.id,
    questionCount: skillDefs.length * 10,
    resources: [],
  };
  const merged: SubjectOverview = {
    ...base,
    ...overrides,
    skills: skillDefs.map((definition) =>
      skill(
        {
          id: overrides.id,
          slug: overrides.id,
          title: overrides.title,
          discipline: overrides.discipline,
        },
        definition
      )
    ),
  };
  return merged;
}

const probabilidade = subject(
  {
    id: 'probabilidade',
    title: 'Probabilidade',
    discipline: 'mathematics',
    orderIndex: 2,
  },
  [
    {
      id: 'mat-variaveis-aleatorias',
      name: 'Variáveis aleatórias',
      orderIndex: 101,
    },
    {
      id: 'mat-valor-esperado',
      name: 'Valor esperado',
      orderIndex: 102,
    },
  ]
);

const fundamentos = subject(
  {
    id: 'fundamentos-mat',
    title: 'Fundamentos de Matemática',
    discipline: 'mathematics',
    orderIndex: 1,
  },
  [
    {
      id: 'mat-subtracao',
      name: 'Subtração simples',
      orderIndex: 101,
    },
  ]
);

const portugues = subject(
  {
    id: 'portugues-semantica',
    title: 'Semântica',
    discipline: 'portuguese',
    orderIndex: 1,
  },
  [
    {
      id: 'por-variaveis-linguisticas',
      name: 'Variação linguística',
      orderIndex: 101,
    },
  ]
);

const subjects = [probabilidade, fundamentos, portugues];

describe('normalizeSearchText', () => {
  it('remove acentos, ignora maiúsculas e apara espaços', () => {
    expect(normalizeSearchText('  Variáveis ALEATÓRIAS  ')).toBe(
      'variaveis aleatorias'
    );
  });
});

describe('searchTrail', () => {
  it('busca habilidades sem exigir acento e devolve o tema e a disciplina', () => {
    const results = searchTrail(subjects, 'variaveis aleatorias');

    expect(results.disciplines).toEqual([]);
    expect(results.subjects).toEqual([]);
    expect(results.skills).toHaveLength(1);
    expect(results.skills[0].skill.id).toBe('mat-variaveis-aleatorias');
    expect(results.skills[0].subject.id).toBe('probabilidade');
    expect(results.skills[0].disciplineLabel).toBe('Matemática');
  });

  it('busca disciplinas, temas e habilidades pelo nome', () => {
    const disciplina = searchTrail(subjects, 'matematica');
    expect(disciplina.disciplines.map((item) => item.id)).toEqual([
      'mathematics',
    ]);
    expect(disciplina.disciplines[0]).toMatchObject({
      label: 'Matemática',
      subjectCount: 2,
      skillCount: 3,
    });

    const tema = searchTrail(subjects, 'probabilidade');
    expect(tema.subjects.map((item) => item.subject.id)).toEqual([
      'probabilidade',
    ]);

    const habilidade = searchTrail(subjects, 'valor esperado');
    expect(habilidade.skills.map((item) => item.skill.id)).toEqual([
      'mat-valor-esperado',
    ]);
  });

  it('exige que todos os termos apareçam no mesmo nome pesquisado', () => {
    const results = searchTrail(subjects, 'aleatorias probabilidade');
    expect(results).toEqual({
      disciplines: [],
      subjects: [],
      skills: [],
    });
  });

  it('retorna vazio para consulta em branco', () => {
    expect(searchTrail(subjects, '   ')).toEqual({
      disciplines: [],
      subjects: [],
      skills: [],
    });
  });

  it('agrupa por disciplina e ordena temas e habilidades por orderIndex', () => {
    const results = searchTrail(subjects, 'a');
    // Disciplinas em ordem alfabética em pt-BR: Língua Portuguesa antes de Matemática.
    expect(results.subjects.map((item) => item.subject.id)).toEqual([
      'portugues-semantica',
      'fundamentos-mat',
      'probabilidade',
    ]);
    const probabilidadeSkills = results.skills
      .filter((item) => item.subject.id === 'probabilidade')
      .map((item) => item.skill.id);
    expect(probabilidadeSkills).toEqual([
      'mat-variaveis-aleatorias',
      'mat-valor-esperado',
    ]);
  });

  it('restringe temas e habilidades à disciplina informada', () => {
    const results = searchTrail(subjects, 'semantica', 'portuguese');
    expect(results.disciplines).toEqual([]);
    expect(results.subjects.map((item) => item.subject.id)).toEqual([
      'portugues-semantica',
    ]);

    const foraDoEscopo = searchTrail(subjects, 'probabilidade', 'portuguese');
    expect(foraDoEscopo).toEqual({
      disciplines: [],
      subjects: [],
      skills: [],
    });
  });

  it('encontra habilidades fora do recorte de disciplina quando não há escopo', () => {
    const results = searchTrail(subjects, 'variacao');
    expect(results.skills).toHaveLength(1);
    expect(results.skills[0].disciplineLabel).toBe('Língua Portuguesa');
  });
});
