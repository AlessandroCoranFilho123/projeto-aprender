# Arquitetura — projeto-aprender

Visão de alto nível da plataforma. Código e comentários técnicos em inglês; documentação em português (pt-BR). Contrato da API em [`API.md`](API.md); banco em [`DATABASE.md`](DATABASE.md); conteúdo em [`CONTENT.md`](CONTENT.md).

---

## 1. Visão geral

O Projeto Aprender é uma plataforma pública de estudos orientada por métodos de aprendizagem com base em evidências. O catálogo entrega **quatro trilhas completas — Matemática, Física, Química e Língua Portuguesa — do básico ao avançado** (34 temas por disciplina, 136 no total), com arquitetura preparada para novas disciplinas.

**Decisões estruturais da v1:**

- **Sem login/cadastro.** O banco armazena apenas conteúdo; o progresso fica no `localStorage` do navegador (ADR-0003).
- **Conteúdo versionado em Git.** `content/` é a fonte de verdade; o banco é derivado pelo importador (ADR-0015).
- **Correção no servidor.** O gabarito nunca chega ao cliente antes da tentativa (ADR-0012/0018).
- **Next.js híbrido.** Server Components carregam o catálogo; Client Components cuidam de prática, progresso e interação (ADR-0020).
- **Contrato primeiro.** OpenAPI 3.1 versionado, tipos TypeScript gerados e gate de drift no CI (ADR-0017).

---

## 2. Contexto e containers

```mermaid
C4Context
  title Contexto do Projeto Aprender (v1)

  Person(aluno, "Aluno / visitante", "Estuda conteúdos e responde questões sem login")

  System_Boundary(c1, "projeto-aprender") {
    Container(frontend, "Frontend", "Next.js híbrido, React, TypeScript, Tailwind, KaTeX", "Vercel")
    Container(backend, "Backend", "Java 21, Spring Boot, REST/JSON, JPA, Flyway", "Render (Docker)")
    ContainerDb(db, "Banco de dados", "PostgreSQL (somente conteúdo)", "Neon")
  }

  System(contentRepo, "Repositório de conteúdo", "content/ versionado no Git", "GitHub")

  aluno --> frontend: HTTPS
  frontend --> backend: REST/JSON (servidor e navegador)
  backend --> db: SQL/JPA (leitura)
  contentRepo --> backend: importador (release)
```

```mermaid
C4Container
  title Containers da v1

  Person(aluno, "Aluno")

  Container_Boundary(c1, "projeto-aprender") {
    Container(frontend, "Frontend", "Next.js 16, React 19, TypeScript, Tailwind, Vitest, Playwright", "Vercel")
    Container(backend, "Backend", "Spring Boot 4, JPA, Flyway, PostgreSQL", "Render")
    Container(importer, "Importador", "Java CLI, parser/validador/reconciliador", "CI/release")
    ContainerDb(db, "PostgreSQL", "content_node, skill, lesson, question, question_version, question_option, question_skill, skill_prerequisite, catalog_publication", "Neon")
  }

  aluno --> frontend
  frontend --> backend: REST/JSON
  backend --> db: SQL/JPA
  importer --> db: migra + reconcilia
```

---

## 3. Backend

### 3.1 Camadas

| Camada | Pacote | Responsabilidade |
|---|---|---|
| Controllers | `controller` | Rotas `/api/v1`, parâmetros e status HTTP |
| DTOs | `dto` | Contratos de entrada/saída; anotações do springdoc |
| Services | `service` | Correção, agregação do roadmap, lições, skills e subjects |
| Repositories | `repository` | Spring Data JPA; consultas em lote para evitar N+1 |
| Domain | `domain` | Entidades JPA alinhadas ao schema Flyway |
| Web/infra | `web`, `config` | Erros tipados, cache/ETag, rate limit, logging, CORS, OpenAPI |

### 3.2 Fluxo de uma leitura de catálogo

