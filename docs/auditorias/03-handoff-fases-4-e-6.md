# Handoff da Fase 3 — mudanças para as Fases 4, 5 e 6

| Campo | Valor |
|---|---|
| Data | 12/12/2026 |
| Origem | Fase 3 (Arquitetura) da remediação das auditorias |
| Decisões | ADRs 0012–0021 em `docs/adr/` |
| Status | Nenhuma decisão estrutural em aberto; execução mapeada |

Este documento não cria decisões novas. Ele traduz as ADRs aceitas em uma lista de mudanças para as fases seguintes. Em caso de conflito, a ADR prevalece.

## 1. Rastreabilidade das decisões

| Achado | ADR | Efeito principal |
|---|---|---|
| `ARQ-01`, `DB-01`, `DB-02`, `CQ-07` | 0012 | Versão exibida = versão corrigida; versões históricas preservadas; `localStorage` v2 |
| `ARQ-03`, `DB-05` | 0013 | `question_skill` autoritativo; skill primária explícita; sem posição zero |
| `ARQ-09`, `DB-05` | 0014 | Uma lição por skill; front matter obrigatório; sem fallback posicional |
| `ARQ-02`, `ARQ-08`, `ESC-01`, `DB-06`, `DB-09` | 0015 | Snapshot global validado, reconciliado e transacional; lock; publicação |
| `ARQ-04`, `INF-03` | 0016 | Migrate → import → backend → frontend; readiness de catálogo |
| `ARQ-07`, `ESC-02`, `DOC-02`, `CQ-09` | 0017 | `/api/v1`; OpenAPI 3.1; tipos TypeScript gerados; gate de drift |
| `ARQ-06`, `CQ-04`, `SEC-07`, `UX-01` | 0018 | `problem+json` com `code`; erro ≠ vazio; `correctAnswer` anulável |
| `ARQ-05`, `PERF-02`, `PERF-03`, `ESC-05` | 0019 | Sessão amostrada no servidor; listas limitadas; ETag por publicação |
| `ARQ-05`, `PERF-03`, `ESC-05` | 0020 | Server Components para conteúdo; Client Components para prática; sem API routes |
| `ESC-09` | 0021 | Disciplina como dado; IDs globais; tipos fechados; i18n adiado |

## 2. Fase 4 — Banco de dados

Regra: migrações aditivas, sem editar a V1 aplicada. Antes de cada constraint, validar os dados existentes; reparos automáticos só quando não houver perda de conteúdo.

### 2.1 Versionamento e integridade

| Mudança | Detalhe | ADR |
|---|---|---|
| Unicidade da versão corrente | Reparar duplicidades mantendo a maior `version_number` como corrente e marcando as demais como históricas; criar `UNIQUE INDEX uq_question_version_current ON question_version(question_id) WHERE is_current`; remover o índice não único antigo | 0012 |
| Timestamp com timezone | `question_version.created_at` e timestamps de publicação passam a `TIMESTAMPTZ`; ajustar o mapeamento JPA | 0012, DB-08 |
| Checks de versão | `version_number > 0` | 0012 |
| Alternativas | Nenhuma mudança de schema; a correção de `DB-02` é a derivação versionada do ID no importador (Fase 6) | 0012 |

### 2.2 Relações e cardinalidades

| Mudança | Detalhe | ADR |
|---|---|---|
| Skill primária | Renomear `question.skill_id` para `primary_skill_id`; manter `NOT NULL`; atualizar o mapeamento JPA, o SQL mínimo do importador e o schema espelho dos testes do importador na própria Fase 4 | 0013 |
| FK da skill primária | Adicionar FK composta deferida `(question.id, question.primary_skill_id) → question_skill(question_id, skill_id)` com `DEFERRABLE INITIALLY DEFERRED`; validar antes que toda primária exista em `question_skill` | 0013 |
| Índice reverso | Criar `idx_question_skill_skill ON question_skill(skill_id, question_id)`; substituir o índice antigo de `question(skill_id)` por um índice em `primary_skill_id` | 0013 |
| Uma lição por skill | Validar duplicidades; criar `UNIQUE(skill_id)` em `lesson`; o índice único substitui `idx_lesson_skill` | 0014 |
| Unicidade lógica | `UNIQUE(slug)` em `question`; índice único parcial `(discipline, slug) WHERE type = 'subject'` em `content_node` | 0013, 0015, 0021 |
| Checks de domínio | `type IN ('multiple_choice','true_false','numeric')`; `difficulty IN ('easy','medium','hard')`; `order_index >= 0` em `content_node`, `skill` e `lesson` | 0012, 0013, 0021 |

