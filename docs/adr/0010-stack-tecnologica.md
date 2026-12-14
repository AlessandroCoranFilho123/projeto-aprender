# ADR-0010 — Stack tecnológica

## Contexto

O documento original definia o stack: Java 21+, Spring Boot, REST/JSON, Spring Data JPA, PostgreSQL, Flyway, Spring Security, JUnit 5 + Mockito, Testcontainers; Frontend TypeScript + React (Next.js como cliente ou Vite), Tailwind, Vitest, Playwright; Autenticação via cookie HttpOnly (futuro); Docker Compose local.

## Decisão

| Camada | Tecnologia | Justificativa |
|---|---|---|
| Backend | Java 21, Spring Boot 4, Spring Data JPA | Maduro, forte tipagem, ecossistema amplo |
| Banco | PostgreSQL (Neon) | Free tier 1 GB, suficiente para conteúdo |
| Migrações | Flyway | Versionamento de schema, nunca alterar migração aplicada |
| Testes backend | JUnit 5, Mockito, Testcontainers (Postgres real) | Testes de integração com banco real |
| Análise estática backend | Spotless, SpotBugs | Formatação e qualidade de código |
| Frontend | Next.js (cliente), React, TypeScript | Deploy na Vercel, sem API routes duplicadas |
| Estilo | Tailwind CSS | Utilitário, rápido de manter |
| Testes frontend | Vitest, Playwright | Unitário e E2E |
| Matemática | KaTeX (Markdown + LaTeX) | Renderização de teoria e enunciados |
| Conteúdo | YAML/Markdown em `content/` | Fonte de verdade versionada no Git |
| Importador | Java (ferramenta separada `tools/content-importer`) | Valida e importa conteúdo para o banco |
| CI | GitHub Actions (planejado) | Build/testes backend + frontend + validação de `content/` |
| Local | Docker Compose | Postgres + backend + frontend |
| Hospedagem | Vercel (frontend) + Render (backend) + Neon (banco) | Escolha do usuário para projeto público |

## Consequências

- Backend e frontend separados, comunicando via REST/JSON.
- Spring Security não faz parte da v1; será adicionado junto com a autenticação por cookie HttpOnly.
- Testes começam na Fase 1, não no fim.

## Nota de implementação (14/12/2026)

Esta ADR registra a decisão original; a implementação evoluiu sem mudar o objetivo do stack:

- **Testes de integração:** Testcontainers foi substituído por **Zonky `embedded-postgres` 2.2.3** no backend e no importador. O motivo foi permitir PostgreSQL real em ambiente sem Docker (Windows local) e no CI, sem depender do daemon. H2 permanece apenas nos testes de contexto `@SpringBootTest`; o schema real é validado no Zonky e na migração Flyway.
- **Análise estática:** **Spotless não foi adotado**; o backend usa apenas **SpotBugs 4.10.5.0** (effort Max, threshold High) no `verify`. A formatação do frontend é garantida por Prettier (`format:check`).
- **Frontend:** a decisão "Next.js como cliente" foi substituída pela **ADR-0020** (Next.js híbrido com Server e Client Components). A ADR-0005 está marcada como substituída; esta nota não a reescreve.
- **CI:** o GitHub Actions deixou de ser "planejado" e é bloqueante, com jobs de backend, importador, frontend, E2E, Docker, Gitleaks e OSV-Scanner.
- **Versões reais:** Spring Boot 4.2.0, springdoc 3.2.1 (OpenAPI 3.1), Jackson 3 (`tools.jackson`), PostgreSQL Driver 42.7.15, JaCoCo 0.8.14 (mínimo 60% de instruções), Next 16.5.1, React 19.3.1, Vitest 5.1.2 e Playwright 1.66.

O restante da decisão (Java 21, PostgreSQL/Neon, Flyway, Tailwind, KaTeX, conteúdo YAML/Markdown, importador separado e hospedagem Vercel/Render/Neon) permanece válido.
