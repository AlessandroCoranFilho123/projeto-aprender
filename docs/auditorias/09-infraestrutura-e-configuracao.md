# Auditoria 09 — Infraestrutura e Configuração

## 1. Identificação e resultado executivo

| Campo | Valor |
|---|---|
| Data | 11/12/2026 |
| Baseline | branch `master`, commit `49eec5a` |
| Técnica | Revisão de Dockerfiles, Compose, scripts, variáveis, `.gitignore`, `.dockerignore`, perfis Spring e ausência de CI |
| Resultado | **Boa base local segura, mas falta automação, ciclo de build reproduzível no backend, jobs de importação e controles de execução** |
| Achados | 3 altos, 4 médios, 2 baixos |
| Execução dinâmica | Docker indisponível nesta auditoria; não houve `docker compose up` |

A base local é simples e bem pensada: portas em loopback, containers sem root, senha obrigatória no Compose, `.env` ignorado e healthchecks no Postgres/backend. O maior risco não é exposição imediata, mas operação: o backend Docker copia um JAR já compilado, não há CI, não há job de importação no Compose, não há restart/resource limits, e o frontend não tem healthcheck. Isso torna o ambiente mais frágil do que parece ao olhar o Compose.

### Sumário priorizado

| ID | Severidade | Achado |
|---|---|---|
| INF-01 | **Alta** | Sem CI/CD para build, testes, scan, validação de conteúdo e deploy |
| INF-02 | **Alta** | Build Docker do backend não é autossuficiente: copia JAR pré-compilado |
| INF-03 | **Alta** | Compose não define job/serviço para importar conteúdo |
| INF-04 | **Média** | Sem resource limits, restart, read-only, cap_drop ou política de graceful shutdown |
| INF-05 | **Média** | Imagens usam tags flutuantes, não digests |
| INF-06 | **Média** | Frontend sem healthcheck e backend sem probes/timeout explícitos no Compose |
| INF-07 | **Média** | `stop-dev.bat` força encerramento por porta, sem identificar processo |
| INF-08 | **Baixa** | Sem inventário de variáveis ou validação de schema `.env` |
| INF-09 | **Baixa** | Sem arquivos de infraestrutura para produção (nginx, CDN, IaC) |

## 2. Configuração local existente

### 2.1 Docker Compose

`docker-compose.yml` define três serviços: Postgres, backend e frontend. Portas estão expostas apenas em loopback: `127.0.0.1:5432`, `127.0.0.1:8080`, `127.0.0.1:3000`. Todos usam `security_opt: no-new-privileges:true`. Postgres tem healthcheck com `pg_isready`, backend com `/actuator/health`, frontend depende do backend saudável. A senha do Postgres é obrigatória, com `${POSTGRES_PASSWORD:?...}`.

### 2.2 Dockerfiles

**Backend:**
- `eclipse-temurin:21-jre-alpine`
- instala `curl`, cria `app/app`, copia JAR, usa `USER app`
- copia `target/backend-0.0.1-SNAPSHOT.jar`
- não faz build dentro do container
- sem digest de imagem

**Frontend:**
- `node:24-alpine`
- copia `package.json` + `package-lock.json`, executa `npm ci` e `npm run build`
- cria `app/app`, chown, `USER app`
- usa `npm start`
- sem digest de imagem

### 2.3 Scripts locais

`start-dev.bat` inicia backend com perfil local, frontend e importa conteúdo. Usa PostgreSQL embutido na porta 5434. Falha de importação não bloqueia abertura do app. `stop-dev.bat` encerra processos que ocupam portas 3000, 8080 e 5434, com `taskkill /F /T /PID`.

### 2.4 Variáveis

`.env.example` cobre banco, CORS, frontend e placeholders para login futuro. Não há segredo real. `.gitignore` bloqueia `.env`, `.env.*`, chaves privadas, dumps, `.pgdata`, coverage. `.dockerignore` do frontend exclui `node_modules`, `.next`, `.git`, segredos, logs e cobertura.

## 3. Pontos fortes

1. **Loopback por padrão.** Nenhum serviço fica exposto à rede local por padrão.
2. **Senha obrigatória no Compose.** O arquivo recusa iniciar sem `POSTGRES_PASSWORD`.
3. **Containers não-root.** Backend e frontend criam usuário `app` e usam `USER app`.
4. **`no-new-privileges:true`.** Presente nos três serviços.
5. **Healthcheck mínimo e seguro.** Postgres usa `pg_isready`; backend usa `/actuator/health` sem detalhes.
6. **Segredos não versionados.** `.env` é ignorado e `.env.example` usa placeholders.
7. **`.dockerignore` eficaz.** Evita levar segredos, logs e artefatos para contexto de build.
8. **Frontend com lockfile.** `npm ci` e `package-lock.json` tornam build JS mais reprodutível.
9. **Perfil local bem isolado.** PostgreSQL embutido não interfere com Docker nem exige instalação global.

