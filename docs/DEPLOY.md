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

Na primeira subida o Flyway aplica as migracoes (`V1`, `V2`, `V3`) no banco
vazio. O Render so considera o servico saudavel quando `/api/v1/health`
responde `{"status":"UP"}`.

Nota: `/api/v1/health` e apenas liveness (o check que o Render usa). O
readiness de catalogo da ADR-0016 (implementado em 15/12/2026) vive em
`/actuator/health/readiness`: so fica `UP` havendo publicacao `succeeded` em
`catalog_publication` e catalogo com subjects/skills; com
`EXPECTED_CONTENT_CHECKSUM` definido, a publicacao mais recente tambem precisa
carregar exatamente esse checksum. Com a importacao automatica
(`Deploy Content (Neon)`) mantenha `EXPECTED_CONTENT_CHECKSUM` vazio para nao
pinar o release a um checksum. O workflow termina com smoke test publico
(`/api/v1/roadmap` com subjects e questoes > 0); em importacao manual, confira
`catalog_publication` e o roadmap antes de divulgar a URL.

## 3. Importar o conteudo no Neon

O schema e criado pelo backend; depois importe o conteudo versionado em
`content/` com o importador. Depois do setup inicial (secao 4.2), essa
importacao roda automaticamente a cada merge na `master` que passa no CI; os
comandos abaixo continuam valendo para a primeira carga e para rodar fora do
CI. O comando roda na raiz do repositorio:

```powershell
$env:APP_DB_URL = "jdbc:postgresql://<host-neon>/<database>?sslmode=require"
$env:APP_DB_USER = "<usuario>"
$env:APP_DB_PASSWORD = "<senha>"
mvn -f tools/content-importer/pom.xml exec:java
```

Alternativa: preencha `APP_DB_URL`, `APP_DB_USER` e `APP_DB_PASSWORD` em um
`.env` local e carregue antes de rodar o Maven.

**Cuidado:** desde a ADR-0015 o importador **reconcilia**, nao apenas faz
upsert: o que estiver no banco e nao estiver no snapshot de `content/` e
**removido**. Rode sempre a partir do repositorio completo e na branch
correta, valide o catalogo antes (`--validate-only`) e, antes da primeira
execucao em producao (ou de qualquer importacao com risco de perda), tire um
backup do Neon. Uma importacao parcial criada por `content/` incompleto apaga
o que falta no snapshot.

Vale validar a intencao da execucao sem tocar no banco? Use
`--validate-only` (valida o pacote, nao compara com o banco) e, antes de
reconciliar, confira `catalog_publication` e o checksum do ultimo sucesso.
Para ver exatamente o que seria removido, rode com `--plan`: o importador
reconcilia e desfaz a transacao no final, sem gravar nada (nenhuma publicacao
e registrada). Desde que o retentor foi adicionado, uma importacao que
removeria mais de 20% (e pelo menos 10 linhas) de qualquer categoria —
subjects, skills, questoes ou licoes — e recusada com orientacao; para
confirmar uma remocao legitima use `--max-delete-percent=NN` (0-100) ou, para
zerar o catalogo, `--allow-empty-snapshot`. Ao rodar `--plan` (ou qualquer
importacao) contra o Neon, lembre que a transacao segura o advisory lock por
todo o diff: rode fora de pico ou com a producao estavel, e prefira CI/staging
para simulacoes grandes. O freio nao cobre categorias pequenas (<10 linhas):
revise o diff do snapshot nessas categorias antes de importar.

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
Se a variavel faltar no build da Vercel, o build falha de proposito
(`next.config.mjs`) em vez de subir um bundle apontando para `localhost:8080`.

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

## 4.2 Deploy continuo de conteudo (CI verde -> Neon)

Assim como o backend, o catalogo so vai para producao depois que o CI passa na
`master`:

1. No GitHub, em **Settings > Secrets and variables > Actions**, crie os
   secrets `APP_DB_URL`, `APP_DB_USER` e `APP_DB_PASSWORD` com as credenciais
   de producao do Neon (a mesma JDBC URL da secao 3, com `sslmode=require`).
2. A partir daí, todo push na `master` roda o CI; quando o workflow `CI`
   termina com sucesso, o workflow `Deploy Content (Neon)`
   (`.github/workflows/deploy-content.yml`) faz checkout do commit que o CI
   validou e roda o importador contra o Neon. Se o CI falhar, nada e
   importado.
3. O importador reconcilia o catalogo (ADR-0015) em uma transacao com advisory
   lock e o freio de remocao continua valendo: se a importacao removesse mais
   de 20% (e pelo menos 10 linhas) de qualquer categoria, ela e recusada e o
   job falha sem gravar nada.

O workflow tambem aceita disparo manual em **Actions > Deploy Content (Neon) >
Run workflow**, util para reimportar sem novo commit ou apos restaurar o banco
(secao 6.3). Cada importacao registra `catalog_publication` com o commit de
origem (`SOURCE_VERSION`) e o checksum do conteudo, e encerra com smoke test
publico: `/api/v1/health` + roadmap com subjects e questoes > 0 (falha do
smoke = workflow vermelho, ainda que a importacao ja tenha sido gravada no
Neon; corrija a causa e reexecute).

Depois de uma importacao, confira `/api/v1/roadmap` (secao 3): a API le o banco
a cada requisicao, entao a Vercel passa a servir o catalogo novo sem redeploy
do backend nem do frontend.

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

