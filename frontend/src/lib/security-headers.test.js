import { describe, expect, it } from 'vitest';
import { buildSecurityHeaders } from './security-headers.mjs';

function header(headers, name) {
  return headers.find((item) => item.key === name)?.value;
}

describe('buildSecurityHeaders', () => {
  it('expoe CSP, HSTS e headers basicos em producao', () => {
    const headers = buildSecurityHeaders({
      apiUrl: 'https://projeto-aprender-api.onrender.com',
      isProduction: true,
    });

    const csp = header(headers, 'Content-Security-Policy');
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain(
      "connect-src 'self' https://projeto-aprender-api.onrender.com"
    );
    expect(csp).toContain('https://fonts.googleapis.com');
    expect(csp).toContain('https://fonts.gstatic.com');
    expect(csp).toContain('upgrade-insecure-requests');
    expect(csp).not.toContain('unsafe-eval');
    expect(header(headers, 'Strict-Transport-Security')).toBe(
      'max-age=31536000; includeSubDomains'
    );
    expect(header(headers, 'X-Content-Type-Options')).toBe('nosniff');
    expect(header(headers, 'X-Frame-Options')).toBe('DENY');
  });

  it('nao envia HSTS em desenvolvimento e libera eval apenas no dev', () => {
    const headers = buildSecurityHeaders({
      apiUrl: 'http://localhost:8080',
      isProduction: false,
    });

    const csp = header(headers, 'Content-Security-Policy');
    expect(csp).toContain("'unsafe-eval'");
    expect(csp).not.toContain('upgrade-insecure-requests');
    expect(header(headers, 'Strict-Transport-Security')).toBeUndefined();
  });

  it('ignora URL de API invalida sem quebrar o header', () => {
    const headers = buildSecurityHeaders({
      apiUrl: 'nao-e-uma-url',
      isProduction: true,
    });

    expect(header(headers, 'Content-Security-Policy')).toContain(
      "connect-src 'self'"
    );
  });
});
