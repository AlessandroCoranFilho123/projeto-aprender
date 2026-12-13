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
├── backend/                  # Java 21, Spring Boot, JPA, Flyway, PostgreSQL embutido (dev)
├── content/                  # Fonte de verdade do conteúdo (versionado no Git)
│   └── mathematics/          # 34 temas, do básico ao avançado
│       └── fundamentos/      # exemplo de pacote: skills.yml, lessons/, questions/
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
│   ├── DEPLOY.md              # Vercel + Render + Neon
│   ├── UI.md                 # telas, rotas, progresso local e CORS
│   └── adr/                  # decisões de arquitetura (ADR 0001 a 0011)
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
# edite .env e defina POSTGRES_PASSWORD com uma senha forte
docker compose up
```

- Banco (Postgres do Compose): `localhost:5432`

### Deploy em produção

- Frontend (Vercel): https://projeto-aprender-phi.vercel.app/
- Backend (Render): https://projeto-aprender-api.onrender.com (health: `/api/v1/health`)
- Banco: Neon (PostgreSQL), acessado apenas pelo Render

O passo a passo de variaveis de ambiente, importacao do conteudo no Neon e
smoke test esta em [`docs/DEPLOY.md`](docs/DEPLOY.md). O backend aceita
`APP_DB_URL`/`APP_DB_USER`/`APP_DB_PASSWORD` e `APP_CORS_ORIGINS` (padrao do
Render), alem de `PORT` injetada pela plataforma.

## Interface

A UI usa o layout do design de referência (`docs/UI.md`): sidebar escura, fundo quadriculado, tipografia `Bricolage Grotesque` + `Instrument Sans`.

Rotas principais: `/` (painel), `/subjects` (trilha: disciplinas), `/disciplinas/[discipline]` (temas da disciplina, do básico ao avançado), `/subjects/[subjectId]` (habilidades por nível), `/praticar` (sessão de prática), `/skills/[skillId]/lesson` (lição), `/skills/[skillId]/questions` (questões), `/historico` e `/revisao`.

Sem login na v1, o progresso fica no `localStorage` do navegador (`projeto-aprender:attempts:v2` e `projeto-aprender:sessions:v1`). O `attempts:v1` é migrado automaticamente na primeira leitura, com a versão marcada como não registrada. O servidor nunca recebe o histórico; ele apenas corrige a resposta enviada.

### Cobertura de prática (FUN-01)

O currículo atual tem **434 habilidades e 434 lições**, mas a prática está completa apenas no tema inicial **Fundamentos**: 28 questões cobrindo 8 das 16 habilidades. A interface não promete prática onde ela não existe — a trilha mostra “Prática em breve” e a contagem de questões por habilidade — e ampliar o banco de questões é trabalho contínuo de conteúdo, fora do escopo das fases de engenharia.

## Segurança e repositório público

- O `.gitignore` bloqueia `.env`, `.env.*`, chaves privadas, dumps e `backend/.pgdata/`. O `.env.example` contém apenas placeholders; preencha as senhas no `.env` local e nunca coloque tokens, senhas reais ou URLs privadas no repositório. `application-local.properties` não tem credenciais.
- O `docker compose` publica as portas apenas em `127.0.0.1`, roda containers sem privilégios de root e limita CPU/memória. Para expor em outra máquina, altere isso conscientemente e defina um `POSTGRES_PASSWORD` forte no `.env`.
- A v1 não tem login e a API é pública por design (ADR-0003). O backend aplica rate limiting por IP (`APP_RATE_LIMIT_*`) e HTTPS fica a cargo do Render/Vercel; o rate limit é por instância, então o proxy deve ser o limite primário.
- O CI roda em todo push/PR: backend (testes + JaCoCo + SpotBugs), importador (testes e validação do conteúdo), frontend (format, lint, tipos, testes com cobertura, build, `npm audit --audit-level=high`), E2E (Playwright: backend embutido + Chromium, fluxo de estudo → prática → histórico), build das imagens Docker, Gitleaks e OSV-Scanner.
- O Actuator expõe somente `/actuator/health`, sem detalhes internos.
- `NEXT_PUBLIC_API_URL` é público porque vai no bundle do navegador; nunca coloque segredo em variável `NEXT_PUBLIC_*`. Em Docker, o servidor Next usa `INTERNAL_API_URL` para falar com o backend pelo nome do serviço.
- O frontend deve permanecer com `npm audit` em 0 vulnerabilidades. OSV-Scanner cobre backend, importador e frontend no CI; o resultado sai no log do job (falha o job se houver CVE conhecida).

---

## Roadmap por fases

1. **Fase 0 — Fundação de decisões:** documentos, ADRs, DER aprovado, formato de conteúdo, regras de correção numérica.
2. **Fase 1 - Esqueleto:** repositório, Docker Compose, backend e frontend "hello world" com testes.
3. **Fase 2 — Conteúdo do tema inicial:** habilidades, grafo de pré-requisitos, lições, questões, importador com validação.
4. **Fase 3 — Fatia vertical:** estudar, responder, corrigir, registrar tentativa, ver domínio por habilidade.
5. **Fase 4 — Revisão:** fila de revisão (SM-2) e recomendações por habilidade fraca.
6. **Fase 5 — Endurecimento:** testes E2E, segurança, performance, documentação de instalação.

---

## Como contribuir

Veja `docs/CONTRIBUTING.md`. Toda nova disciplina no futuro deve ser **cadastrar conteúdo**, não reescrever a aplicação.

### Ferramentas para agentes

O repositório mantém instruções em `AGENTS.md` e uma seleção de 17 skills do ECC em `.opencode/skills/`, além dos comandos locais `/verify`, `/security`, `/review` e `/tdd`. A origem, a licença e a ativação opcional do hook de pré-commit estão documentadas em `.opencode/README.md`.

---

## Licença

Código sob [MIT](LICENSE). Conteúdo sob [MIT](LICENSE-CONTENT).

---

> **Nota:** este projeto é público e de uso pessoal/educacional. Não há login na v1, portanto não são coletados dados sensíveis de usuários.