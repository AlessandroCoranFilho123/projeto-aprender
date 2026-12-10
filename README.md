# projeto-aprender

Plataforma pública de estudos orientada por **métodos de aprendizagem com base em evidências**, começando por **Matemática do básico ao avançado** (adição, subtração, multiplicação, divisão e todo o percurso natural da matemática, sem pular etapas), com expansão planejada para outras matérias (Português, História, Física, etc.).

**Repositório:** https://github.com/AlessandroCoranFilho123/projeto-aprender.git  
**Licença:** MIT (código e conteúdo)

---

## O que é o projeto-aprender

Transformar o estudo em um processo organizado: o aluno segue um **roadmap por temas** como grafo de pré-requisitos, estuda a teoria, vê exemplos resolvidos, pratica com exercícios de um banco de questões, demonstra domínio e recebe revisões do que errou ou está esquecendo.

Diferencial: não é um clone de vídeo-aula. O conteúdo é **fonte de verdade versionada em Git** (`content/`), o banco de dados armazena apenas esse conteúdo, e as correções são sempre feitas no servidor.

---

## Decisões da v1 (resumidas)

| Decisão | Escolha | Motivo |
|---|---|---|
| Login / cadastro | **Não há** na v1 | Não lidar com dados sensíveis, evitar expor informações e não pesar o banco com contas de usuário |
| Banco de dados | PostgreSQL (Neon, free tier) | Só armazena arquivos/conteúdo do projeto (questões, lições, habilidades) |
| Hospedagem frontend | Vercel | Otimizado para Next.js |
| Hospedagem backend | Render | Java/Spring Boot rodando como serviço |
| Banco | Neon | 1 GB grátis; suficiente para conteúdo de centenas de simulados |
| Autenticação futura | Cookie HttpOnly | Evita localStorage e reduz risco de XSS |
| Frontend | Next.js como cliente (sem API routes) + TypeScript + Tailwind | Implantação simples na Vercel, separação clara do backend |
| Backend | Java 21 + Spring Boot + Spring Data JPA + Flyway + PostgreSQL | Maduro, forte tipagem, boas ferramentas de teste |
| Matemática no texto | Markdown + LaTeX renderizado com KaTeX | Padroniza enunciados, teoria e explicações |
| Questões | Fonte de verdade em YAML/MD dentro de `content/` | Nunca no código do frontend; versionável e revisável |
| Correção de respostas | Sempre no servidor | O gabarito nunca é enviado ao frontend antes da tentativa |
| Resposta numérica | Aceita fração não simplificada (ex.: `2/4` = `1/2`) e vírgula decimal brasileira | Define regras explícitas de equivalência |

---

## Estrutura do repositório (monorepo)

```
projeto-aprender/
├── frontend/                 # Next.js (cliente), TypeScript, Tailwind, Vitest, Playwright
├── backend/                  # Java 21, Spring Boot, JPA, Flyway, Testcontainers
├── content/                  # Fonte de verdade do conteúdo (versionado no Git)
│   └── mathematics/
│       └── fundamentos/
│           ├── skills.yml
│           ├── lessons/*.md
│           └── questions/*.yml
├── database/
│   └── seeds/                # dados de dev vêm do content-importer
├── tools/
│   └── content-importer/     # valida e importa content/ para o banco
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── PEDAGOGY.md
│   ├── ROADMAP.md
│   ├── CONTRIBUTING.md
│   └── adr/                  # decisões de arquitetura (ADR 0001 a 0011)
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── workflows/            # CI: backend, frontend, validação de content/
├── start-dev.bat             # sobe backend (Postgres embutido) + frontend e abre o navegador
├── stop-dev.bat              # encerra backend, frontend e o Postgres embutido
├── docker-compose.yml        # alternativa com Docker (Postgres + backend + frontend)
├── README.md
├── LICENSE                   # MIT - código
├── LICENSE-CONTENT           # MIT - conteúdo
├── .env.example
└── .gitignore
```

**Fonte de verdade do conteúdo = arquivos em `content/` versionados no Git.** O banco é derivado, populado por um importador idempotente que valida: IDs únicos, ausência de ciclos no grafo de habilidades, gabarito coerente com o tipo, toda questão ligada a pelo menos uma habilidade. O frontend nunca depende da estrutura dos arquivos de conteúdo.

---

## Começando

### Windows — sem instalar banco (recomendado)

Pré-requisitos: JDK 21, Node.js (npm) e Maven instalado (no PATH ou via Chocolatey).

```bat
start-dev.bat
```

O script:

1. sobe o backend com o perfil `local` (PostgreSQL **embutido**, sem instalação, na porta `5434`, dados em `backend/.pgdata/dev`);
2. sobe o frontend Next.js;
3. importa o conteúdo de `content/` para o banco de forma idempotente;
4. abre o navegador em `http://localhost:3000`.

Para encerrar tudo, rode `stop-dev.bat`.

- Backend: `http://localhost:8080`
- Frontend: `http://localhost:3000`
- Banco (Postgres embutido): `localhost:5434`

### Alternativa com Docker Compose

```bash
cp .env.example .env
docker compose up
```

- Banco (Postgres do Compose): `localhost:5432`

---

## Roadmap por fases

1. **Fase 0 — Fundação de decisões:** documentos, ADRs, DER aprovado, formato de conteúdo, regras de correção numérica.
2. **Fase 1 — Esqueleto:** repositório, Docker Compose, backend e frontend "hello world" com CI e testes.
3. **Fase 2 — Conteúdo do tema inicial:** habilidades, grafo de pré-requisitos, lições, questões, importador com validação.
4. **Fase 3 — Fatia vertical:** estudar, responder, corrigir, registrar tentativa, ver domínio por habilidade.
5. **Fase 4 — Revisão:** fila de revisão (SM-2) e recomendações por habilidade fraca.
6. **Fase 5 — Endurecimento:** testes E2E, segurança, performance, documentação de instalação.

---

## Como contribuir

Veja `docs/CONTRIBUTING.md`. Toda nova disciplina no futuro deve ser **cadastrar conteúdo**, não reescrever a aplicação.

---

## Licença

Código sob [MIT](LICENSE). Conteúdo sob [MIT](LICENSE-CONTENT).

---

> **Nota:** este projeto é público e de uso pessoal/educacional. Não há login na v1, portanto não são coletados dados sensíveis de usuários.