Se houver lição duplicada, skill primária ausente de `question_skill` ou valor de domínio inválido, a migração deve abortar com relatório dos registros. Não apagar conteúdo para “fazer passar”.

### 2.3 Publicação

Criar `catalog_publication`:

```sql
CREATE TABLE catalog_publication (
    id UUID PRIMARY KEY,
    status VARCHAR(20) NOT NULL CHECK (status IN ('succeeded', 'failed')),
    git_commit VARCHAR(64),
    content_checksum CHAR(64) NOT NULL,
    counts JSONB NOT NULL DEFAULT '{}'::jsonb,
    started_at TIMESTAMPTZ NOT NULL,
    finished_at TIMESTAMPTZ NOT NULL,
    error_message TEXT
);

CREATE INDEX idx_catalog_publication_status
    ON catalog_publication(status, finished_at DESC);
```

A publicação de sucesso é gravada na mesma transação do conteúdo; a de falha, em transação separada após o rollback (ADR-0015).

### 2.4 Índices estruturais

- `content_node(discipline, type, order_index)` para listagem de subjects;
- `skill(content_node_id, order_index)` para a trilha;
- `question(primary_skill_id)` para a skill dona;
- `question_skill(skill_id, question_id)` para listagem/contagem reversa;
- `question_version(question_id) WHERE is_current` único;
- `catalog_publication(status, finished_at DESC)`.

Índices só entram se corresponderem a consultas reais; a Fase 7 mede com `EXPLAIN ANALYZE` antes de adicionar qualquer outro.

### 2.5 Critério de saída da Fase 4

- Migração do zero e de banco existente passa.
- O banco rejeita duas versões correntes, duas lições para a mesma skill e skill primária fora de `question_skill`.
- Dados inválidos existentes são listados e corrigidos antes das constraints, sem perda silenciosa.
- A suíte no PostgreSQL real continua verde.

## 3. Fase 5 — Infraestrutura, release e observabilidade

| Mudança | Detalhe | ADR |
|---|---|---|
| Serviço de migração | Job one-shot `migrate` antes do importador | 0016 |
| Serviço de importação | Job one-shot `content-import`; `backend` depende de `service_completed_successfully`; `frontend` depende do readiness do backend | 0016 |
| Desenvolvimento local | `start-dev.bat` executa migração/importação de forma síncrona e não abre o navegador em falha | 0016 |
| Readiness | Health groups de liveness/readiness; indicador de catálogo exige publicação `succeeded` e catálogo não vazio; `EXPECTED_CONTENT_CHECKSUM` em produção | 0016 |
| Observabilidade | Log estruturado da importação; `traceId` nos erros 5xx; métricas de erro/importação; Actuator restrito | 0016, 0018 |
| CI | Job do importador com PostgreSQL real e consulta de fumaça; importação inválida falha o job | 0016 |
| Imagem do importador | Build reproduzível e execução não-root; backend Docker autossuficiente (INF-02) | 0016 |

A Fase 5 não altera o contrato da API; ela garante que o ambiente novo fique utilizável e que uma falha de conteúdo bloqueie a promoção.

## 4. Fase 6 — Backend, importador, frontend e conteúdo

### 4.1 Backend

