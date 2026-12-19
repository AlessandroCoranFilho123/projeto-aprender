# API — projeto-aprender

Contrato público da API v1. A fonte de verdade é [`api/openapi.yaml`](api/openapi.yaml) (OpenAPI 3.1), gerada a partir dos controllers e DTOs do backend; este documento explica as decisões e os casos de uso. Em caso de divergência, vale o contrato e o teste de deriva do CI.

- **Base local:** `http://localhost:8080`
- **Base em produção:** URL pública do Render (ver [`DEPLOY.md`](DEPLOY.md))
- **Prefixo versionado:** `/api/v1`
- **Formato:** JSON (`application/json`) e erros em `application/problem+json`
- **Autenticação:** nenhuma na v1 (ADR-0003). A API é pública e somente leitura de conteúdo, exceto a correção de tentativa.

---

## 1. Como o contrato é mantido

1. Controllers e DTOs usam anotações do springdoc; o teste `OpenApiContractTest` gera `docs/api/openapi.yaml`.
2. O CI roda `mvn -f backend/pom.xml verify` e falha se o arquivo versionado tiver drift (`git diff --exit-code`).
3. O frontend gera `src/types/api.generated.ts` com `npm run generate:api`; `npm run check:api` falha se os tipos não corresponderem ao YAML.
4. Mudanças de contrato exigem atualizar o YAML, regenerar os tipos e ajustar os testes no mesmo commit.

Swagger UI e `/v3/api-docs` ficam habilitados **somente no perfil `local`**; em produção o contrato versionado é a referência.

---

## 2. Endpoints

### 2.1 `GET /api/v1/roadmap`

Catálogo completo em uma única resposta: temas, habilidades, pré-requisitos, contagens por dificuldade e total de questões por tema. É o endpoint usado pela trilha e pelo painel para evitar fan-out HTTP.

- **Resposta 200:** array de `RoadmapSubjectDTO`.
- **304:** quando `If-None-Match` corresponde ao ETag atual.
- **Erros:** `500 INTERNAL_ERROR`.

### 2.2 `GET /api/v1/subjects`

Lista os temas ordenados por disciplina e `orderIndex`.

- **Resposta 200:** array de `SubjectDTO`.
- **304:** com `If-None-Match`.
- **Erros:** `500 INTERNAL_ERROR`.

### 2.3 `GET /api/v1/subjects/{slug}/skills`

Lista as habilidades de um tema identificado pelo slug.

- **Parâmetro de caminho:** `slug` (ex.: `fundamentos`).
- **Resposta 200:** array de `SkillDTO`.
- **304:** com `If-None-Match`.
- **Erros:** `404 SUBJECT_NOT_FOUND`, `500 INTERNAL_ERROR`.

### 2.4 `GET /api/v1/skills/{skillId}`

Obtém uma habilidade com contexto do tema, pré-requisitos e contagens.

- **Parâmetro de caminho:** `skillId` (UUID).
- **Resposta 200:** `SkillDTO`.
- **304:** com `If-None-Match`.
- **Erros:** `404 SKILL_NOT_FOUND`, `500 INTERNAL_ERROR`.

### 2.5 `GET /api/v1/skills/{skillId}/lesson`

Obtém a lição da habilidade. O modelo garante no máximo uma lição por skill (ADR-0014).

- **Parâmetro de caminho:** `skillId` (UUID).
- **Resposta 200:** `LessonDTO` com `contentMarkdown`.
- **304:** com `If-None-Match`.
- **Erros:** `404 SKILL_NOT_FOUND`, `404 LESSON_NOT_FOUND`, `500 INTERNAL_ERROR`.

### 2.6 `GET /api/v1/skills/{skillId}/practice-session`

Cria uma sessão de prática amostrada no servidor, **sem expor o gabarito**.

| Query | Obrigatório | Regra |
|---|---|---|
| `difficulty` | não | `easy`, `medium` ou `hard`; ausente = todas |
| `limit` | não | inteiro de 1 a 50; padrão 10 |

- **Resposta 200:** `PracticeSessionDTO` com `skillId`, `limit`, `availableCount` e `items`.
- **Erros:** `400 UNKNOWN_DIFFICULTY`, `400 INVALID_LIMIT`, `404 SKILL_NOT_FOUND`, `500 INTERNAL_ERROR`.

