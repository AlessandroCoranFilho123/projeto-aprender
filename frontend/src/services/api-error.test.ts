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
      'Nao foi possivel corrigir a resposta. Tente novamente.'
    );
  });
});
