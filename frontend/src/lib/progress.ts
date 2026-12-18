export type Attempt = {
  id: string;
  skillId: string;
  skillName: string | null;
  questionId: string;
  correct: boolean;
  at: string;
  // Tentativas migradas de v1 nao registravam a versao corrigida.
  questionVersionId: string | null;
  versionNumber: number | null;
};

export type PracticeSession = {
  id: string;
  at: string;
  subjectTitle: string;
  skillNames: string[];
  total: number;
  correct: number;
};

export type NewAttempt = {
  skillId: string;
  skillName?: string | null;
  questionId: string;
  correct: boolean;
  questionVersionId: string;
  versionNumber: number;
};

export const PROGRESS_EVENT = 'projeto-aprender:progress';

export const ACCURACY_LOW = 45;
export const ACCURACY_TARGET = 75;
// Mínimo de tentativas registradas para considerar a acurácia de uma skill
// representativa. Abaixo disso a interface trata o dado como "sem dados"
// em vez de rotular a skill como fraca ou dominada.
export const MIN_ATTEMPTS_FOR_DIAGNOSIS = 2;
// "Dominado" exige questões distintas respondidas recentemente corretamente,
// não a mesma questão repetida.
export const MASTERY_MIN_QUESTIONS = 2;
export const MASTERY_WINDOW_DAYS = 30;

/** Conta questões distintas respondidas dentro de um escopo (ex.: uma disciplina,
 * um tema ou uma lista de skills). É a base da barra de "progresso": quanto do
 * catálogo o estudante já respondeu ao menos uma vez. */
export function distinctAttemptedQuestions(
  attempts: Attempt[],
  skillIds?: Iterable<string>
): number {
  const filter = skillIds ? new Set(skillIds) : null;
  const seen = new Set<string>();
  for (const attempt of attempts) {
    if (filter && !filter.has(attempt.skillId)) continue;
    seen.add(attempt.questionId);
  }
  return seen.size;
}

/** Percentual (0–100) respondido do total; total 0 devolve 0. */
export function progressPercent(done: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(100, Math.round((done / total) * 100));
}

const ATTEMPTS_KEY = 'projeto-aprender:attempts:v2';
const LEGACY_ATTEMPTS_KEY = 'projeto-aprender:attempts:v1';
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