1. O Next Server Component chama `GET /api/v1/roadmap` (ou `/subjects`, `/skills/...`) com `next: { revalidate: 300, tags: ['catalog'] }`.
2. O backend consulta o PostgreSQL em lote: subjects, skills, pré-requisitos e contagens em **7 statements** (orçamento: no máximo 8).
3. O `ContentCache` calcula um ETag forte a partir do `content_checksum` da última publicação e do caminho; responde `Cache-Control: public, max-age=0, must-revalidate`.
4. Se o cliente enviar `If-None-Match` correspondente, o backend responde `304`.
5. O frontend mantém o catálogo no Data Cache por 5 minutos. A tag `catalog` está registrada, mas a invalidação sob demanda (`revalidateTag`) ainda não está ligada a nenhum fluxo: a atualização ocorre pelo TTL.

### 3.3 Fluxo de prática e correção

1. `GET /api/v1/skills/{skillId}/practice-session?difficulty=&limit=` amostra questões **sem gabarito** e devolve `questionVersionId` de cada uma.
2. O aluno responde; o frontend envia `answer` + `questionVersionId` para `POST .../attempt`.
3. O `QuestionService` confere se a versão pertence à questão, corrige conforme o tipo (alternativa, booleano ou numérico) e devolve `correct`, `explanation`, `correctAnswer` e a versão corrigida.
4. O frontend registra a tentativa no `localStorage` (`projeto-aprender:attempts:v2`) e atualiza o progresso local.

### 3.4 Tratamento de erros

