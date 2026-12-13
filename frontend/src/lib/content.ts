import {
  api,
  PracticeSessionOptions,
  PracticeSessionResponse,
  Skill,
  Subject,
} from '@/services/api';

export type SkillOverview = Skill;

export type SubjectOverview = Subject & {
  questionCount: number;
  skills: SkillOverview[];
};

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

/** Carrega disciplinas, habilidades e a contagem de questões de cada habilidade. */
export async function loadSubjectOverviews(): Promise<SubjectOverview[]> {
  const subjects = await api.listSubjects();

  const overviews = await Promise.all(
    subjects.map(async (subject) => {
      const skills = await api.listSkills(subject.slug);

      return {
        ...subject,
        skills,
        questionCount: skills.reduce(
          (total, skill) => total + skill.questionCount,
          0
        ),
      };
    })
  );

  return overviews.sort(
    (a, b) =>
      a.discipline.localeCompare(b.discipline) || a.orderIndex - b.orderIndex
  );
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
