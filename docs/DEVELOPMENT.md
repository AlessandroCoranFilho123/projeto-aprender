# Desenvolvimento local

Guia para preparar o ambiente, subir a aplicação e resolver problemas comuns. Para o fluxo de contribuição e commits, ver [`CONTRIBUTING.md`](CONTRIBUTING.md); para testes, [`TESTING.md`](TESTING.md).

---

## 1. Pré-requisitos

| Ferramenta | Versão usada | Observação |
|---|---|---|
| JDK | 21 | O backend e o importador exigem Java 21 |
| Maven | 3.9+ | `mvn` no PATH; o wrapper não está versionado |
| Node.js | 24 (CI) | `package.json` exige `^20.19.0 || >=22.12.0` (vitest 5 e ferramentas do lockfile) |
| npm | incluído no Node | `npm ci` usa o `package-lock.json` |
| Git | recente | Necessário para o fluxo de branches e checks |
| Docker | opcional | Apenas para a alternativa com Compose |

Não é necessário instalar PostgreSQL: o perfil `local` sobe um PostgreSQL embutido (Zonky) na porta `5434`, com dados em `backend/.pgdata/dev`.

Verifique:

```sh
java -version
mvn -version
node --version
npm --version
```

---

## 2. Windows — caminho rápido

```bat
start-dev.bat
```

O script:

1. localiza Java, Maven e Node;
2. abre o backend em um terminal com o perfil `local` (PostgreSQL embutido em `5434`);
3. abre o frontend em outro terminal (`http://localhost:3000`);
4. aguarda as portas `8080` e `3000` responderem;
5. importa `content/` (reconciliação idempotente; **se a importação falhar, o navegador não abre**);
6. abre o navegador.

Para encerrar apenas os processos do projeto:

```bat
stop-dev.bat
```

O `stop-dev.bat` só encerra processos `java`/`node`/`npm` cujo comando contenha o diretório do projeto; ele não derruba outros serviços da máquina.

### Windows — manual

Em dois terminais, a partir da raiz:

```powershell
# Terminal 1 — backend (testClasspath=all traz o Zonky do perfil local;
# o jar de producao nao carrega o PostgreSQL embutido)
cd backend
mvn spring-boot:run "-Dspring-boot.run.profiles=local" "-Dspring-boot.run.testClasspath=all"
```

```powershell
# Terminal 2 — frontend
cd frontend
npm ci
npm run dev
```

Depois de o backend responder, importe o conteúdo:

```powershell
mvn -f tools/content-importer/pom.xml compile exec:java `
  "-Ddb.url=jdbc:postgresql://localhost:5434/aprender" `
  "-Ddb.user=postgres" `
  "-Ddb.pass="
```

---

## 3. macOS e Linux

Não há script `.sh` equivalente ao `start-dev.bat`; use os comandos abaixo em dois terminais.

```sh
# Terminal 1 — backend com PostgreSQL embutido
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=local -Dspring-boot.run.testClasspath=all
```

```sh
# Terminal 2 — frontend
cd frontend
npm ci
npm run dev
```

```sh
# Terminal 3 — importar o conteúdo (após o backend subir)
mvn -f tools/content-importer/pom.xml compile exec:java \
  -Ddb.url=jdbc:postgresql://localhost:5434/aprender \
  -Ddb.user=postgres \
  -Ddb.pass=
```

O comando acima usa a forma direta do Maven. Se o seu shell interpretar o `-D` de forma diferente, use a forma com `"-Ddb.url=..."` entre aspas, como no exemplo do Windows.

Endereços:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8080`
- Banco embutido: `localhost:5434`

---

## 4. Alternativa com Docker Compose

Requer Docker com Compose v2. As portas são publicadas apenas em loopback.

```sh
cp .env.example .env
# edite .env e defina POSTGRES_PASSWORD com uma senha forte
docker compose up --build
```

O Compose sobe:

| Serviço | Porta | Observação |
|---|---|---|
| `postgres` | `127.0.0.1:5432` | `POSTGRES_PASSWORD` obrigatória |
| `backend` | `127.0.0.1:8080` | Perfil `docker`, `read_only`, não-root |
| `frontend` | `127.0.0.1:3000` | `INTERNAL_API_URL=http://backend:8080` |