`availableCount` reflete o total disponível para a skill e o filtro; a UI usa esse valor para não iniciar sessão vazia.

### 2.7 `POST /api/v1/skills/{skillId}/questions/{questionId}/attempt`

Corrige a resposta **na versão exibida**. O cliente deve devolver o `questionVersionId` recebido na sessão de prática; se a questão tiver sido republicada, a correção continua sendo feita na versão vista pelo aluno.

**Corpo:**

```json
{
  "answer": "b",
  "questionVersionId": "00000000-0000-0000-0000-000000000000"
}
```

**Resposta 200:**

```json
{
  "correct": true,
  "explanation": "…",
  "correctAnswer": "b",
  "questionVersionId": "00000000-0000-0000-0000-000000000000",
  "versionNumber": 1
}
```

- `answer` é texto (máximo 200 caracteres): alternativa, `true`/`false` ou número/fração.
- `correctAnswer` pode ser `null` quando o gabarito não é representável como string.
- **Erros:** `400 INVALID_ANSWER`, `400 QUESTION_VERSION_REQUIRED`, `400 QUESTION_VERSION_MISMATCH`, `400 INVALID_REQUEST`, `404 QUESTION_NOT_FOUND`, `404 SKILL_NOT_FOUND`, `500 INTERNAL_ERROR`.

### 2.8 `GET /api/v1/health`

Healthcheck operacional do Render/Docker, **fora do contrato OpenAPI**. Responde `{"status":"UP"}`. O alias `/api/health` existe por compatibilidade com healthchecks antigos. O Actuator expõe apenas `/actuator/health`, sem detalhes internos.

---

## 3. Schemas

| Schema | Campos principais |
|---|---|
| `RoadmapSubjectDTO` | `id`, `title`, `slug`, `discipline`, `orderIndex`, `questionCount`, `skills[]` |
| `SubjectDTO` | `id`, `title`, `slug`, `discipline`, `orderIndex` |
| `SkillDTO` | `id`, `code`, `name`, `description`, `orderIndex`, `prerequisiteCodes[]`, `questionCount`, `difficultyCounts`, `subjectId`, `subjectSlug`, `subjectTitle`, `discipline` |
| `LessonDTO` | `id`, `skillId`, `title`, `contentMarkdown`, `orderIndex` |
| `PracticeSessionDTO` | `skillId`, `limit`, `availableCount`, `items[]` |
| `QuestionDTO` | `id`, `questionVersionId`, `versionNumber`, `type`, `difficulty`, `slug`, `statement`, `options[]` |
| `QuestionOptionDTO` | `optionId`, `text` |
| `QuestionAttemptRequest` | `answer`, `questionVersionId` |
| `QuestionAttemptResponse` | `correct`, `explanation`, `correctAnswer`, `questionVersionId`, `versionNumber` |
| `ApiProblem` | `type`, `title`, `status`, `detail`, `instance`, `code`, `traceId` |

`QuestionDTO.options` vem vazio para questões `true_false` e `numeric`. Nenhum campo indica a alternativa correta antes da tentativa.

---

## 4. Erros

Toda falha usa `application/problem+json` (RFC 9457) com um `code` estável. O `type` é `urn:aprender:problem:<CODE>`; `instance` é o caminho da requisição. Em erros 5xx o `traceId` de 8 caracteres aparece na resposta e no log do backend.

