# ADR 0016 — Release com importação obrigatória e observável

- **Data:** 12/12/2026
- **Status:** Aceita — implementação parcial (ver "Estado da implementação" ao final)
- **Decisores:** Projeto Aprender — Fase 3 da remediação das auditorias
- **Achados relacionados:** `ARQ-04`, `INF-03`, `DB-06`

## Contexto

O importador é um processo separado e não participa da inicialização do Compose. Um volume novo cria o schema via Flyway, mas sobe sem conteúdo. O script de desenvolvimento inicia backend e frontend antes da importação e, se ela falhar, informa que a aplicação abrirá mesmo assim. Uma falha de validação pode produzir uma aplicação aparentemente pronta, porém vazia ou desatualizada.

Não existe uma unidade de release que relacione migrations, conteúdo e disponibilidade. O backend também não sabe distinguir “schema pronto” de “catálogo publicado”.

## Decisão

### 1. Sequência de release

Todo ambiente, inclusive o Compose local, segue a mesma ordem:

1. **migrate** — Flyway aplica as migrações e encerra;
2. **import** — o importador valida o snapshot, reconcilia e registra a publicação (ADR-0015);
3. **backend** — inicia somente depois de a importação terminar com sucesso;
4. **frontend** — inicia depois de o backend ficar pronto (readiness).

O backend continua com Flyway habilitado como proteção idempotente, mas a etapa explícita de migração é a dona da ordem no release. A importação **não** roda automaticamente no startup do backend nem em cada réplica.

### 2. Compose e desenvolvimento local

- Serviço one-shot `migrate`, com dependência de `postgres` saudável.
- Serviço one-shot `content-import`, com dependência de `migrate` concluído com sucesso e a mesma imagem/artefato do importador.
- `backend` depende de `content-import` com `condition: service_completed_successfully`.
- `frontend` depende de `backend` saudável pelo readiness real.
- Nenhum serviço one-shot reinicia automaticamente em caso de falha; a falha interrompe o fluxo e fica visível.
- `start-dev.bat` executa migrations e importação de forma síncrona antes de abrir o navegador e aborta sem abrir a aplicação se qualquer etapa falhar.

### 3. Readiness do backend

O backend expõe liveness e readiness separados:

- **liveness** responde enquanto o processo está saudável;
- **readiness** só fica `UP` quando existe pelo menos uma publicação `succeeded` em `catalog_publication` e o catálogo tem subjects e skills;
- em produção, se `EXPECTED_CONTENT_CHECKSUM` estiver definido, a publicação `succeeded` mais recente precisa ter exatamente esse checksum; isso garante que a instância serve o snapshot promovido pelo release;
- detalhes da checagem não são expostos publicamente; o Actuator permanece restrito.

Uma importação que falha depois de uma publicação boa não derruba a instância que já serve o catálogo anterior: a transação sofre rollback e o release não é promovido. Em um ambiente novo, sem publicação bem-sucedida, o readiness permanece `DOWN`.

### 4. Publicação e observabilidade

- `catalog_publication` é a fonte de verdade do release de conteúdo: status, checksum, commit, contagens, duração e erro.
- O importador emite uma linha estruturada por execução, sem credenciais nem conteúdo sensível.
- O release falha com código não zero e mensagem acionável quando validação, lock, migração ou reconciliação falham.
- O checksum publicado alimenta o `ETag` de conteúdo (ADR-0019). Reimportar o mesmo checksum não invalida cache.

### 5. CI

- O job do importador sobe PostgreSQL, aplica Flyway, importa o catálogo real e executa uma consulta de fumaça (subject, skill, lição e questão).
- Uma importação inválida de teste precisa falhar o job.
- O job do backend/testes de integração também parte de banco migrado e catálogo importado, não de dados mágicos.
- A verificação de drift do OpenAPI (ADR-0017) é um gate separado.

## Alternativas consideradas