Importação sob demanda (o perfil `import` não sobe no `up` normal):

```sh
docker compose --profile import up importer
```

Encerrar:

```sh
docker compose down          # mantém o volume do banco
docker compose down -v       # remove o volume; o próximo up recria o schema e exige nova importação
```

O Docker local pode não estar disponível em todos os ambientes. Sem Docker, use o perfil `local` e o PostgreSQL embutido.

---

## 5. Variáveis de ambiente

Copie `.env.example` para `.env` apenas se for usar o Compose ou apontar para um banco externo. O `.env` é ignorado pelo Git.

### Backend

| Variável | Padrão | Uso |
|---|---|---|
| `PORT` | `8080` | Porta HTTP; o Render injeta a dele |
| `SPRING_PROFILES_ACTIVE` | — | Use `local` para PostgreSQL embutido e springdoc |
| `APP_DB_URL` / `DB_URL` | `jdbc:postgresql://localhost:5432/aprender` | URL JDBC ou `postgresql://` (normalizada) |
| `APP_DB_USER` / `DB_USERNAME` | `aprender` | Usuário do banco |
| `APP_DB_PASSWORD` / `DB_PASSWORD` | vazio | Sem senha padrão; obrigatória em produção |
| `APP_DB_POOL_SIZE` | `5` | Conexões Hikari |
| `APP_CORS_ORIGINS` / `APP_CORS_ALLOWED_ORIGINS` | `http://localhost:3000,http://127.0.0.1:3000` | Origens permitidas, sem barra final |
| `APP_RATE_LIMIT_ENABLED` | `true` | Liga/desliga o limite por IP |
| `APP_RATE_LIMIT_REQUESTS_PER_WINDOW` | `300` | Leituras por janela |
| `APP_RATE_LIMIT_ATTEMPTS_PER_WINDOW` | `30` | Tentativas por janela |
| `APP_RATE_LIMIT_WINDOW_SECONDS` | `60` | Tamanho da janela |
| `SPRINGDOC_API_DOCS_ENABLED` | `false` | Em produção, mantenha desligado |
| `SPRINGDOC_SWAGGER_UI_ENABLED` | `false` | Em produção, mantenha desligado |

### Frontend

| Variável | Padrão | Uso |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8080` | URL da API no navegador; pública por definição |
| `INTERNAL_API_URL` | vazio (cai em `NEXT_PUBLIC_API_URL`) | URL usada pelo servidor Next dentro do Docker |

Nunca coloque segredo em `NEXT_PUBLIC_*`: o valor vai para o bundle do navegador. Em builds na Vercel (`VERCEL=1`), a ausência de `NEXT_PUBLIC_API_URL` **derruba o build** propositalmente, para o deploy não subir um bundle apontando para `localhost:8080`.

### Importador

| Variável | Padrão | Uso |
|---|---|---|
| `APP_DB_URL` / `DB_URL` | — | Banco de destino |
| `APP_DB_USER` / `DB_USERNAME` | — | Usuário |
| `APP_DB_PASSWORD` / `DB_PASSWORD` | — | Senha |
| `CONTENT_ROOT` | `content` | Diretório do catálogo (no container: `/content`) |

As propriedades `-Ddb.url`, `-Ddb.user` e `-Ddb.pass` têm precedência no comando do Maven.

---

## 6. Perfis e diferenças de ambiente

| Ambiente | Banco | Schema | Springdoc | Dados |
|---|---|---|---|---|
| `local` | PostgreSQL embutido (Zonky), porta 5434 | Flyway | Habilitado | `backend/.pgdata/dev` |
| `docker` | Postgres do Compose, porta 5432 | Flyway | Desabilitado | Volume `pgdata` |
| Produção | Neon | Flyway | Desabilitado | Gerenciado |

O perfil `local` não usa Docker e não exige instalação do PostgreSQL. O schema e o conteúdo são recriados/atualizados pelo Flyway e pelo importador.

---

## 7. Resetar o ambiente local

### Windows

1. Rode `stop-dev.bat` (ou encerre os terminais do backend/frontend).
2. Apague `backend/.pgdata/dev` (ou todo `backend/.pgdata` se não houver outro banco local em uso).
3. Rode `start-dev.bat` novamente; o Flyway recria o schema e o script reimporta o conteúdo.

### macOS/Linux

1. Encerre o backend (`Ctrl+C`).
2. Remova `backend/.pgdata/dev` (ou `backend/.pgdata`).
3. Suba o backend com o perfil `local` e rode a importação novamente.

> Apagar `.pgdata` remove apenas o banco local derivado. O conteúdo em `content/` não é afetado.

### Docker

```sh
docker compose down -v
docker compose up --build
docker compose --profile import up importer
```

---

## 8. Troubleshooting

- **Backend sobe em porta aleatória / Flyway "não roda" / banco H2 inesperado:** geralmente é `target/` desatualizado sombreando recursos (`mvn spring-boot:run` não apaga arquivos removidos de `src/test/resources`). Rode `mvn -f backend/pom.xml clean` e suba de novo. Os testes usam `application-test.properties` (perfil `test`); o antigo `application.properties` de teste foi removido por sombrear o principal.


### Porta em uso (`8080`, `3000` ou `5434`)

No Windows:

```powershell
Get-NetTCPConnection -LocalPort 8080,3000,5434 -State Listen |
  Select-Object LocalPort, OwningProcess