| Código | HTTP | Quando ocorre |
|---|---|---|
| `INVALID_REQUEST` | 400 | Corpo ilegível, parâmetro ausente ou tipo inválido |
| `INVALID_ANSWER` | 400 | Resposta vazia ou acima de 200 caracteres |
| `QUESTION_VERSION_REQUIRED` | 400 | Tentativa sem `questionVersionId` |
| `QUESTION_VERSION_MISMATCH` | 400 | Versão não pertence à questão informada |
| `UNKNOWN_DIFFICULTY` | 400 | `difficulty` fora de `easy/medium/hard` |
| `INVALID_LIMIT` | 400 | `limit` não inteiro ou fora de 1–50 |
| `SUBJECT_NOT_FOUND` | 404 | Slug de tema inexistente |
| `SKILL_NOT_FOUND` | 404 | UUID de skill inexistente |
| `QUESTION_NOT_FOUND` | 404 | Questão inexistente ou não vinculada à skill |
| `LESSON_NOT_FOUND` | 404 | Skill sem lição |
| `INTERNAL_ERROR` | 500 | Falha inesperada; detalhes ficam apenas no log |
| `NOT_FOUND` | 404 | Rota inexistente |
| `METHOD_NOT_ALLOWED` | 405 | Método não suportado para a rota |
| `UNSUPPORTED_MEDIA_TYPE` | 415 | `Content-Type` não suportado |
| `NOT_ACCEPTABLE` | 406 | `Accept` sem tipo suportado |
| `RATE_LIMITED` | 429 | Limite por IP excedido (ver §6) |

A API não devolve stack trace, SQL, mensagem de framework nem gabarito antes da tentativa (ADR-0018).

---

## 5. Cache e ETag

Endpoints de conteúdo (`/roadmap`, `/subjects`, skills e lições) respondem com:

- `Cache-Control: public, max-age=0, must-revalidate`;
- `ETag` forte derivado do `content_checksum` da última publicação bem-sucedida, do caminho pedido e de uma versão de formato do payload; se o formato dos DTOs mudar, o ETag muda mesmo com o mesmo conteúdo (ADR-0019).

Reimportar o mesmo conteúdo mantém o ETag; conteúdo diferente o altera. O cliente pode enviar `If-None-Match` e receber `304` sem corpo. A sessão de prática e a tentativa não são cacheadas.

---

## 6. Rate limit

Limite por IP em memória, com janela fixa de 60 segundos (configurável):

| Categoria | Padrão | Variável |
|---|---|---|
| Leituras (`GET`) | 300 por janela | `APP_RATE_LIMIT_REQUESTS_PER_WINDOW` |
| Tentativas (`POST .../attempt`) | 30 por janela | `APP_RATE_LIMIT_ATTEMPTS_PER_WINDOW` |

Respostas incluem `X-RateLimit-Limit` e `X-RateLimit-Remaining`, expostos ao navegador via `Access-Control-Expose-Headers`. Ao exceder, a API responde `429` com `Retry-After` em segundos e corpo `application/problem+json` (`code`: `RATE_LIMITED`), emitido antes do roteamento; por isso ele não aparece no OpenAPI. O estado é local à instância; em várias instâncias o limite primário deve ficar no proxy/CDN. O IP é resolvido pela própria aplicação (`ClientAddressResolver`): vale a **última** entrada de `X-Forwarded-For` (a acrescentada pelo proxy mais próximo), com fallback para o peer TCP; entradas à esquerda, controláveis pelo cliente, são ignoradas. Sem proxy à frente, ajuste `APP_RATE_LIMIT_TRUST_FORWARDED_FOR=false`.

---

## 7. CORS

Origens permitidas vêm de `APP_CORS_ORIGINS` (padrão `http://localhost:3000,http://127.0.0.1:3000`), separadas por vírgula e sem barra final. Métodos permitidos: `GET`, `POST`, `OPTIONS`; cabeçalhos liberados; `max-age=3600`. `APP_CORS_ALLOWED_ORIGINS` continua aceito por compatibilidade. O filtro CORS roda antes do rate limit, então mesmo um 429 chega ao navegador com os cabeçalhos de permissão e com `Retry-After`/`X-RateLimit-*` expostos.

---

## 8. Limites e decisões

- **Sem paginação:** o catálogo é limitado na importação (até 400 subjects, 5.000 skills e 50.000 questões) e o `/roadmap` é servido em uma resposta para evitar N+1 no frontend.
- **Sem autenticação:** não envie dados pessoais. O histórico de tentativas fica no `localStorage` do navegador.
- **Sem escrita de conteúdo pela API:** o banco é derivado de `content/` pelo importador (ver [`CONTENT.md`](CONTENT.md)).
- **Compatibilidade:** mudanças incompatíveis exigem nova versão (`/api/v2`) ou transição documentada; o prefixo `/api/v1` não muda de significado.
