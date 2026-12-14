import { buildSecurityHeaders } from './src/lib/security-headers.mjs';

// Falha rápido no deploy da Vercel se a URL pública da API ficar de fora:
// sem ela o build embutiria localhost:8080 no bundle e o site quebraria em
// produção sem nenhum aviso no build log.
if (process.env.VERCEL && !process.env.NEXT_PUBLIC_API_URL) {
  throw new Error(
    'NEXT_PUBLIC_API_URL não está definida. Configure a URL pública da API ' +
      '(ex.: https://projeto-aprender-api.onrender.com) antes do deploy.'
  );
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Gera .next/standalone para a imagem Docker multi-stage copiar apenas o
  // necessario para rodar o servidor (sem devDependencies nem codigo-fonte).
  output: 'standalone',
  outputFileTracingRoot: import.meta.dirname,
  // O badge Next.js/React DevTools existe apenas em desenvolvimento. Desative-o
  // tambem localmente para manter a interface limpa; erros continuam visiveis.
  devIndicators: false,
  // Evita que o Turbopack use um lockfile fora deste repositorio como raiz.
  turbopack: {
    root: import.meta.dirname,
  },
  // Next.js híbrido: Server Components para conteúdo, Client Components para
  // prática; sem API routes próprias (ADR-0020). Todas as chamadas vão para o
  // backend via NEXT_PUBLIC_API_URL (navegador) ou INTERNAL_API_URL (servidor).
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
