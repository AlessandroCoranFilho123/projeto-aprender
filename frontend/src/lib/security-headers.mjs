/**
 * Cabecalhos de defesa em profundidade (SEC-02), compartilhados entre o
 * next.config.mjs e os testes. O CSP usa 'unsafe-inline' apenas porque o
 * Next.js injeta o bootstrap inline no HTML; 'unsafe-eval' fica restrito ao
 * desenvolvimento e o connect-src e limitado a propria origem e a API.
 * As fontes usam next/font (self-hosted no build). A permissao para
 * fonts.googleapis.com permanece por compatibilidade e pode ser removida
 * quando a CSP for revisada; o teste acompanha essa decisao.
 */
export function apiOrigin(apiUrl) {
  if (!apiUrl) {
    return null;
  }
  try {
    return new URL(apiUrl).origin;
  } catch {
    return null;
  }
}

export function buildContentSecurityPolicy({ apiUrl, isProduction }) {
  const connectSources = ["'self'", apiOrigin(apiUrl)]
    .filter(Boolean)
    .join(' ');
  const scriptSources = isProduction
    ? "'self' 'unsafe-inline'"
    : "'self' 'unsafe-inline' 'unsafe-eval'";
  const directives = [
    "default-src 'self'",
    `script-src ${scriptSources}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: blob:",
    "font-src 'self' data: https://fonts.gstatic.com",
    `connect-src ${connectSources}`,
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ];
  if (isProduction) {
    directives.push('upgrade-insecure-requests');
  }
  return directives.join('; ');
}

export function buildSecurityHeaders({ apiUrl, isProduction }) {
  const headers = [
    {
      key: 'Content-Security-Policy',
      value: buildContentSecurityPolicy({ apiUrl, isProduction }),
    },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    {
      key: 'Permissions-Policy',
      value: 'camera=(), microphone=(), geolocation=()',
    },
  ];
  if (isProduction) {
    headers.push({
      key: 'Strict-Transport-Security',
      value: 'max-age=31536000; includeSubDomains',
    });
  }
  return headers;
}