`ApiExceptionHandler` converte exceções em `application/problem+json` (RFC 9457) com `code` estável, `instance` e, em 5xx, `traceId`. `server.error.include-*` está desligado; nenhuma mensagem de framework, SQL ou stack trace vaza. Ver [`API.md`](API.md#4-erros).

---

## 4. Frontend

### 4.1 Modelo híbrido (ADR-0020)

| Tipo | Onde | Exemplos |
|---|---|---|
| Server Components | `app/**/page.tsx` | Painel, trilha, disciplina, detalhe do tema, lição |
| Client Components | `components/**` | Prática, correção, histórico, progresso, filtros |
| Serviços | `services/api.ts` | Cliente REST tipado por `api.generated.ts` |
| Estado local | `lib/progress.ts` | Tentativas/sessões, migração v1 → v2, agregações |

O servidor Next usa `INTERNAL_API_URL` (Docker) ou `NEXT_PUBLIC_API_URL`; o navegador usa sempre `NEXT_PUBLIC_API_URL`. Não há API routes, banco no frontend nem segredo em variável `NEXT_PUBLIC_*`.

### 4.2 Renderização de conteúdo

- Markdown próprio (títulos, listas, citação, código, negrito, inline code) e LaTeX com KaTeX.
- KaTeX importado apenas nas rotas que renderizam conteúdo rico; fora do layout raiz.
- `trust: false`, `throwOnError: false`; sem HTML bruto.
- Fontes self-hosted via `next/font`, sem dependência de Google Fonts em runtime.

### 4.3 Cabeçalhos e segurança

CSP, HSTS (produção), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy` são gerados em `lib/security-headers.mjs` e aplicados por `next.config.mjs`. Detalhes em [`SECURITY.md`](SECURITY.md).

---

## 5. Importador e fluxo de conteúdo

```mermaid
flowchart LR
  A[content/ no Git] --> B[CatalogParser]
  B --> C[Validator global]
  C -->|inválido| D[erro + catalog_publication failed]
  C -->|válido| E[SnapshotReconciler]
  E --> F[(PostgreSQL)]
  E --> G[catalog_publication]
  F --> H[Backend /api/v1]
  H --> I[Next.js]
```

O importador é uma CLI Java separada (`tools/content-importer`):

1. **Parser:** descobre subjects, lê `skills.yml`, lições e `questoes.yml`; agrega erros de arquivo.
2. **Validator:** valida o catálogo inteiro em memória (IDs, referências, DAG, lições, gabaritos, limites).
3. **Reconciler:** em uma transação com advisory lock, faz upsert e remove o que não existe mais; cria nova versão de questão quando o hash canônico muda.
4. **Publication:** grava checksum, commit Git, contagens e timestamps em `catalog_publication`.
5. **Release:** a ordem é sempre **migrate → import → smoke test** (ADR-0016); schema pronto sem catálogo é uma falha operacional.

Detalhes de formato e validação em [`CONTENT.md`](CONTENT.md).

---

## 6. Banco de dados

- PostgreSQL gerenciado (Neon em produção; Zonky embutido no perfil `local`; Postgres do Compose).
- Flyway aplica V1 e V2; `ddl-auto=validate`; `baseline-on-migrate=false`.
- O schema impõe versão corrente única, uma lição por skill, skill primária em `question_skill`, domínios de tipo/dificuldade e ordem não negativa.
- `catalog_publication` registra a release de conteúdo.
- Índices estruturais para leitura por disciplina, skill, questão e publicação.

Ver [`DATABASE.md`](DATABASE.md).

---

## 7. Stack real

### Backend

- Java 21, Spring Boot 4.2.0, Spring Data JPA, Flyway, PostgreSQL 42.7.15.
- springdoc 3.2.1 (OpenAPI 3.1), Jackson 3 (`tools.jackson`).
- Testes: JUnit Jupiter, AssertJ, Mockito, MockMvc, H2 apenas em testes de contexto, Zonky `embedded-postgres` 2.2.3 nos testes de integração.
- Qualidade: SpotBugs 4.10.5.0 (effort Max, threshold High) e JaCoCo 0.8.14 (mínimo 60% de instruções).
- **Não usa** Testcontainers nem Spotless nesta versão.

### Importador

- Java 21, Jackson 3.1.8, SnakeYAML 2.7, PostgreSQL 42.7.15.
- Testes: JUnit 6.1.3, Zonky `embedded-postgres` 2.2.3.
- Build: `exec-maven-plugin` (execução local/CI) e shade (jar executável).

### Frontend

- Next.js 16.5.1 (App Router, Turbopack), React 19.3.1, TypeScript 5, Tailwind 3.4.1.
- KaTeX 0.19.1; Vitest 5.1.2 + Testing Library + jsdom; jest-axe 11; Playwright 1.66.
- ESLint 9 (flat config), Prettier 3; openapi-typescript 7.13.
- Cobertura mínima: 65% statements, 55% branches, 75% functions, 65% lines.

### Infra

- Docker multi-stage, imagens não-root; Compose com `read_only`, `cap_drop`, limites e healthchecks.
- GitHub Actions: `backend`, `importer`, `frontend`, `e2e`, `docker` e `secrets`; OSV-Scanner separado; deploy do Render após CI verde em `master`.
- Vercel (frontend), Render (backend Docker), Neon (PostgreSQL).

---

## 8. Limites e decisões conscientes

| Limite | Consequência | Referência |
|---|---|---|
| Sem autenticação | API pública, sem dados pessoais, progresso local | ADR-0003 |
| Rate limit em memória | Uma instância; proxy deve limitar em escala | [`SECURITY.md`](SECURITY.md) |
| Sem paginação | Catálogo limitado na importação; `/roadmap` agregado | ADR-0019 |
| Prática incompleta | Não se aplica: todas as 1.767 skills têm 10 questões | [`CONTENT.md`](CONTENT.md) |
| Conteúdo gerado | Questões derivadas de specs determinísticos; revisão editorial humana recomendada antes de curadoria fina | `tools/content-generator/`, [`CONTENT.md`](CONTENT.md) |
| Revisão espaçada ausente | Depende de login e decisão de dados | ADR-0003/0004 |
| Importação manual no Neon | Deploy exige passo operacional e smoke test | ADR-0016, [`DEPLOY.md`](DEPLOY.md) |

---

## 9. Documentos relacionados

- [`README.md`](README.md) — índice da documentação
- [`API.md`](API.md) — endpoints, erros, cache e rate limit
- [`DATABASE.md`](DATABASE.md) — DER e invariantes
- [`CONTENT.md`](CONTENT.md) — formato e importação
- [`TESTING.md`](TESTING.md) — testes e cobertura
- [`SECURITY.md`](SECURITY.md) — ameaças e controles
- [`DEVELOPMENT.md`](DEVELOPMENT.md) — ambiente local
- [`DEPLOY.md`](DEPLOY.md) — operação e runbook
- [`adr/README.md`](adr/README.md) — decisões arquiteturais