| Mudança | Detalhe | ADR |
|---|---|---|
| Prefixo v1 | Todos os controllers públicos passam para `/api/v1` | 0017 |
| Versão na questão | `QuestionDTO` ganha `questionVersionId` e `versionNumber` | 0012 |
| Tentativa | Request exige `questionVersionId`; serviço corrige exatamente essa versão; response devolve a versão corrigida | 0012 |
| `question_skill` | Listagem, contagens, sessão e tentativa usam `question_skill`; skill primária não limita a prática | 0013 |
| Lição | Serviço devolve uma lição; skill sem lição retorna 404 tipado | 0014 |
| Erros | `@RestControllerAdvice` com `ProblemDetail`, códigos estáveis e sem detalhe interno | 0018 |
| Contrato | DTOs anotados; `SubjectDTO` fora do controller; springdoc 3.2.1 com `springdoc.api-docs.version=openapi_3_1`; `docs/api/openapi.yaml` gerado e versionado | 0017 |
| Sessão de prática | Novo endpoint de amostragem com `limit` 1–50; contagens agregadas; remoção da listagem pública sem limite | 0019 |
| Cache | ETag/304 para conteúdo; `no-store` para sessão e tentativa | 0019 |
| Testes | Corrida de versão, skill secundária, 404 de lição, `problem+json`, limites e contrato gerado | 0012–0019 |

### 4.2 Importador

| Mudança | Detalhe | ADR |
|---|---|---|
| Modularização | Separar parser, validação global, reconciliação e publicação; manter o CLI e o código de saída | 0015, CQ-02 |
| Validação global | Catálogo inteiro em memória antes da transação; DAG global; IDs únicos; referências cruzadas; erros agregados | 0015 |
| Skill primária | Ler `primary_skill` explícito; validar; gravar `primary_skill_id`; nunca inferir posição | 0013 |
| Lição | Front matter `skill:` obrigatório; uma lição por skill; sem fallback | 0014 |
| Versionamento | `content_hash` canônico; cria N+1 só em mudança semântica; não atualiza versões históricas; ID de alternativa derivado da versão | 0012 |
| Snapshot | Upserts, substituição de relações e deletes na ordem inversa das FKs; versões históricas preservadas | 0015 |
| Concorrência | Advisory lock e `lock_timeout`; transação única | 0015 |
| Publicação | Checksum, contagens, commit, status e erro em `catalog_publication`; resumo estruturado | 0015, 0016 |
| Testes | Remoção de vínculo/alternativa/questão/skill/subject; versão N+1; reimportação idêntica; falha global sem escrita | 0012–0016 |

### 4.3 Frontend

| Mudança | Detalhe | ADR |
|---|---|---|
| Tipos gerados | `frontend/src/types/api.generated.ts` consumido pelo cliente; tipos de transporte manuais removidos | 0017 |
| Erros | `ApiError` tipado; fim da lição sintética e do `[]` em falha; estados de erro/vazio/404 distintos | 0018 |
| Prática | Usa a sessão amostrada; envia `questionVersionId`; trata `correctAnswer` nulo | 0012, 0019 |
| Progresso v2 | Migra `attempts:v1` para `attempts:v2` preservando tentativas; valida estrutura; histórico exibe versão quando houver | 0012, CQ-07 |
| Conteúdo | Server Components usam `INTERNAL_API_URL`; cliente usa `NEXT_PUBLIC_API_URL`; sem API routes | 0020 |
| Cache/ISR | Remoção de `force-dynamic` e revalidação por tag entram na Fase 7, com medição | 0019, 0020 |

### 4.4 Conteúdo

- Adicionar `primary_skill` explícito às questões multi-skill existentes, com o mesmo valor hoje gravado em `question.skill_id`.
- Garantir uma lição por skill e front matter `skill:` válido.
- Não alterar IDs, códigos ou slugs existentes.
- Reimportar o catálogo real e verificar a publicação antes de encerrar a fase.

### 4.5 Ordem sugerida dentro da Fase 6

