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

  it('mapeia cada code de ProblemDetail para a mensagem estavel correta', () => {
    const porCode: Array<[string, string]> = [
      ['QUESTION_VERSION_REQUIRED', 'A versão desta questão mudou'],
      ['QUESTION_VERSION_MISMATCH', 'A versão desta questão mudou'],
      ['LESSON_NOT_FOUND', 'ainda não tem lição'],
      ['SUBJECT_NOT_FOUND', 'não está mais disponível'],
      ['SKILL_NOT_FOUND', 'não está mais disponível'],
      ['QUESTION_NOT_FOUND', 'não está mais disponível'],
      ['INVALID_ANSWER', 'não foram aceitos'],
      ['INVALID_LIMIT', 'não foram aceitos'],
      ['INVALID_REQUEST', 'não foram aceitos'],
      ['UNKNOWN_DIFFICULTY', 'não foram aceitos'],
    ];

    for (const [code, fragment] of porCode) {
      expect(
        friendlyApiMessage(new ApiError('m', { kind: 'unknown', code }))
      ).toContain(fragment);
    }
  });

  it('traduz a classe do erro quando nao há code conhecido', () => {
    expect(
      friendlyApiMessage(new ApiError('v', { kind: 'validation' }))
    ).toContain('não foram aceitos');
    expect(
      friendlyApiMessage(new ApiError('nf', { kind: 'not-found' }))
    ).toContain('não está mais disponível');
    expect(friendlyApiMessage(new ApiError('s', { kind: 'server' }))).toContain(
      'indisponível no momento'
    );
    expect(friendlyApiMessage({})).toBe(
      'Não foi possível concluir a operação. Tente novamente.'
    );
  });

  it('nomeia a instancia como ApiError e preserva a causa sem vazar', () => {
    const cause = new Error('cause-interna');
    const error = new ApiError('API 500', {
      kind: 'server',
      status: 500,
      cause,
    });

    expect(error.name).toBe('ApiError');
    expect(error.cause).toBe(cause);
    expect(friendlyApiMessage(error)).not.toContain('cause-interna');

    const semCausa = new ApiError('x', { kind: 'server' });
    expect(semCausa.cause).toBeUndefined();
  });

  it('limita as classes de status nas fronteiras de cada classe', () => {
    expect(kindForStatus(399)).toBe('unknown');
    expect(kindForStatus(400)).toBe('validation');
    expect(kindForStatus(401)).toBe('unknown');
    expect(kindForStatus(422)).toBe('validation');
    expect(kindForStatus(429)).toBe('rate-limited');
    expect(kindForStatus(499)).toBe('unknown');
    expect(kindForStatus(500)).toBe('server');
  });
});
