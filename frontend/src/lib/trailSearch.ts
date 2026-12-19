import { disciplineLabel, SubjectOverview, SkillOverview } from '@/lib/content';

export type TrailDisciplineResult = {
  id: string;
  label: string;
  subjectCount: number;
  skillCount: number;
};

export type TrailSubjectResult = {
  subject: SubjectOverview;
  disciplineLabel: string;
};

export type TrailSkillResult = {
  skill: SkillOverview;
  subject: SubjectOverview;
  disciplineLabel: string;
};

export type TrailSearchResults = {
  disciplines: TrailDisciplineResult[];
  subjects: TrailSubjectResult[];
  skills: TrailSkillResult[];
};

/** Normaliza para busca: minúsculas, sem acentos e sem espaços nas pontas. */
export function normalizeSearchText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function tokenize(query: string): string[] {
  const normalized = normalizeSearchText(query);
  return normalized ? normalized.split(/\s+/) : [];
}

function matchesAllTokens(haystack: string, tokens: string[]): boolean {
  return tokens.every((token) => haystack.includes(token));
}

function sortByOrderIndex<T extends { orderIndex: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.orderIndex - b.orderIndex);
}

/**
 * Busca disciplinas, temas e habilidades por texto, ignorando acentos e
 * maiúsculas. Todos os termos da consulta precisam aparecer no nome
 * pesquisado. Quando `discipline` é informado, restringe temas e habilidades
 * àquela disciplina (usado na página da disciplina).
 */
export function searchTrail(
  subjects: SubjectOverview[],
  query: string,
  discipline?: string
): TrailSearchResults {
  const tokens = tokenize(query);
  const results: TrailSearchResults = {
    disciplines: [],
    subjects: [],
    skills: [],
  };

  if (tokens.length === 0) {
    return results;
  }

  const scoped = discipline
    ? subjects.filter((subject) => subject.discipline === discipline)
    : subjects;

  // Agrupa por disciplina mantendo a ordenação alfabética dos rótulos em pt-BR.
  const byDiscipline = new Map<string, SubjectOverview[]>();
  for (const subject of scoped) {
    const list = byDiscipline.get(subject.discipline) ?? [];
    list.push(subject);
    byDiscipline.set(subject.discipline, list);
  }

  const groups = [...byDiscipline.entries()].sort((a, b) =>
    disciplineLabel(a[0]).localeCompare(disciplineLabel(b[0]), 'pt-BR')
  );

  for (const [id, items] of groups) {
    const label = disciplineLabel(id);

    if (
      discipline === undefined &&
      matchesAllTokens(normalizeSearchText(label), tokens)
    ) {
      results.disciplines.push({
        id,
        label,
        subjectCount: items.length,
        skillCount: items.reduce(
          (total, subject) => total + subject.skills.length,
          0
        ),
      });
    }

    for (const subject of sortByOrderIndex(items)) {
      if (matchesAllTokens(normalizeSearchText(subject.title), tokens)) {
        results.subjects.push({ subject, disciplineLabel: label });
      }

      for (const skill of sortByOrderIndex(subject.skills)) {
        if (matchesAllTokens(normalizeSearchText(skill.name), tokens)) {
          results.skills.push({
            skill,
            subject,
            disciplineLabel: label,
          });
        }
      }
    }
  }

  return results;
}
