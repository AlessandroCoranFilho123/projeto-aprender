export type Attempt = {
  id: string;
  skillId: string;
  questionId: string;
  correct: boolean;
  at: string;
};

export type PracticeSession = {
  id: string;
  at: string;
  subjectTitle: string;
  skillNames: string[];
  total: number;
  correct: number;
};

export const PROGRESS_EVENT = 'projeto-aprender:progress';

const ATTEMPTS_KEY = 'projeto-aprender:attempts:v1';
const SESSIONS_KEY = 'projeto-aprender:sessions:v1';
const MAX_ATTEMPTS = 1000;
const MAX_SESSIONS = 50;

function canUseStorage(): boolean {
  try {
    return typeof window !== 'undefined' && Boolean(window.localStorage);
  } catch {
    return false;
  }
}

function readList<T>(key: string): T[] {
  if (!canUseStorage()) return [];

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeList<T>(key: string, value: T[]): void {
  if (!canUseStorage()) return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  } catch {
    // Armazenamento cheio ou bloqueado: o app continua funcionando sem histórico.
  }
}

function uid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function readAttempts(): Attempt[] {
  return readList<Attempt>(ATTEMPTS_KEY);
}

export function readSessions(): PracticeSession[] {
  return readList<PracticeSession>(SESSIONS_KEY).sort(
    (a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()
  );
}

export function recordAttempt(input: Omit<Attempt, 'id' | 'at'>): Attempt {
  const attempt: Attempt = {
    ...input,
    id: uid(),
    at: new Date().toISOString(),
  };

  const attempts = [...readAttempts(), attempt].slice(-MAX_ATTEMPTS);
  writeList(ATTEMPTS_KEY, attempts);
  return attempt;
}

export function recordSession(
  input: Omit<PracticeSession, 'id' | 'at'>
): PracticeSession {
  const session: PracticeSession = {
    ...input,
    id: uid(),
    at: new Date().toISOString(),
  };

  const sessions = [session, ...readSessions()].slice(0, MAX_SESSIONS);
  writeList(SESSIONS_KEY, sessions);
  return session;
}

export function accuracyOf(attempts: Attempt[]): number | null {
  if (attempts.length === 0) return null;
  const correct = attempts.filter((attempt) => attempt.correct).length;
  return Math.round((correct / attempts.length) * 100);
}

export function attemptsForSkill(
  attempts: Attempt[],
  skillId: string
): Attempt[] {
  return attempts.filter((attempt) => attempt.skillId === skillId);
}

export function attemptsForSkills(
  attempts: Attempt[],
  skillIds: string[]
): Attempt[] {
  const ids = new Set(skillIds);
  return attempts.filter((attempt) => ids.has(attempt.skillId));
}

export function masteredSkillIds(attempts: Attempt[]): Set<string> {
  const bySkill = new Map<string, Attempt[]>();

  for (const attempt of attempts) {
    const list = bySkill.get(attempt.skillId) ?? [];
    list.push(attempt);
    bySkill.set(attempt.skillId, list);
  }

  const mastered = new Set<string>();
  bySkill.forEach((list, skillId) => {
    const accuracy = accuracyOf(list);
    if (list.length >= 2 && accuracy !== null && accuracy >= 75) {
      mastered.add(skillId);
    }
  });

  return mastered;
}

export type DayCount = {
  label: string;
  date: string;
  count: number;
};

function localDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Contagem de tentativas nos últimos `days` dias, incluindo hoje. */
export function attemptsByDay(attempts: Attempt[], days = 7): DayCount[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const result: DayCount[] = [];
  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    const key = localDateKey(date);
    const count = attempts.filter(
      (attempt) => localDateKey(new Date(attempt.at)) === key
    ).length;
    result.push({
      label: date
        .toLocaleDateString('pt-BR', { weekday: 'short' })
        .replace('.', '')
        .slice(0, 3),
      date: key,
      count,
    });
  }

  return result;
}

export function attemptsInLastDays(attempts: Attempt[], days = 7): Attempt[] {
  const threshold = new Date();
  threshold.setDate(threshold.getDate() - days);
  return attempts.filter((attempt) => new Date(attempt.at) >= threshold);
}
