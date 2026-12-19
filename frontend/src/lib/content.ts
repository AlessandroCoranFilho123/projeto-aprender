import {
  api,
  PracticeSessionOptions,
  PracticeSessionResponse,
  RoadmapSubject,
  Skill,
} from '@/services/api';

export type SkillOverview = Skill;

export type SubjectOverview = RoadmapSubject;

export type SkillContext = {
  subjectId: string;
  subjectSlug: string;
  subjectTitle: string;
  discipline: string;
  skill: Skill;
};

export type DisciplineGroup = {
  id: string;
  label: string;
  subjects: SubjectOverview[];
};

const DISCIPLINE_LABELS: Record<string, string> = {
  mathematics: 'Matemática',
  portuguese: 'Língua Portuguesa',
  informatics: 'Informática',
  logic: 'Raciocínio Lógico',
  history: 'História',
  geography: 'Geografia',
  physics: 'Física',
  chemistry: 'Química',
  biology: 'Biologia',
};

export function disciplineLabel(discipline: string): string {
  return DISCIPLINE_LABELS[discipline] ?? discipline;
}

const DISCIPLINE_ICONS: Record<string, string> = {
  mathematics: '📐',
  physics: '⚛️',
  chemistry: '🧪',
  portuguese: '📖',
  biology: '🧬',
  history: '🏛️',
  geography: '🌎',
  informatics: '💻',
  logic: '🧩',
};

const DEFAULT_DISCIPLINE_ICON = '📘';

/** Ícone (emoji) da disciplina, exibido antes do título nos cards e páginas. */
export function disciplineIcon(discipline: string): string {
  return DISCIPLINE_ICONS[discipline] ?? DEFAULT_DISCIPLINE_ICON;
}

export function difficultyLabel(difficulty: string | null | undefined): string {
  switch (difficulty) {
    case 'easy':
      return 'Fácil';
    case 'medium':
      return 'Média';
    case 'hard':
      return 'Difícil';
    default:
      return 'Livre';
  }
}

/**
 * Agrupa temas por disciplina mantendo a ordem do currículo dentro de cada
 * grupo e ordenando as disciplinas pelo rótulo em pt-BR (CQ-05).
 */
export function groupSubjectsByDiscipline(
  subjects: SubjectOverview[]
): DisciplineGroup[] {
  const groups = new Map<string, SubjectOverview[]>();

  for (const subject of subjects) {
    const list = groups.get(subject.discipline) ?? [];
    list.push(subject);
    groups.set(subject.discipline, list);
  }

  return [...groups.entries()]
    .map(([discipline, items]) => ({
      id: discipline,
      label: disciplineLabel(discipline),
      subjects: [...items].sort((a, b) => a.orderIndex - b.orderIndex),
    }))
    .sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'));
}

/**
 * Carrega o catálogo agregado em uma única chamada (PERF-01): temas, habilidades,
 * pré-requisitos e contagens chegam juntos, evitando o fan-out de 1 + N HTTP.
 */
export async function loadSubjectOverviews(): Promise<SubjectOverview[]> {
  return api.listRoadmap();
}

/** Contexto da skill via endpoint direto, sem varrer subjects (ADR-0019). */
export async function findSkillContext(skillId: string): Promise<SkillContext> {
  const skill = await api.getSkill(skillId);
  return {
    subjectId: skill.subjectId,
    subjectSlug: skill.subjectSlug,
    subjectTitle: skill.subjectTitle,
    discipline: skill.discipline,
    skill,
  };
}

export async function loadPracticeSession(
  skillId: string,
  options: PracticeSessionOptions = {}
): Promise<PracticeSessionResponse> {
  return api.practiceSession(skillId, options);
}
