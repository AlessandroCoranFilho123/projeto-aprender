# ADR-0010 — Stack tecnológica

## Contexto

O documento original definia o stack: Java 21+, Spring Boot, REST/JSON, Spring Data JPA, PostgreSQL, Flyway, Spring Security, JUnit 5 + Mockito, Testcontainers; Frontend TypeScript + React (Next.js como cliente ou Vite), Tailwind, Vitest, Playwright; Autenticação via cookie HttpOnly (futuro); Docker Compose local.

## Decisão

| Camada | Tecnologia | Justificativa |
|---|---|---|
| Backend | Java 21, Spring Boot 3, Spring Data JPA | Maduro, forte tipagem, ecossistema amplo |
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
| CI | GitHub Actions | Build/testes backend + frontend + validação de `content/` |
| Local | Docker Compose | Postgres + backend + frontend |
| Hospedagem | Vercel (frontend) + Render (backend) + Neon (banco) | Escolha do usuário para projeto público |

## Consequências

- Backend e frontend separados, comunicando via REST/JSON.
- Spring Security incluído como dependência, mas sem login ativo na v1 (ativado futuramente com cookie HttpOnly).
- Testes começam na Fase 1, não no fim.
