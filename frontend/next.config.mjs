import { buildSecurityHeaders } from './src/lib/security-headers.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // O badge Next.js/React DevTools existe apenas em desenvolvimento. Desative-o
  // tambem localmente para manter a interface limpa; erros continuam visiveis.
  devIndicators: false,
  // Evita que o Turbopack use um lockfile fora deste repositorio como raiz.
  turbopack: {
    root: import.meta.dirname,
  },
  // Modo cliente: sem API routes próprias (ADR-0005)
  // Todas as chamadas vão para o backend via NEXT_PUBLIC_API_URL
  async rewrites() {
    return [];
  },
  // Cabecalhos de defesa em profundidade (SEC-02). O CSP e gerado em
  // src/lib/security-headers.mjs; HSTS so em producao (HTTPS garantido).
  // Sem NEXT_PUBLIC_API_URL, o CSP usa o mesmo default de src/services/api.ts
  // (http://localhost:8080); definida, nao pode faltar do connect-src.
  async headers() {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080';
    return [
      {
        source: '/(.*)',
        headers: buildSecurityHeaders({
          apiUrl,
          isProduction: process.env.NODE_ENV === 'production',
        }),
      },
    ];
  },
};

export default nextConfig;
