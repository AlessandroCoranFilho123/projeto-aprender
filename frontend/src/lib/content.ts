import { api, Question, Skill, Subject } from '@/services/api';

export type SkillOverview = Skill;

export type SubjectOverview = Subject & {
  questionCount: number;
  skills: SkillOverview[];
};

export type SkillContext = {
  subject: Subject;
  skill: Skill;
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

/** Carrega disciplinas, habilidades e a contagem de questões de cada habilidade. */
export async function loadSubjectOverviews(): Promise<SubjectOverview[]> {
  const subjects = await api.listSubjects();

  return Promise.all(
    subjects.map(async (subject) => {
      const skills = await api.listSkills(subject.id);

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
}

/** Descobre a disciplina e a habilidade de uma rota /skills/[skillId]. */
export async function findSkillContext(
  skillId: string
): Promise<SkillContext | null> {
  const subjects = await api.listSubjects();

  for (const subject of subjects) {
    const skills = await api.listSkills(subject.id);
    const skill = skills.find((item) => item.id === skillId);
    if (skill) {
      return { subject, skill };
    }
  }

  return null;
}

export async function loadSkillQuestions(skillId: string): Promise<Question[]> {
  return api.listQuestions(skillId);
}