1. Backend: DTOs, erros, `/api/v1`, OpenAPI e sessão de prática.
2. Importador: validação global, versionamento, snapshot e publicação.
3. Frontend: tipos gerados, erros, sessão, progresso v2.
4. Conteúdo: `primary_skill` e validação do catálogo real.
5. Testes de integração e aceitação das ADRs.

A mudança de `/api` para `/api/v1` quebra o cliente antigo por definição. Backend, frontend e testes devem entrar no mesmo release/commit coordenado; não haverá alias permanente.

## 5. Fases 7 e 8 — dependências registradas

- **Fase 7:** medir e ajustar revalidação/ISR, remover `force-dynamic`, verificar contagem de queries e `EXPLAIN ANALYZE` da amostragem, Web Vitals e bundle. Nenhum índice novo sem medição.
- **Fase 8:** atualizar `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, documentação de API e guia do importador; reexecutar as auditorias e comparar com a tag `baseline-auditorias`.

## 6. Decisões deliberadamente adiadas

Estas decisões estão fechadas como “não agora”; não são pendências da Fase 3:

| Tema | Situação | Condição para reabrir |
|---|---|---|
| Staging/diff persistido na importação | Não será criado | Volume ou tempo de importação inviabilizar a transação única |
| Soft delete/histórico no servidor | Não na v1 | Persistência de tentativas de usuário |
| Paginação por cursor | Não na v1 | Lista ilimitada (histórico/admin/catálogo acima do limite) |
| Múltiplas lições por skill | Não na v1 | Requisito pedagógico real |
| i18n | Não na v1 | Requisito de outro idioma |
| Novos tipos de questão | Não na v1 | ADR específica com correção, contrato e renderer |
| Hierarquia topic/module/subtopic | Não na v1 | Conteúdo e UI que justifiquem a migração |

## 7. Checklist de encerramento das próximas fases

**Fase 4**

- [x] Migrações aditivas aplicadas do zero e sobre banco existente.
- [x] Unicidade de versão corrente, skill primária e lição impostas pelo banco.
- [x] `catalog_publication` e índices estruturais criados.
- [x] Suíte PostgreSQL real verde.

**Fase 5**

- [ ] Compose novo sobe com migração, importação, backend e frontend na ordem.
- [ ] Falha de importação bloqueia a promoção e fica visível.
- [ ] Readiness exige publicação; checksum esperado é verificado.
- [ ] CI importa o catálogo real e falha em conteúdo inválido.

**Fase 6**

- [x] Corrida de versão coberta por teste. (`QuestionServiceTest#answerCorrectUsesTheInformedVersionNotTheCurrentOne`; ver também `QuestionApiIntegrationTest#attemptUsesQuestionSkillAndTheInformedVersion`)
- [x] Questão multi-skill listada, contada e respondida nas duas skills. (listagem/resposta: `attemptUsesQuestionSkillAndTheInformedVersion`; contagens por `question_skill` nas duas skills: `ContentApiIntegrationTest#skillQuestionCountsAreAggregatedByQuestionSkill`)
- [x] Duas lições para a mesma skill falham a validação. (`ValidatorTest#rejectsMoreThanOneLessonForTheSameSkill`)
- [x] Snapshot remove vínculos, alternativas, questões, skills e subjects ausentes. (`ContentImporterTest` — remoção de subject/conteúdo verifica `question_skill`, `question_option`, versões e lições)
- [x] `problem+json` e `correctAnswer` anulável refletidos no contrato e na UI. (contrato: `OpenApiContractTest`; UI: `PracticeRunner` trata `correctAnswer` nulo e há teste de regressão)
- [x] OpenAPI e tipos TypeScript gerados sem drift. (gate `npm run check:api` + verificação `git diff --exit-code` no CI)
- [x] `localStorage` v1 migrado para v2 sem perda. (`progress.test.ts`)
- [x] Catálogo real reimportado e publicado. (catálogo real importado pelo setup do E2E no PostgreSQL embutido e validado no CI (`--validate-only`, checksum registrado); o reimport em produção (Neon) é passo de deploy e não foi executado nesta fase)
