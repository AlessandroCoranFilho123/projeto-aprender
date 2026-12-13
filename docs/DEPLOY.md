# Deploy - Vercel + Render + Neon

Este documento descreve a configuracao usada em producao. Nenhum valor
sensivel deve ser commitado: senhas e URLs privadas ficam nas variaveis de
ambiente do Render e no `.env` local (ignorado pelo Git).

## Arquitetura

| Componente | Servico | Endereco |
|---|---|---|
| Frontend | Vercel | https://projeto-aprender-phi.vercel.app/ |
| Backend | Render (Oregon) | https://projeto-aprender-api.onrender.com (confirme no painel) |
| Banco | Neon (AWS US West 2) | connection string JDBC privada |

O frontend chama a API publica do Render pelo navegador e pelos Server
Components. O Render fala com o Neon por TLS. O banco guarda apenas conteudo.

## 1. Neon

1. No painel do Neon, abra **Connection details** e selecione **JDBC**.
2. Copie a URL que comeca com `jdbc:postgresql://` e inclui `sslmode=require`.
3. Use as credenciais separadamente; nao embuta a senha na URL:

```
APP_DB_URL=jdbc:postgresql://<host-neon>/<database>?sslmode=require
APP_DB_USER=<usuario>
APP_DB_PASSWORD=<senha>
```

O backend e o importador tambem aceitam a URI `postgresql://...` do Neon: o
codigo normaliza para o formato JDBC antes de abrir a conexao. A URL nunca e
logada pelo projeto.

## 2. Backend no Render

Servico: `projeto-aprender-api`, regiao Oregon, branch `master`, root
`backend/`, health check `/api/v1/health`, runtime **Docker** (o Render nao
oferece runtime Java nativo).

**Auto-deploy desligado.** O Render nao deve fazer deploy a cada push: o
deploy do backend e disparado pelo GitHub Actions (`.github/workflows/deploy-backend.yml`)
somente depois que o CI termina verde na `master`. No painel do Render, em
**Settings > Build & Deploy**, defina **Auto-Deploy** como **Off**. Se estiver
ligado, pushes quebrados vao para producao antes do CI terminar.

Variaveis de ambiente obrigatorias:

| Variavel | Valor |
|---|---|
| `APP_DB_URL` | URL JDBC do Neon, com `sslmode=require` |
| `APP_DB_USER` | usuario do Neon |
| `APP_DB_PASSWORD` | senha do Neon |
| `APP_CORS_ORIGINS` | `https://projeto-aprender-phi.vercel.app` (sem barra final) |

Opcionais (o backend tem padroes seguros):

| Variavel | Padrao | Descricao |
|---|---|---|
| `APP_RATE_LIMIT_ENABLED` | `true` | Liga/desliga o rate limit por IP |
| `APP_RATE_LIMIT_REQUESTS_PER_WINDOW` | `300` | Leituras por IP por janela |
| `APP_RATE_LIMIT_ATTEMPTS_PER_WINDOW` | `30` | POST de tentativa por IP por janela |
| `APP_RATE_LIMIT_WINDOW_SECONDS` | `60` | Janela do rate limit |
| `APP_DB_POOL_SIZE` | `5` | Conexoes do pool Hikari |

O Render injeta `PORT` (padrao `10000`); o backend le `PORT` automaticamente.
O Render nao tem runtime Java nativo: o servico precisa usar **Docker**. O
`backend/Dockerfile` faz build multi-stage com Java 21 e nao exige `target/`
versionado. A aplicacao escuta em `0.0.0.0:$PORT`.

Na primeira subida o Flyway aplica `V1` e `V2` no banco vazio. O Render so
considera o servico saudavel quando `/api/v1/health` responde `{"status":"UP"}`.

## 3. Importar o conteudo no Neon

O schema e criado pelo backend; depois importe o conteudo versionado em
`content/` com o importador. O comando roda na raiz do repositorio:

```powershell
$env:APP_DB_URL = "jdbc:postgresql://<host-neon>/<database>?sslmode=require"
$env:APP_DB_USER = "<usuario>"
$env:APP_DB_PASSWORD = "<senha>"
mvn -f tools/content-importer/pom.xml exec:java
```

Alternativa: preencha `APP_DB_URL`, `APP_DB_USER` e `APP_DB_PASSWORD` em um
`.env` local e carregue antes de rodar o Maven. O importador valida o pacote,
usa uma transacao e pode ser executado novamente (upsert idempotente).

Outra alternativa local, sem Java instalado, usa o Compose (banco e importador
na mesma rede). O profile `import` nao sobe com o `docker compose up` normal:

```powershell
docker compose --profile import up importer
```

O container le `./content` como somente leitura e usa as variaveis
`APP_DB_URL`, `APP_DB_USER` e `APP_DB_PASSWORD` (localmente, o Compose ja
aponta `APP_DB_URL` para o Postgres do servico `postgres`).

Verifique depois:

```powershell
curl.exe https://projeto-aprender-api.onrender.com/api/v1/subjects
```

## 4. Frontend na Vercel

Configuracao do projeto: root `frontend/`, framework Next.js, branch `master`.

Variaveis de ambiente (Production, e Preview se quiser testar previews):

| Variavel | Valor |
|---|---|
| `NEXT_PUBLIC_API_URL` | `https://projeto-aprender-api.onrender.com` |
| `INTERNAL_API_URL` | `https://projeto-aprender-api.onrender.com` |

`NEXT_PUBLIC_API_URL` e embutida no build: depois de alterar, faca **Redeploy**
(nao basta salvar a variavel). O valor deve ser a URL publica do Render, sem
barra final. `NEXT_PUBLIC_*` e publica por definicao; nunca coloque segredo nela.

