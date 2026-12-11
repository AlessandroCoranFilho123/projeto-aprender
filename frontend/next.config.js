/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // O badge Next.js/React DevTools existe apenas em desenvolvimento. Desative-o
  // tambem localmente para manter a interface limpa; erros continuam visiveis.
  devIndicators: false,
  // Evita que o Turbopack use um lockfile fora deste repositorio como raiz.
  turbopack: {
    root: __dirname,
  },
  // Modo cliente: sem API routes próprias (ADR-0005)
  // Todas as chamadas vão para o backend via NEXT_PUBLIC_API_URL
  async rewrites() {
    return [];
  },
  // Cabecalhos de defesa em profundidade. O CSP fica de fora enquanto o
  // Next.js ainda injeta scripts inline no HTML inicial.
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
