export type ApiErrorKind =
  | 'network'
  | 'validation'
  | 'not-found'
  | 'rate-limited'
  | 'server'
  | 'unknown';

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;

  constructor(
    message: string,
    options: { kind: ApiErrorKind; status?: number; cause?: unknown }
  ) {
    super(
      message,
      options.cause === undefined ? undefined : { cause: options.cause }
    );
    this.name = 'ApiError';
    this.kind = options.kind;
    this.status = options.status;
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
 * Mensagem estavel por classe de erro (SEC-07). O corpo tecnico da API nunca
 * e renderizado; ele fica apenas no console para diagnostico.
 */
export function friendlyApiMessage(error: unknown): string {
  const kind = error instanceof ApiError ? error.kind : 'unknown';
  switch (kind) {
    case 'validation':
      return 'A resposta enviada nao foi aceita. Revise os dados e tente novamente.';
    case 'not-found':
      return 'Este conteudo nao esta mais disponivel. Atualize a pagina e tente novamente.';
    case 'rate-limited':
      return 'Muitas tentativas em pouco tempo. Aguarde alguns instantes e tente novamente.';
    case 'server':
      return 'O servico de correcao esta indisponivel no momento. Tente novamente em instantes.';
    case 'network':
      return 'Nao foi possivel conectar ao servico. Verifique sua conexao e tente novamente.';
    default:
      return 'Nao foi possivel corrigir a resposta. Tente novamente.';
  }
}