Para previews da Vercel, o dominio muda a cada deploy. Se precisar que o
navegador chame a API a partir de um preview, adicione o dominio de preview em
`APP_CORS_ORIGINS` no Render (lista separada por virgula).

## 4.1 Deploy continuo (CI verde -> Render)

O backend so vai para producao depois que o CI passa na `master`:

1. No Render, em **Settings > Build & Deploy**: **Auto-Deploy = Off**.
2. No mesmo painel, em **Deploy Hook**, copie a URL gerada (algo como
   `https://api.render.com/deploy/srv-...?key=...`).
3. No GitHub, em **Settings > Secrets and variables > Actions**, crie o
   secret `RENDER_DEPLOY_HOOK_URL` com essa URL.
4. A partir daí, todo push na `master` roda o CI; quando o workflow `CI`
   termina com sucesso, o workflow `Deploy Backend (Render)`
   (`.github/workflows/deploy-backend.yml`) chama o deploy hook e o Render
   constroi e publica a nova imagem. Se o CI falhar, nada e deployado.

O workflow tambem aceita disparo manual em **Actions > Deploy Backend
(Render) > Run workflow**, util para redeploy sem novo commit. O hook so
funciona se o secret estiver configurado; sem ele o job falha rapido com uma
mensagem clara. A URL do hook e um segredo: nao a commite nem a exponha em
logs.

## 5. Ordem de deploy e smoke test

1. Neon criado e variaveis configuradas no Render.
2. Deploy do backend (Flyway aplica o schema).
3. Importacao do conteudo no Neon.
4. Variaveis da Vercel configuradas e redeploy do frontend.
5. Smoke test:

```powershell
curl.exe https://projeto-aprender-api.onrender.com/api/v1/health
curl.exe https://projeto-aprender-api.onrender.com/api/v1/subjects
```

Abra a home da Vercel e confirme que as disciplinas/habilidades aparecem e que
uma tentativa de pratica retorna correcao. Se o console do navegador acusar
CORS, confira `APP_CORS_ORIGINS` no Render: a origem deve ser exatamente
`https://projeto-aprender-phi.vercel.app`, sem barra no final (o backend tambem
normaliza barras, mas o valor correto evita duvidas).

## Inventario de variaveis

| Variavel | Onde aparece | Sensivel | Uso |
|---|---|---|---|
| `APP_DB_URL` / `DB_URL` | backend, importador | nao (senha fica fora) | URL JDBC ou `postgresql://` do Neon |
| `APP_DB_USER` / `DB_USERNAME` | backend, importador | sim | usuario do banco |
| `APP_DB_PASSWORD` / `DB_PASSWORD` | backend, importador | sim | senha do banco |
| `POSTGRES_PASSWORD` | compose local | sim | senha do Postgres local |
| `APP_CORS_ORIGINS` | backend | nao | origens permitidas (virgula) |
| `APP_RATE_LIMIT_*` | backend | nao | limites por IP |
| `APP_DB_POOL_SIZE` | backend | nao | tamanho do pool Hikari |
| `PORT` | Render, backend | nao | porta HTTP (o Render injeta `10000`) |
| `SPRING_PROFILES_ACTIVE` | backend | nao | `local`, `docker` ou vazio |
| `CONTENT_ROOT` | importador/compose | nao | diretorio do conteudo (padrao `content`) |
| `NEXT_PUBLIC_API_URL` | Vercel, frontend | nao | URL publica da API no bundle |
| `INTERNAL_API_URL` | Vercel, frontend (server) | nao | URL usada pelo servidor Next |

Nenhum desses valores deve ser commitado; `.env` esta no `.gitignore`.

## Observacoes

- O Render free tier hiberna; a primeira requisicao pode demorar dezenas de
  segundos.
- O banco guarda somente conteudo; progresso do aluno fica no `localStorage`.
- Nao exponha o banco publicamente sem necessidade. O Neon ja exige TLS.
- Nunca commit `.env`, dumps, senhas ou tokens. Se um segredo vazar, rotacione-o
  no Neon/Render e verifique o historico antes de novo push.
- As imagens nos Dockerfiles e no Compose sao fixadas por digest (INF-05). Para
  atualizar, resolva o digest novo da tag no Docker Hub e atualize Dockerfile e
  `docker-compose.yml` juntos; depois rode `docker compose build` localmente.
- O CI roda em todo push/PR: backend (testes + JaCoCo + SpotBugs), importador
  (testes, validacao do conteudo), frontend (format, lint, tipos, testes com cobertura,
  build, `npm audit --audit-level=high`), E2E com Playwright (backend embutido +
  Chromium, fluxo estudo -> pratica -> historico), build das tres imagens Docker e
  Gitleaks. O OSV-Scanner roda separado em `.github/workflows/osv-scan.yml`
  (binario oficial com checksum; a falha vira job vermelho). Quando o CI termina
  verde na `master`, `.github/workflows/deploy-backend.yml` dispara o deploy do
  backend no Render (ver secao 4.1); o Auto-Deploy do Render fica desligado.
- HSTS e `upgrade-insecure-requests` sao enviados apenas em producao
  (`next.config.mjs`); em desenvolvimento o CSP libera `unsafe-eval` para o HMR.

## Limitacoes conhecidas

- O E2E roda no CI a cada push/PR (job `e2e`); localmente, `npm run test:e2e`
  em `frontend/` sobe backend + Postgres embutido + importa o conteudo antes
  de rodar os testes.
- O rate limit e em memoria por instancia; com mais de uma instancia, o limite
  efetivo multiplica. Use o proxy (Render/Cloudflare) como limite primario.
- `docker compose config` valida o Compose no CI, mas o build real roda apenas
  na maquina que tiver Docker; este ambiente de desenvolvimento nao tem Docker.
