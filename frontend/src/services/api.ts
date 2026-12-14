import type { components } from '@/types/api.generated';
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

// Conteudo do catalogo muda apenas quando o importador publica uma versao;
// leituras publicas usam o Data Cache do Next por 5 minutos. As tags permitem
// invalidacao sob demanda (revalidateTag('catalog')) apos uma importacao.
// Pratica e tentativa nunca sao cacheadas.
const CATALOG_CACHE = {
  next: { revalidate: 300, tags: ['catalog'] },
};
const NO_STORE = { cache: 'no-store' as const };

// Tipos de transporte derivados do contrato OpenAPI (ADR-0017). Nao declarar
// novamente os campos: o gate de drift mantem estes aliases sincronizados.
export type Subject = components['schemas']['SubjectDTO'];
export type RoadmapSubject = components['schemas']['RoadmapSubjectDTO'];
export type Skill = components['schemas']['SkillDTO'];
export type Lesson = components['schemas']['LessonDTO'];
export type Question = components['schemas']['QuestionDTO'];
export type QuestionOption = components['schemas']['QuestionOptionDTO'];
export type PracticeSessionResponse =
  components['schemas']['PracticeSessionDTO'];
export type QuestionAttemptRequest =
  components['schemas']['QuestionAttemptRequest'];
export type AttemptResponse = components['schemas']['QuestionAttemptResponse'];
export type ApiProblem = components['schemas']['ApiProblem'];

type ProblemBody = {
  code?: unknown;
  title?: unknown;
  detail?: unknown;
  traceId?: unknown;
};

function parseProblem(value: unknown): ApiProblem | null {
  if (typeof value !== 'object' || value === null) return null;
  const problem = value as ProblemBody;
  if (typeof problem.code !== 'string') return null;
  if (typeof problem.title !== 'string') return null;
  return value as ApiProblem;
}

async function readProblem(res: Response): Promise<ApiProblem | null> {
  const contentType = res.headers.get('content-type') ?? '';
  if (
    !contentType.includes('application/problem+json') &&
    !contentType.includes('application/json')
  ) {
    return null;
  }

  try {
    return parseProblem(await res.json());
  } catch {
    return null;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  cache: typeof CATALOG_CACHE | typeof NO_STORE = CATALOG_CACHE
): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set('Accept', 'application/json');
  if (options.body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...options,
      ...cache,
      headers,
    });
  } catch (cause) {
    console.error('[api] falha de rede', { path });
    throw new ApiError('Falha de rede ao chamar a API', {
      kind: 'network',
      cause,
    });
  }

  if (!res.ok) {
    const problem = await readProblem(res);
    // O detalhe tecnico fica no console; a UI escolhe a mensagem pelo `code`.
    console.error('[api] resposta de erro', {
      path,
      status: res.status,
      code: problem?.code,
      traceId: problem?.traceId,
    });
    throw new ApiError(`API ${res.status}`, {
      kind: kindForStatus(res.status),
      status: res.status,
      code: problem?.code,
      title: problem?.title,
      detail: problem?.detail,
      traceId: problem?.traceId,
    });
  }

  if (res.status === 204) {
    return undefined as T;
  }

  try {
    return (await res.json()) as T;
  } catch (cause) {
    console.error('[api] resposta sem JSON valido', {
      path,
      status: res.status,
    });
    throw new ApiError('Resposta invalida da API', {
      kind: 'server',
      status: res.status,
      cause,
    });
  }
}

export type PracticeSessionOptions = {
  limit?: number;
  difficulty?: string;
};

export const api = {
  async listSubjects(): Promise<Subject[]> {
    return request('/api/v1/subjects');
  },

  async listRoadmap(): Promise<RoadmapSubject[]> {
    return request('/api/v1/roadmap');
  },

  async listSkills(subjectSlug: string): Promise<Skill[]> {
    return request(
      `/api/v1/subjects/${encodeURIComponent(subjectSlug)}/skills`
    );
  },

  async getSkill(skillId: string): Promise<Skill> {
    return request(`/api/v1/skills/${encodeURIComponent(skillId)}`);
  },

  async getLesson(skillId: string): Promise<Lesson> {
    return request(`/api/v1/skills/${encodeURIComponent(skillId)}/lesson`);
  },

  async practiceSession(
    skillId: string,
    options: PracticeSessionOptions = {}
  ): Promise<PracticeSessionResponse> {
    const query = new URLSearchParams();
    if (options.limit !== undefined) {
      query.set('limit', String(options.limit));
    }
    if (options.difficulty) {
      query.set('difficulty', options.difficulty);
    }
    const suffix = query.toString();
    return request(
      `/api/v1/skills/${encodeURIComponent(skillId)}/practice-session${
        suffix ? `?${suffix}` : ''
      }`,
      {},
      NO_STORE
    );
  },

  async submitAttempt(
    skillId: string,
    questionId: string,
    attempt: QuestionAttemptRequest
  ): Promise<AttemptResponse> {
    return request(
      `/api/v1/skills/${encodeURIComponent(skillId)}/questions/${encodeURIComponent(
        questionId
      )}/attempt`,
      {
        method: 'POST',
        body: JSON.stringify(attempt),
      },
      NO_STORE
    );
  },
};
