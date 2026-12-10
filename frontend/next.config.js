/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Modo cliente: sem API routes próprias (ADR-0005)
  // Todas as chamadas vão para o backend via NEXT_PUBLIC_API_URL
  async rewrites() {
    return [];
  },
};

export default nextConfig;