function readRaw(key: string): string | null {
  if (!canUseStorage()) return null;

  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function parseArray(raw: string): unknown[] | null {
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeList<T>(key: string, value: T[], notify = true): void {
  if (!canUseStorage()) return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    if (notify) {
      window.dispatchEvent(new Event(PROGRESS_EVENT));
    }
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

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

function isValidDate(value: unknown): value is string {
  return typeof value === 'string' && !Number.isNaN(Date.parse(value));
}

function toAttempt(value: unknown): Attempt | null {
  if (!isRecord(value)) return null;
  if (
    !isNonEmptyString(value.id) ||
    !isNonEmptyString(value.skillId) ||
    !isNonEmptyString(value.questionId) ||
    typeof value.correct !== 'boolean' ||
    !isValidDate(value.at)
  ) {
    return null;
  }

  const questionVersionId =
    typeof value.questionVersionId === 'string' &&
    value.questionVersionId.length > 0
      ? value.questionVersionId
      : null;
  const versionNumber =
    typeof value.versionNumber === 'number' &&
    Number.isInteger(value.versionNumber) &&
    value.versionNumber > 0
      ? value.versionNumber
      : null;

  return {
    id: value.id,
    skillId: value.skillId,
    skillName: isNonEmptyString(value.skillName) ? value.skillName : null,
    questionId: value.questionId,
    correct: value.correct,
    at: value.at,
    questionVersionId,
    versionNumber,
  };
}

function toSession(value: unknown): PracticeSession | null {
  if (!isRecord(value)) return null;
  if (
    !isNonEmptyString(value.id) ||
    !isValidDate(value.at) ||
    typeof value.subjectTitle !== 'string' ||
    !Array.isArray(value.skillNames) ||
    !value.skillNames.every((name) => typeof name === 'string') ||
    typeof value.total !== 'number' ||
    !Number.isInteger(value.total) ||
    value.total < 0 ||
    typeof value.correct !== 'number' ||
    !Number.isInteger(value.correct) ||
    value.correct < 0 ||
    value.correct > value.total
  ) {
    return null;
  }

  return {
    id: value.id,
    at: value.at,
    subjectTitle: value.subjectTitle,
    skillNames: value.skillNames,
    total: value.total,
    correct: value.correct,
  };
}

function readValidList<T>(
  key: string,
  parse: (value: unknown) => T | null
): { found: boolean; items: T[] } {
  const raw = readRaw(key);
  if (raw === null) return { found: false, items: [] };

  const parsed = parseArray(raw);
  if (!parsed) return { found: true, items: [] };

  const items = parsed.map(parse).filter((item): item is T => item !== null);

  if (items.length !== parsed.length) {
    // CQ-07: descarta apenas as entradas invalidas, preservando o restante.
    writeList(key, items, false);
  }

  return { found: true, items };
}

export function readAttempts(): Attempt[] {
  const current = readValidList(ATTEMPTS_KEY, toAttempt);
  if (current.found) {
    return current.items;
  }

  // Migracao unica de attempts:v1 (ADR-0012). O v1 nao e apagado para que uma
  // eventual recuperacao manual continue possivel.
  const legacy = readValidList(LEGACY_ATTEMPTS_KEY, toAttempt);
  if (!legacy.found) {
    return [];
  }

  const migrated = legacy.items.slice(-MAX_ATTEMPTS);
  writeList(ATTEMPTS_KEY, migrated, false);
  return migrated;
}

export function readSessions(): PracticeSession[] {
  const current = readValidList(SESSIONS_KEY, toSession);
  return current.items
    .slice(0, MAX_SESSIONS)
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());
}

export function recordAttempt(input: NewAttempt): Attempt {
  if (
    !input.questionVersionId ||
    !Number.isInteger(input.versionNumber) ||
    input.versionNumber < 1
  ) {
    throw new Error(
      'A tentativa exige a versao da questao devolvida pela sessao.'
    );
  }

  const attempt: Attempt = {
    ...input,
    skillName: input.skillName ?? null,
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

/** Classe da barra de progresso, centralizada para toda a interface. */
export function accuracyClassName(accuracy: number | null): '' | 'low' | 'hi' {
  if (accuracy === null) return '';
  if (accuracy < ACCURACY_LOW) return 'low';
  if (accuracy >= ACCURACY_TARGET) return 'hi';
  return '';
}

/** Classe de chip coerente com a barra (`n` sem dados, `a` baixo, `g` meta). */
export function accuracyChipClassName(
  accuracy: number | null
): '' | 'n' | 'a' | 'g' {
  if (accuracy === null) return 'n';
  if (accuracy >= ACCURACY_TARGET) return 'g';
  if (accuracy < ACCURACY_LOW) return 'a';
  return '';
}

/**
 * Ultima tentativa de cada questao, da mais recente para a mais antiga.
 * O historico agrupa por questao e preserva a versao corrigida (ADR-0012).
 */
export function latestAttemptsByQuestion(attempts: Attempt[]): Attempt[] {
  const latest = new Map<string, Attempt>();

  for (const attempt of attempts) {
    const current = latest.get(attempt.questionId);
    if (
      !current ||
      new Date(attempt.at).getTime() >= new Date(current.at).getTime()
    ) {
      latest.set(attempt.questionId, attempt);
    }
  }

  return [...latest.values()].sort(
    (a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()
  );
}

export type SkillSummary = { count: number; correct: number };

/**
 * Índice único por skill (PERF-04): evita varrer o array de tentativas uma
 * vez por skill/disciplina a cada render. Memoizar no componente com
 * useMemo(() => summarizeAttemptsBySkill(attempts), [attempts]).
 */
export function summarizeAttemptsBySkill(
  attempts: Attempt[]
): Map<string, SkillSummary> {
  const summary = new Map<string, SkillSummary>();
  for (const attempt of attempts) {
    const current = summary.get(attempt.skillId) ?? { count: 0, correct: 0 };
    current.count += 1;
    if (attempt.correct) current.correct += 1;
    summary.set(attempt.skillId, current);
  }
  return summary;
}

/** Acurácia agregada (%) a partir do índice, ou null sem tentativas. */
export function accuracyFromSummaries(
  summaries: Map<string, SkillSummary>,
  skillIds: Iterable<string>
): number | null {
  let count = 0;
  let correct = 0;
  for (const id of skillIds) {
    const entry = summaries.get(id);
    if (entry) {
      count += entry.count;
      correct += entry.correct;
    }
  }
  return count === 0 ? null : Math.round((correct / count) * 100);
}

/**
 * Acurácia atual (%) por skill: considera apenas a tentativa mais recente de
 * cada questão distinta. Refazer uma questão com acerto substitui o resultado
 * anterior na porcentagem exibida — o estado "dominado/andamento/revisar"
 * acompanha o desempenho presente, não o histórico completo (que permanece
 * disponível em summarizeAttemptsBySkill, usado só como gate de volume).
 */
export function currentAccuracyBySkill(
  attempts: Attempt[]
): Map<string, number> {
  const summaries = summarizeAttemptsBySkill(
    latestAttemptsByQuestion(attempts)
  );
  const result = new Map<string, number>();
  summaries.forEach((summary, skillId) => {
    result.set(skillId, Math.round((summary.correct / summary.count) * 100));
  });
  return result;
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
  // Considera apenas a janela recente. Repetir a mesma questão não conta
  // como evidência de domínio: o que manda é acertar `MASTERY_MIN_QUESTIONS`
  // questões distintas, mantidas na janela.
  const recent = attemptsInLastDays(attempts, MASTERY_WINDOW_DAYS);
  const bySkill = new Map<string, Map<string, Attempt>>();

  for (const attempt of recent) {
    const byQuestion =
      bySkill.get(attempt.skillId) ?? new Map<string, Attempt>();
    const current = byQuestion.get(attempt.questionId);
    if (
      !current ||
      new Date(attempt.at).getTime() >= new Date(current.at).getTime()
    ) {
      byQuestion.set(attempt.questionId, attempt);
    }
    bySkill.set(attempt.skillId, byQuestion);
  }

  const mastered = new Set<string>();
  bySkill.forEach((byQuestion, skillId) => {
    const latest = [...byQuestion.values()];
    if (latest.length < MASTERY_MIN_QUESTIONS) return;
    const correct = latest.filter((attempt) => attempt.correct).length;
    const accuracy = Math.round((correct / latest.length) * 100);
    if (accuracy >= ACCURACY_TARGET) {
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
