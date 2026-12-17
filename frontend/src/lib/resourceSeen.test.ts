import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  RESOURCE_SEEN_EVENT,
  isResourceSeen,
  readSeenResourceUrls,
  setResourceSeen,
} from './resourceSeen';

describe('resourceSeen', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('marca e desmarca uma URL sem duplicar entradas', () => {
    setResourceSeen('https://exemplo.com/aula', true);
    setResourceSeen('https://exemplo.com/aula', true);

    expect([...readSeenResourceUrls()]).toEqual(['https://exemplo.com/aula']);
    expect(isResourceSeen('https://exemplo.com/aula')).toBe(true);

    setResourceSeen('https://exemplo.com/aula', false);

    expect(isResourceSeen('https://exemplo.com/aula')).toBe(false);
    expect([...readSeenResourceUrls()]).toEqual([]);
  });

  it('notifica a interface quando o estado muda', () => {
    const listener = vi.fn();
    window.addEventListener(RESOURCE_SEEN_EVENT, listener);

    setResourceSeen('https://exemplo.com/leitura', true);

    expect(listener).toHaveBeenCalledTimes(1);
    window.removeEventListener(RESOURCE_SEEN_EVENT, listener);
  });

  it('descarta conteúdo inválido no localStorage', () => {
    window.localStorage.setItem(
      'projeto-aprender:resources:v1',
      JSON.stringify(['https://exemplo.com/ok', 42, null, ''])
    );

    expect([...readSeenResourceUrls()]).toEqual(['https://exemplo.com/ok']);
  });

  it('tolera JSON corrompido', () => {
    window.localStorage.setItem('projeto-aprender:resources:v1', 'não é json');

    expect([...readSeenResourceUrls()]).toEqual([]);
  });

  it('descarta quando o conteudo salvo nao é uma lista', () => {
    window.localStorage.setItem(
      'projeto-aprender:resources:v1',
      JSON.stringify({ url: 'https://exemplo.com' })
    );

    expect([...readSeenResourceUrls()]).toEqual([]);
    expect(isResourceSeen('https://exemplo.com')).toBe(false);
  });

  it('ignora uma URL vazia ao marcar ou desmarcar', () => {
    setResourceSeen('', true);
    expect([...readSeenResourceUrls()]).toEqual([]);

    setResourceSeen('https://exemplo.com/ok', true);
    setResourceSeen('', false);
    expect([...readSeenResourceUrls()]).toEqual(['https://exemplo.com/ok']);
  });

  it('usa um nome de evento estavel para avisar a interface', () => {
    expect(RESOURCE_SEEN_EVENT).toBe('projeto-aprender:resource-seen');
  });
});