## 4. Achados detalhados

### INF-01 — Sem CI/CD

**Severidade: alta. Tipo: automação e reproducibilidade.**

#### Evidências

- Nenhum `.github/workflows` no repositório.
- `docs/CONTRIBUTING.md:43-49` diz que CI ainda não está configurado.
- A auditoria 6 já mostrou cobertura 41,2% de linhas no backend e zero testes no importador.

#### Impacto

Sem CI, build, testes, lint, cobertura, secret scan, validação de conteúdo e dependências ficam dependentes do ambiente do contribuidor. Isso permite regressões silenciosas e diferença de comportamento entre máquinas.

#### Recomendação

1. Criar workflow GitHub Actions separando jobs: backend, frontend, content-importer, conteúdo, segurança.
2. Rodar `mvn test`, `mvn spotless:check`, `mvn spotbugs:check`, `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm audit`.
3. Adicionar validação de conteúdo via importador `--validate` ou dry-run.
4. Publicar relatório de testes e cobertura.
5. Definir pipeline de PR obrigatório e de main.

#### Critério de aceite

CI bloqueia merge quando qualquer gate essencial falha, com relatórios visíveis.

---

### INF-02 — Backend Docker não é autossuficiente

**Severidade: alta. Tipo: build e portabilidade.**

#### Evidências

`backend/Dockerfile:10` copia `target/backend-0.0.1-SNAPSHOT.jar`. Não existe stage de build. O artefato precisa ser gerado antes de `docker compose build`.

#### Impacto

`docker compose build` falha em clone limpo se o jar não existir. Build fica dependente da máquina host, versão do Maven e comandos locais. Isso compromete reproducibilidade.

#### Recomendação

1. Migrar para multi-stage build:
   - stage 1: `maven:3.9-eclipse-temurin-21-alpine` com `mvn -DskipTests package`
   - stage 2: runtime `eclipse-temurin:21-jre-alpine`
2. Copiar `pom.xml` e `src` no build context.
3. Considerar layer cache Maven.
4. Rodar testes fora do container ou via profile, sem skip em produção.

#### Critério de aceite

`docker compose build backend` funciona em clone limpo, sem jar pré-existente.

---

### INF-03 — Compose não importa conteúdo

**Severidade: alta. Tipo: operação de ambiente.**

#### Evidências

- `docker-compose.yml:1-67` não tem serviço importador.
- `start-dev.bat:62-70` importa só no fluxo Windows local.
- O importador é processo separado com `main` próprio (`ContentImporter.java:32-35`).

#### Impacto

Um clone limpo + `docker compose up` cria schema mas banco fica sem conteúdo. Isso contradiz a expectativa de ambiente pronto.

#### Recomendação

1. Criar Dockerfile para `tools/content-importer`.
2. Adicionar serviço one-shot com `depends_on: backend service_completed_successfully` ou com sequência explícita.
3. Alternativamente, usar job de release para importar conteúdo antes de marcar ambiente pronto.
4. Se importação falhar, ambiente não deve ser considerado pronto.

---

### INF-04 — Sem controles de execução de containers

**Severidade: média. Tipo: hardening operacional.**

#### Evidências

- Não há `restart` em nenhum serviço.
- Não há `deploy.resources` ou `mem_limit`/`cpus` para Compose.
- Não há `read_only: true`, `cap_drop: [ALL]`, `tmpfs` ou `stop_grace_period`.
- Backend roda `java -jar` sem limite de memória via `-Xmx`/`-XX:MaxRAMPercentage`.
- Frontend roda `npm start` sem limite de memória.

#### Impacto

Em máquina local o impacto é menor, mas em produção/CI pode consumir recursos ou dificultar diagnóstico. Sem restart, um container caído não volta automaticamente.

#### Recomendação

1. Adicionar `restart: unless-stopped` local e definir política explicita por ambiente.
2. Definir limites de CPU/memória.
3. Rodar backend com `-XX:MaxRAMPercentage=75`.
4. Avaliar `read_only: true` com `tmpfs` para diretórios temporários.
5. Usar `cap_drop: [ALL]` e testar.
6. Configurar `stop_grace_period` e shutdown graceful.

---

### INF-05 — Imagens com tags flutuantes

**Severidade: média. Tipo: reprodutibilidade.**