## 6. Backup e restauracao

O conteudo versionado em `content/` e a fonte de verdade: o banco pode ser recriado com Flyway + importador. Ainda assim, antes de uma migracao destrutiva ou de uma reconciliacao que remova registros, tenha um ponto de restauracao.

### 6.1 Neon

- O Neon oferece restauracao por painel e Point-in-Time Restore; a janela depende do plano contratado. Confira o painel antes de assumir que um ponto existe.
- Antes de migrar ou reimportar em producao, crie um **branch** do banco ou um export manual. O branch e descartavel e nao afeta o banco principal.
- Nunca edite uma migracao ja aplicada para "corrigir" producao: crie `V3__...sql` e teste no banco embutido/CI.

### 6.2 Export manual

Com `pg_dump` instalado (a versao do cliente deve ser compativel com o servidor do Neon):

```sh
pg_dump "$APP_DB_URL" --format=custom --no-owner --file=aprender-$(date +%Y%m%d).dump
```

Sem `pg_dump` local, use uma imagem oficial do Postgres em Docker com a URL do Neon:

```sh
docker run --rm -e PGPASSWORD -v "$PWD:/backup" postgres:17 \
  pg_dump "$APP_DB_URL" --format=custom --no-owner --file=/backup/aprender.dump
```

O arquivo contem o catalogo e o historico de publicacao; trate-o como dado operacional e nao o commite.

### 6.3 Restauracao

1. Crie um banco/branch vazio no Neon.
2. Restaure com `pg_restore --no-owner --clean --if-exists -d "$APP_DB_URL" aprender.dump`.
3. Suba o backend para o Flyway validar o schema.
4. Rode o importador do commit correspondente e o smoke test da secao 5.

Se o objetivo for apenas recuperar conteudo, prefira um banco novo + Flyway + importador: e mais simples, reproduzivel e nao depende de um dump antigo.

## 7. Runbook de producao

| Sintoma | Verificar | Acao |
|---|---|---|
| API indisponivel ou 5xx | Status do Render, logs do servico, `/api/v1/health`, status do Neon | Reativar o servico, conferir variaveis e conexao; se o CI esta verde, dispare **Deploy Backend (Render) > Run workflow** |
| Primeira requisicao muito lenta | Free tier do Render hiberna | Aguardar o cold start; se recorrente, avaliar plano pago |
| `429` inesperado | `X-RateLimit-*` e `Retry-After`; logs do filtro | E comportamento esperado; ajuste `APP_RATE_LIMIT_*` apenas com decisao registrada |
| Erro de CORS no navegador | Origem exata (esquema, host, porta, sem barra final) em `APP_CORS_ORIGINS` | Corrigir a variavel no Render e reiniciar o servico |
| Conteudo ausente ou desatualizado | `/api/v1/subjects`, checksum da ultima publicacao, execucoes do workflow `Deploy Content (Neon)` | Verificar o workflow na master; se falhou, corrigir e disparar **Run workflow** (ou rodar o importador manualmente, secao 3) e repetir o smoke test |
| Falha de migracao Flyway | Log do backend, versao aplicada, checksum da migracao | Restaurar branch/dump, corrigir com nova migracao e redeployar; nunca usar `baseline-on-migrate` para mascarar |
| Deploy nao dispara | Resultado do workflow `CI`, secret `RENDER_DEPLOY_HOOK_URL`, Auto-Deploy do Render | Corrigir o CI ou recriar o hook; deploy manual pelo workflow |
| Deploy quebrou a aplicacao | Logs do Render e commit implantado | Fazer rollback para a imagem anterior no Render ou reverter o commit e redeployar apos o CI verde |
| Segredo exposto | Historico do Git, logs e paineis | Seguir a resposta a incidentes de [`SECURITY.md`](SECURITY.md): conter, rotacionar, investigar, recuperar |
| Banco perto do limite | Consumo no painel do Neon | Revisar crescimento de versoes/publicacoes; avaliar plano ou limpeza com backup previo |

Registre cada incidente com data, causa, correcao e acao preventiva. Mudancas de configuracao em producao devem ser refletidas no inventario de variaveis e, quando estruturais, em uma ADR.

## Inventario de variaveis

| Variavel | Onde aparece | Sensivel | Uso |
|---|---|---|---|
| `APP_DB_URL` / `DB_URL` | backend, importador, GitHub Actions (secrets) | nao (senha fica fora) | URL JDBC ou `postgresql://` do Neon |
| `APP_DB_USER` / `DB_USERNAME` | backend, importador, GitHub Actions (secrets) | sim | usuario do banco |
| `APP_DB_PASSWORD` / `DB_PASSWORD` | backend, importador, GitHub Actions (secrets) | sim | senha do banco |
| `POSTGRES_PASSWORD` | compose local | sim | senha do Postgres local |
| `APP_CORS_ORIGINS` | backend | nao | origens permitidas (virgula) |
| `APP_RATE_LIMIT_*` | backend | nao | limites por IP |
| `APP_DB_POOL_SIZE` | backend | nao | tamanho do pool Hikari |
| `EXPECTED_CONTENT_CHECKSUM` | backend (opcional) | nao | checksum esperado da publicacao promovida; readiness fica `DOWN` em divergencia (ADR-0016). Com importacao automatica, manter vazio |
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
