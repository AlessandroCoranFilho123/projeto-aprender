# ADR-0005 — Frontend: Next.js usado como cliente (sem API routes)

> **Status:** substituída pela [ADR-0020](0020-frontend-hibrido-server-client.md) em 12/12/2026. A decisão de não usar API routes e de manter o Spring Boot como única API permanece; o modelo “apenas cliente, sem SSR” não descreve mais a arquitetura vigente.

## Contexto

O documento original oferecia Next.js como cliente (sem API routes próprias) ou Vite + React, com critério de SEO/SSR nas páginas de teoria. O projeto será hospedado na Vercel, que é otimizada para Next.js. Como o conteúdo é para alunos (principalmente autenticados futuramente), o valor de SEO é baixo.

## Decisão

- Frontend: **Next.js usado apenas como cliente** (sem API Routes, sem SSR próprio para conteúdo).
- TypeScript + Tailwind CSS.
- Implantação na Vercel.
- Comunicação com o backend via REST/JSON (`NEXT_PUBLIC_API_URL`).
- Testes: Vitest (unitário) e Playwright (E2E).
- Matemática renderizada com KaTeX.

## Consequências

- Não há duas camadas de backend (Next.js API Routes vs Spring Boot); o backend único é o Spring Boot.
- Deploy simples na Vercel.
- Sem SEO/SSR nas páginas de teoria (aceitável para uma plataforma de estudo com login futuro).
