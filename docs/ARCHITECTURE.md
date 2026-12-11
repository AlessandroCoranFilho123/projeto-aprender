# Arquitetura — projeto-aprender

Visão geral de alto nível da plataforma. Código e comentários técnicos em inglês; documentação em português (pt-BR).

---

## 1. Visão geral

O Aprender+ é uma plataforma pública de estudos orientada por métodos de aprendizagem com base em evidências. A v1 entrega a **trilha completa de Matemática, do básico ao avançado** (34 temas, de fundamentos e aritmética a cálculo, álgebra linear e tópicos avançados), com arquitetura preparada para outras matérias futuramente.

**Decisão estrutural importante da v1:** não há login nem cadastro de usuário. O banco de dados armazena **apenas o conteúdo do projeto** (questões, lições, habilidades, roadmap). Não há tabelas de `user_account`, `attempt`, `review_state` ou `skill_mastery` na v1. Isso mantém o banco leve, adequado ao plano gratuito da Neon (1 GB), e evita dados sensíveis.

---

## 2. Diagrama de componentes (Mermaid)

```mermaid
C4Context
  title Contexto do Aprender+ (v1)

  Person(aluno, "Aluno / visitante", "Estuda conteúdos e responde questões sem login")

  System_Boundary(c1, "projeto-aprender") {
    Container(frontend, "Frontend", "Next.js (cliente), TypeScript, Tailwind, KaTeX", "Vercel")
    Container(backend, "Backend", "Java 21, Spring Boot, REST/JSON, JPA, Flyway", "Render")
    ContainerDb(db, "Banco de dados", "PostgreSQL (somente conteúdo do projeto)", "Neon")
  }

  System(contentRepo, "Repositório de conteúdo", "content/ versionado no Git", "GitHub")

  aluno --> frontend: acessa teoria e questões (HTTPS)
  frontend --> backend: requisições REST/JSON
  backend --> db: leitura e escrita de conteúdo (JPA)
  backend --> contentRepo: importação via content-importer (pipeline CI/CD)
```

```mermaid
C4Container
  title Containers da v1

  Person(aluno, "Aluno")

  Container_Boundary(c1, "projeto-aprender") {
    Container(frontend, "Frontend", "Next.js, React, TypeScript, Tailwind, Vitest, Playwright", "Vercel")
    Container(backend, "Backend", "Java 21, Spring Boot 4, Spring Data JPA, Flyway, PostgreSQL embutido/H2 nos testes", "Render")
    ContainerDb(db, "PostgreSQL", "content_node, skill, skill_prerequisite, lesson, question, question_version, question_option, question_skill", "Neon")
  }

  aluno --> frontend
  frontend --> backend: REST/JSON
  backend --> db: SQL/JPA
```

---

## 3. Camadas do backend

1. **Controller (REST)** — expõe endpoints de temas, habilidades, lições, questões e correção de tentativas. Nunca expõe gabarito antes da tentativa.
2. **Service** — regras de negócio: correção de respostas (múltipla escolha, verdadeiro/falso, numérica com equivalência de fração), cálculo de domínio por habilidade (futuro), validação de grafo.
3. **Repository (Spring Data JPA)** — acesso ao PostgreSQL via Flyway.
4. **Content Importer** — ferramenta separada (`tools/content-importer`) que lê `content/`, valida e popula o banco de forma idempotente.

---

## 4. Camadas do frontend

1. **Pages (Next.js App Router, modo cliente)** — rotas de temas, roadmap, lição, questões, revisão.
2. **Components** — renderização de Markdown + LaTeX (KaTeX), formulários de questão, correção, progresso.
3. **Services (API client)** — chamadas REST para o backend.
4. **Estado local** — progresso da sessão atual mantido em memória/localStorage do navegador (sem login, sem dados sensíveis).

---

## 5. Fontes de verdade e fluxo de conteúdo

```
content/ (Git)  -->  content-importer (valida + importa)  -->  PostgreSQL (Neon)
                                                    -->  backend (leitura via JPA)
                                                    -->  frontend (via REST)
```

- Qualquer nova disciplina entra apenas cadastrando conteúdo em `content/`, sem reescrever a aplicação.
- O importador valida: IDs únicos, ausência de ciclos no grafo de habilidades, gabarito coerente, toda questão vinculada a ao menos uma habilidade.

---

## 6. Hospedagem (v1)

| Camada | Provedor | Motivo |
|---|---|---|
| Frontend | Vercel | Next.js nativo, simples, plano gratuito |
| Backend | Render | Java/Spring Boot como serviço |
| Banco | Neon | PostgreSQL gerenciado, free tier 1 GB, suficiente para conteúdo |

---

## 7. Tecnologias

- **Backend:** Java 21, Spring Boot 4, Spring Data JPA, Flyway, PostgreSQL, JUnit 5, Mockito, Testcontainers, Spotless/SpotBugs
- **Frontend:** Next.js (cliente), React, TypeScript, Tailwind CSS, KaTeX, Vitest, Playwright
- **Infra:** Docker Compose (local), GitHub Actions (CI, planejado)