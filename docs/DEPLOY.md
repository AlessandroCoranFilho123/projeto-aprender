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

Variaveis de ambiente obrigatorias:

| Variavel | Valor |
|---|---|
| `APP_DB_URL` | URL JDBC do Neon, com `sslmode=require` |
| `APP_DB_USER` | usuario do Neon |
| `APP_DB_PASSWORD` | senha do Neon |
| `APP_CORS_ORIGINS` | `https://projeto-aprender-phi.vercel.app` (sem barra final) |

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

Verifique depois:

```powershell
curl.exe https://projeto-aprender-api.onrender.com/api/subjects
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

## 5. Ordem de deploy e smoke test

1. Neon criado e variaveis configuradas no Render.
2. Deploy do backend (Flyway aplica o schema).
3. Importacao do conteudo no Neon.
4. Variaveis da Vercel configuradas e redeploy do frontend.
5. Smoke test:

```powershell
curl.exe https://projeto-aprender-api.onrender.com/api/v1/health
curl.exe https://projeto-aprender-api.onrender.com/api/subjects
```

Abra a home da Vercel e confirme que as disciplinas/habilidades aparecem e que
uma tentativa de pratica retorna correcao. Se o console do navegador acusar
CORS, confira `APP_CORS_ORIGINS` no Render: a origem deve ser exatamente
`https://projeto-aprender-phi.vercel.app`, sem barra no final (o backend tambem
normaliza barras, mas o valor correto evita duvidas).

## Observacoes

- O Render free tier hiberna; a primeira requisicao pode demorar dezenas de
  segundos.
- O banco guarda somente conteudo; progresso do aluno fica no `localStorage`.
- Nao exponha o banco publicamente sem necessidade. O Neon ja exige TLS.
- Nunca commit `.env`, dumps, senhas ou tokens. Se um segredo vazar, rotacione-o
  no Neon/Render e verifique o historico antes de novo push.
