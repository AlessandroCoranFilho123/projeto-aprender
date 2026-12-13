import { ApiError, kindForStatus } from './api-error';

// No navegador, NEXT_PUBLIC_API_URL precisa apontar para um endereco alcancavel
// pelo usuario. Em Docker, o servidor Next usa INTERNAL_API_URL para falar com
// o backend pelo nome do servico, sem expor esse nome ao bundle do cliente.
const PUBLIC_API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
const API_URL =
  typeof window === 'undefined'
    ? process.env.INTERNAL_API_URL || PUBLIC_API_URL
    : PUBLIC_API_URL;

async function request(
  path: string,
  options: RequestInit = {}
): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
  } catch (cause) {
    console.error('[api] falha de rede', { path });
    throw new ApiError('Falha de rede ao chamar a API', {
      kind: 'network',
      cause,
    });
  }
  if (!res.ok) {
    // Drena o corpo sem renderiza-lo: detalhes internos ficam no console.
    await res.text().catch(() => '');
    console.error('[api] resposta de erro', { path, status: res.status });
    throw new ApiError(`API ${res.status}`, {
      kind: kindForStatus(res.status),
      status: res.status,
    });
  }
  return res;
}

export interface Subject {
  id: string;
  title: string;
  slug: string;
  discipline: string;
  orderIndex: number;
}

export interface Skill {
  id: string;
  code: string;
  name: string;
  description: string | null;
  orderIndex: number;
  prerequisiteCodes: string[] | null;
  difficulty: string | null;
  questionCount: number;
  difficultyCounts?: Record<string, number>;
}

export interface Lesson {
  id: string;
  skillId: string;
  title: string;
  contentMarkdown: string;
  orderIndex: number;
}

export interface QuestionOption {
  optionId: string;
  text: string;
}

export interface Question {
  id: string;
  type: string;
  difficulty: string;
  slug: string;
  statement: string;
  options: QuestionOption[];
}

export interface AttemptRequest {
  answer: string;
}

export interface AttemptResponse {
  correct: boolean;
  explanation: string;
  correctAnswer: string;
}

export const api = {
  async listSubjects(): Promise<Subject[]> {
    try {
      return await request('/api/subjects').then((r) => r.json());
    } catch {
      return [];
    }
  },

  async listSkills(subjectId: string): Promise<Skill[]> {
    try {
      return await request(`/api/subjects/${subjectId}/skills`).then((r) =>
        r.json()
      );
    } catch {
      return [];
    }
  },

  async getLesson(skillId: string): Promise<Lesson> {
    try {
      return await request(`/api/skills/${skillId}/lesson`).then((r) =>
        r.json()
      );
    } catch {
      return {
        id: '',
        skillId,
        title: 'Lição não disponível',
        contentMarkdown:
          'Não foi possível carregar a lição. Verifique se o backend está rodando.',
        orderIndex: 0,
      };
    }
  },

  async listQuestions(
    skillId: string,
    difficulty?: string
  ): Promise<Question[]> {
    try {
      const query = difficulty
        ? `?difficulty=${encodeURIComponent(difficulty)}`
        : '';
      return await request(`/api/skills/${skillId}/questions${query}`).then(
        (r) => r.json()
      );
    } catch {
      return [];
    }
  },

  async submitAttempt(
    skillId: string,
    questionId: string,
    answer: string
  ): Promise<AttemptResponse> {
    return await request(
      `/api/skills/${skillId}/questions/${questionId}/attempt`,
      {
        method: 'POST',
        body: JSON.stringify({ answer }),
      }
    ).then((r) => r.json());
  },
};
