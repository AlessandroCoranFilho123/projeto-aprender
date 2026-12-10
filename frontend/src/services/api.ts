const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

async function request(path: string, options: RequestInit = {}): Promise<Response> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`API ${res.status} ${res.statusText}: ${text}`);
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
  listSubjects(): Promise<Subject[]> {
    return request('/api/subjects').then((r) => r.json());
  },

  listSkills(subjectId: string): Promise<Skill[]> {
    return request(`/api/subjects/${subjectId}/skills`).then((r) => r.json());
  },

  getLesson(skillId: string): Promise<Lesson> {
    return request(`/api/skills/${skillId}/lesson`).then((r) => r.json());
  },

  listQuestions(skillId: string): Promise<Question[]> {
    return request(`/api/skills/${skillId}/questions`).then((r) => r.json());
  },

  submitAttempt(skillId: string, questionId: string, answer: string): Promise<AttemptResponse> {
    return request(`/api/skills/${skillId}/questions/${questionId}/attempt`, {
      method: 'POST',
      body: JSON.stringify({ answer }),
    }).then((r) => r.json());
  },
};