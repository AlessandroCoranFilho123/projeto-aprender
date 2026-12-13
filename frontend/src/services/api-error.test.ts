import { describe, expect, it } from 'vitest';
import { ApiError, friendlyApiMessage, kindForStatus } from './api-error';

describe('api-error', () => {
  it('classifica status HTTP', () => {
    expect(kindForStatus(400)).toBe('validation');
    expect(kindForStatus(422)).toBe('validation');
    expect(kindForStatus(404)).toBe('not-found');
    expect(kindForStatus(429)).toBe('rate-limited');
    expect(kindForStatus(500)).toBe('server');
    expect(kindForStatus(503)).toBe('server');
    expect(kindForStatus(418)).toBe('unknown');
  });

  it('traduz cada classe para mensagem amigavel sem detalhe tecnico', () => {
    expect(
      friendlyApiMessage(
        new ApiError('API 500', { kind: 'server', status: 500 })
      )
    ).not.toContain('API 500');
    expect(
      friendlyApiMessage(
        new ApiError('API 429', { kind: 'rate-limited', status: 429 })
      )
    ).toContain('Muitas tentativas');
    expect(
      friendlyApiMessage(new ApiError('falha', { kind: 'network' }))
    ).toContain('conectar');
    expect(friendlyApiMessage(new Error('API 500'))).toBe(
      'Não foi possível concluir a operação. Tente novamente.'
    );
  });

  it('prioriza o code do ProblemDetail sobre a classe do status', () => {
    const versionError = new ApiError('conflito', {
      kind: 'unknown',
      status: 409,
      code: 'QUESTION_VERSION_MISMATCH',
    });
    expect(friendlyApiMessage(versionError)).toContain(
      'A versão desta questão mudou'
    );

    const notFound = new ApiError('not found', {
      kind: 'not-found',
      status: 404,
      code: 'LESSON_NOT_FOUND',
    });
    expect(friendlyApiMessage(notFound)).toContain('ainda não tem lição');
  });

  it('nao expoe title, detail ou traceId do ProblemDetail na mensagem', () => {
    const error = new ApiError('API 500', {
      kind: 'server',
      status: 500,
      code: 'INTERNAL_ERROR',
      title: 'Erro interno',
      detail: 'NullPointerException em Foo.java',
      traceId: 'trace-123',
    });

    const message = friendlyApiMessage(error);
    expect(message).not.toContain('trace-123');
    expect(message).not.toContain('NullPointerException');
  });
});
