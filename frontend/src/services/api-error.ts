export type ApiErrorKind =
  | 'network'
  | 'validation'
  | 'not-found'
  | 'rate-limited'
  | 'server'
  | 'unknown';

export type ApiErrorOptions = {
  kind: ApiErrorKind;
  status?: number;
  code?: string;
  title?: string;
  detail?: string | null;
  traceId?: string | null;
  cause?: unknown;
};

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;
  readonly code?: string;
  readonly title?: string;
  readonly detail?: string | null;
  readonly traceId?: string | null;

  constructor(message: string, options: ApiErrorOptions) {
    super(
      message,
      options.cause === undefined ? undefined : { cause: options.cause }
    );
    this.name = 'ApiError';
    this.kind = options.kind;
    this.status = options.status;
    this.code = options.code;
    this.title = options.title;
    this.detail = options.detail;
    this.traceId = options.traceId;
  }
}

export function kindForStatus(status: number): ApiErrorKind {
  if (status === 400 || status === 422) {
    return 'validation';
  }
  if (status === 404) {
    return 'not-found';
  }
  if (status === 429) {
    return 'rate-limited';
  }
  if (status >= 500) {
    return 'server';
  }
  return 'unknown';
}

/**
 * Mensagem estavel por `code`/classe de erro (SEC-07). O corpo tecnico da API
 * nunca e renderizado; ele fica apenas no console para diagnostico.
 */
export function friendlyApiMessage(error: unknown): string {
  if (error instanceof ApiError) {
    switch (error.code) {
      case 'QUESTION_VERSION_REQUIRED':
      case 'QUESTION_VERSION_MISMATCH':
        return 'A versão desta questão mudou. Volte à prática e inicie uma nova sessão.';
      case 'LESSON_NOT_FOUND':
        return 'Esta habilidade ainda não tem lição publicada.';
      case 'SUBJECT_NOT_FOUND':
      case 'SKILL_NOT_FOUND':
      case 'QUESTION_NOT_FOUND':
        return 'Este conteúdo não está mais disponível. Volte à trilha e tente novamente.';
      case 'INVALID_ANSWER':
      case 'INVALID_LIMIT':
      case 'INVALID_REQUEST':
      case 'UNKNOWN_DIFFICULTY':
        return 'Os dados enviados não foram aceitos. Revise as opções e tente novamente.';
      default:
        break;
    }
  }

  const kind = error instanceof ApiError ? error.kind : 'unknown';
  switch (kind) {
    case 'validation':
      return 'Os dados enviados não foram aceitos. Revise as opções e tente novamente.';
    case 'not-found':
      return 'Este conteúdo não está mais disponível. Volte à trilha e tente novamente.';
    case 'rate-limited':
      return 'Muitas tentativas em pouco tempo. Aguarde alguns instantes e tente novamente.';
    case 'server':
      return 'O serviço está indisponível no momento. Tente novamente em instantes.';
    case 'network':
      return 'Não foi possível conectar ao serviço. Verifique sua conexão e tente novamente.';
    default:
      return 'Não foi possível concluir a operação. Tente novamente.';
  }
}