```

Encerre o processo dono ou rode `stop-dev.bat`. No macOS/Linux:

```sh
lsof -i :8080 -i :3000 -i :5434
```

### PostgreSQL embutido não sobe

- Verifique se a porta `5434` está livre.
- Confirme permissão de escrita em `backend/.pgdata`.
- Apague `backend/.pgdata/dev` e suba novamente.
- Em Windows, antivírus/OneDrive podem bloquear arquivos dentro da pasta do projeto; prefira um caminho local simples.

### `mvn` ou `java` não encontrado

Instale o JDK 21 e o Maven 3.9+, e ajuste o `PATH`. O `start-dev.bat` procura Maven no PATH, em `%MAVEN_HOME%\bin` e em `C:\Program Files\Apache Maven\bin`.

### Frontend não consegue chamar a API

- Confirme `NEXT_PUBLIC_API_URL` (padrão `http://localhost:8080`).
- Confirme que o backend responde em `/api/v1/health`.
- Confirme que a origem do frontend está em `APP_CORS_ORIGINS`, sem barra final; `http://localhost:3000` e `http://127.0.0.1:3000` são origens diferentes.
- No Docker, o navegador usa `NEXT_PUBLIC_API_URL` (host) e o servidor Next usa `INTERNAL_API_URL` (rede do Compose).

### `Invalid config ... flyway` ou checksum de migração

Não edite uma migração já aplicada. Em desenvolvimento, resete o banco local; em produção, crie uma nova migração `V3__...sql` compatível.

### Conteúdo não aparece

Rode o importador e confira a contagem/checksum com `--validate-only`. O backend não importa conteúdo automaticamente: sem importação, o catálogo fica vazio mesmo com o schema pronto.

### `npm ci` falha

- Use a versão de Node compatível: 24 no CI (o `package.json` exige `^20.19.0 || >=22.12.0`; o Next em si pede apenas `>=20.9`).
- Apague `node_modules` e rode `npm ci` novamente.
- Não edite `package-lock.json` manualmente.

### Swagger não abre

O springdoc está desabilitado por padrão. Use o perfil `local` ou defina `SPRINGDOC_API_DOCS_ENABLED=true` e `SPRINGDOC_SWAGGER_UI_ENABLED=true` apenas em ambiente de desenvolvimento.

### E2E não inicia

- Instale o Chromium: `cd frontend && npx playwright install chromium`.
- Garanta Maven no PATH e a porta `8080` livre (ou um backend saudável para reutilizar).
- Veja `frontend/e2e/.logs/backend.err.log`.

---

## 9. Comandos úteis

```sh
# Backend
mvn -f backend/pom.xml test
mvn -f backend/pom.xml verify

# Importador
mvn -f tools/content-importer/pom.xml verify
mvn -f tools/content-importer/pom.xml exec:java "-Dexec.args=--validate-only"

# Frontend
npm --prefix frontend run dev
npm --prefix frontend run lint
npm --prefix frontend run typecheck
npm --prefix frontend run test
npm --prefix frontend run test:e2e
npm --prefix frontend run build

# Repositório
git diff --check
git status --short
```

Para a lista completa de gates e cobertura, ver [`TESTING.md`](TESTING.md).