#### Evidências

- `postgres:16-alpine`
- `eclipse-temurin:21-jre-alpine`
- `node:24-alpine`

Nenhuma imagem é fixada por digest.

#### Impacto

Uma tag pode apontar para imagem diferente após novo push upstream, alterando dependências e comportamento.

#### Recomendação

1. Fixar digests em produção.
2. Para dev, tags podem ser usadas, mas manter registro do digest em CI.
3. Automatizar atualização de imagens via Dependabot.

---

### INF-06 — Healthcheck/probes incompletos no Compose

**Severidade: média. Tipo: disponibilidade.**

#### Evidências

- Postgres tem healthcheck.
- Backend tem healthcheck.
- Frontend não tem healthcheck.
- Não há `start_period` explícito no backend.
- Não há probes de readiness/liveness separados se for mover para Kubernetes.

#### Impacto

O frontend pode aparecer como “up” mesmo se rota principal estiver quebrada. Backend pode ficar sem tempo suficiente para Flyway/migração antes de healthcheck iniciar.

#### Recomendação

1. Adicionar healthcheck no frontend para rota estática leve.
2. Adicionar `start_period` ao backend.
3. Documentar readiness vs liveness.
4. No Kubernetes, separar `/actuator/health/readiness` e `/actuator/health/liveness` quando expostos.

---

### INF-07 — `stop-dev.bat` força encerramento por porta

**Severidade: média. Tipo: segurança e usabilidade local.**

#### Evidências

`stop-dev.bat:7-22` busca PIDs por portas 3000, 8080 e 5434 e executa `taskkill /F /T /PID`.

#### Impacto

Se outra aplicação ocupar a mesma porta, o script pode matar processo não relacionado. `taskkill /F` também não permite graceful shutdown.

#### Recomendação

1. Persistir PIDs do backend/frontend/Postgres em arquivo controlado.
2. Confirmar processo antes de matar.
3. Preferir graceful shutdown com timeout e fallback force.
4. Mostrar nome do processo e caminho antes de encerrar.

---

### INF-08 — Sem inventário/validação de variáveis

**Severidade: baixa. Tipo: operação e diagnóstico.**

#### Evidências

- `.env.example` lista variáveis, mas não há validação de schema.
- Backend usa placeholders com default.
- Compose usa apenas `POSTGRES_PASSWORD` e `NEXT_PUBLIC_API_URL`.

#### Impacto

Configuração errada aparece apenas em runtime, com erros difíceis de correlacionar.

#### Recomendação

1. Documentar tabela completa: variável, escopo, ambiente, default, obrigatória.
2. Adicionar startup validation para variáveis críticas.
3. Validar `.env` em CI sem carregar segredo real.
4. Distinguir variáveis locais, Docker e produção.

---

### INF-09 — Sem arquivos de produção

**Severidade: baixa. Tipo: preparação para deploy.**

#### Evidências

- Nenhum nginx, CDN, IaC, Terraform, Helm, Kubernetes, Render blueprint ou Cloudflare config.
- README menciona Vercel/Render/Neon, mas não há arquivo de infraestrutura.

#### Impacto

Deploy é manual e não auditável.

#### Recomendação

1. Criar guia passo a passo para deploy ou arquivos de infraestrutura.
2. Registrar variáveis obrigatórias por plataforma.
3. Documentar SSL, domínio, CORS, rate limit e backups.
4. Adicionar checklist de go-live.

## 5. Verificação executada

- `docker compose config --quiet`: não executado, Docker indisponível nesta máquina.
- Compose foi revisado estaticamente e é sintaticamente coerente com o arquivo.
- Não foram alterados Dockerfile, Compose, scripts ou configuração; apenas este relatório foi criado.

## 6. Ordem recomendada de tratamento

1. Criar CI com build/testes/scan/validação de conteúdo.
2. Migrar backend Docker para multi-stage.
3. Criar job de importação no Compose ou release.
4. Adicionar controles de execução e healthcheck frontend.
5. Fixar digests em produção.
6. Melhorar stop/start local.
7. Documentar variáveis e ambiente.

## 7. Limitações

- Não foi possível executar `docker compose config` ou containers.
- Não houve teste de backup/restore.
- Não houve teste de deploy ou rede.
- Recomendações de limite de recursos precisam ser calibradas por carga.

## 8. Conclusão

O ambiente local é seguro por padrão e o Compose bem estruturado, mas ainda é um ambiente manual. Prioridade clara: transformar `docker compose up` em fluxo confiável, com build autossuficiente, importação de conteúdo e CI bloqueando regressões.