| Alternativa | Prós | Contras | Por que não |
|---|---|---|---|
| Importar no startup do backend | Um comando só | Cada réplica importa, disputa lock e atrasa o boot; falha de conteúdo vira falha de aplicação | Não escala e mistura responsabilidades |
| Importar “melhor esforço” e abrir mesmo assim | Nunca bloqueia a demo | Repete o estado “pronto, mas vazio” | Contraria o objetivo |
| Healthcheck apenas de porta TCP | Simples | Não prova schema nem catálogo | Já se mostrou insuficiente |
| Readiness apenas de banco | Detecta schema | Não detecta catálogo ausente ou snapshot errado | Incompleto |
| Job de importação com retry infinito | Tolera concorrência | Pode mascarar erro de conteúdo e travar o release | Falha deve ser visível |

## Consequências

- `docker compose up` em volume novo passa a exigir migrations e importação antes de backend/frontend; o fluxo fica mais lento, porém utilizável de primeira.
- O Compose ganha dois serviços one-shot e o backend ganha um health indicator de catálogo.
- O release fica auditável por publicação e checksum.
- A Fase 4 cria `catalog_publication`; a Fase 5 implementa Compose, healthchecks e readiness; a Fase 6 faz o importador gravar a publicação.

## Critério de aceite

1. Em volume novo, `docker compose up` termina com catálogo importado, backend `UP` no readiness e frontend servindo conteúdo.
2. Se a importação falhar, backend e frontend não são promovidos e o erro fica visível.
3. Uma instância sem publicação `succeeded` responde `DOWN` no readiness.
4. Com `EXPECTED_CONTENT_CHECKSUM` divergente, o readiness fica `DOWN`.
5. `start-dev.bat` não abre o navegador quando a importação falha.
6. O CI falha quando a importação do catálogo real quebra.

## Estado da implementação (atualizado em 15/12/2026)

**Implementado:**

- **Critérios 3 e 4 (readiness):** `CatalogHealthIndicator` (nome `catalog`) + grupo `readiness` do Actuator em `/actuator/health/readiness` — `UP` somente com publicação `succeeded` em `catalog_publication`, catálogo com subjects e skills e, se `EXPECTED_CONTENT_CHECKSUM` estiver definido, checksum exato da publicação `succeeded` mais recente. Detalhes não expostos (`show-details=never`); uma falha de banco vira `DOWN` sem vazar o erro. Coberto por `CatalogReadinessIntegrationTest` (banco novo por classe; cenários: sem publicação → DOWN, `failed` isolada → DOWN, catálogo vazio → DOWN, catálogo pronto → UP, checksum divergente → DOWN, igual/ausente → UP).
- **Liveness preservado:** `/api/v1/health` (e `/api/health`) permanece o check simples que o Render usa; a readiness é um endpoint separado, sem impactar o deploy atual.
- **Critério 6 (parcial — fumaça em produção):** o workflow `Deploy Content (Neon)` importa o catálogo real no Neon a cada merge na master com CI verde e termina com smoke test público (`/api/v1/health` + roadmap com subjects/questões > 0). O job de CI do importador roda testes (incluindo banco real) e `--validate-only`.
- **Critério 5:** `start-dev.bat` aborta com erro quando a importação falha, em vez de abrir o navegador (corrigido em 14/12/2026).
- A publicação `succeeded` já alimentava o ETag de conteúdo (ADR-0019) e continua sendo a fonte de verdade do release de conteúdo.

**Ainda não implementado:**

- **Critérios 1 e 2 (Compose):** o `docker-compose.yml` não tem os serviços one-shot `migrate`/`content-import` com `service_completed_successfully`; o fluxo local continua via `start-dev.bat` e importador manual.
- **Critério 6 (job de CI com importação real):** falta um job do CI que suba PostgreSQL, aplique Flyway, importe o catálogo real e execute consulta de fumaça dentro do CI (o smoke de produção hoje vive no workflow de deploy).

Com a importação automatizada no Neon e a readiness implementada, o cenário "aplicação UP sem catálogo" em produção está coberto: instância sem publicação não é promovida (readiness `DOWN`) e o smoke do deploy falha de forma visível. Tratar os critérios 1, 2 e o job de CI do 6 como evolução registrada.
