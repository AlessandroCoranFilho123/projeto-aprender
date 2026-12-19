# Auditorias do projeto-aprender

Auditoria executada em 12 etapas sobre o repositório e os anexos `ingest.txt` e `mermaid.txt`. O checkout local foi usado como fonte primária; anexos serviram de referência.

> **Estado atual (19/12/2026):** os documentos abaixo são registros históricos do momento em que cada auditoria foi executada. O catálogo hoje tem 136 subjects, 1.767 skills, 1.767 lições e 17.670 questões em 4 disciplinas (10 questões por skill) — a lacuna de prática (FUN-01) foi fechada. A profundidade de cada disciplina é verificada por `tools/quality/check-depth.mjs` e `depth-build.mjs --check` no CI.

## Sumário

| # | Auditoria | Resultado executivo | Documento |
|---:|---|---|---|
| 1 | Arquitetura | Boa base para fatia vertical, mas riscos de integridade e evolução | `01-arquitetura.md` |
| 2 | Qualidade de código | Código legível, mas gate de qualidade inoperante e defeitos locais | `02-codigo.md` |
| 3 | Segurança | Superfície atual bem contida; risco condicional de abuso/DoS e falta observabilidade | `03-seguranca.md` |
| 4 | Banco de dados | Modelo simples, porém invariantes/índices/constraints insuficientes | `04-banco-de-dados.md` |
| 5 | Desempenho | Build rápido, mas fan-out HTTP, N+1 e cache ausente | `05-desempenho.md` |
| 6 | Testes e cobertura | Suítes mínimas passam, mas cobertura e proteção de regra crítica são baixas | `06-testes-e-cobertura.md` |
| 7 | Funcional | Fluxo central funciona, mas prática quase não cobre o currículo | `07-funcional.md` |
| 8 | Dependências | Sem CVEs no frontend; backend/importador divergem e sem scan contínuo | `08-dependencias.md` |
| 9 | Infraestrutura | Compose local seguro, mas build/backend/CI/importação não autossuficientes | `09-infraestrutura-e-configuracao.md` |
| 10 | UI/UX | UI coerente e acessível, mas estados de erro e feedback local confusos | `10-interface-e-experiencia-do-usuario.md` |
| 11 | Documentação | Bem organizada, mas mistura estado real e aspiracional; faltam guias técnicos | `11-documentacao.md` |
| 12 | Escalabilidade e manutenibilidade | Boa base monolítica, mas não pronta para catálogo grande e equipe | `12-escalabilidade-e-manutenibilidade.md` |

A lista consolidada da Fase 0, com deduplicação, severidade P0–P3, causa-raiz, dependências e esforço, está em [`00-consolidacao.md`](00-consolidacao.md). A CI mínima está em [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml).

## Riscos mais urgentes

1. **Importador não reconcilia catálogo global** — afeta integridade, deploy e evolução.
2. **API sem contrato/paginação/cache** — dificulta crescimento e refatoração.
3. **Falta de prática em 426 de 434 skills** — reduz valor pedagógico do produto.
4. **Sem CI e cobertura adequada** — aumenta risco de regressões em equipe.
5. **Estados de erro confundidos com conteúdo ausente** — degrada UX e suporte.

## Ordem de execução

A ordem abaixo é sequencial e foi desenhada para reduzir retrabalho: a Fase 3 invalida decisões de código e de banco, por isso vem antes delas; a Fase 4 corrige o esquema antes do código que o usa; a Fase 6 só limpa módulos cuja estrutura já está estável; a Fase 7 só otimiza com medição. Uma fase só termina quando o critério de saída for verificável.

Severidade usada na consolidação da Fase 0:

- **P0** — explorável agora ou perda de dados agora;
- **P1** — grave;
- **P2** — relevante;
- **P3** — cosmético.

| Fase | Nome | Foco | Depende de | Status |
|---:|---|---|---|---|
| 0 | Consolidação e linha de base | Lista única de achados, deduplicação, tag e CI mínima | — | Concluída — CI verde no baseline (run #1) |
| 1 | Emergência de segurança | Apenas P0 de segurança e CVEs críticos | 0 | Concluída — nenhum P0 confirmado |
| 2 | Rede de proteção | Testes dos fluxos críticos e da persistência | 1 | Concluída — suíte crítica verde na CI (run #48998603502) |
| 3 | Arquitetura | Limites, responsabilidades, acoplamento e contratos | 2 | Concluída — 10 ADRs (0012–0021) e handoff das Fases 4–6 |
| 4 | Banco de dados | Modelo, constraints, migrations e índices estruturais | 3 | Concluída — migração V2 e suíte PostgreSQL real (backend 42, importador 14) |
| 5 | Segurança estrutural, dependências e infraestrutura | Autorização, validação, upgrades, ambientes e CI/CD completo | 2, 4 | Concluída — E2E no CI, CSP corrigido e produção verificada (13/12/2026) |
| 6 | Funcional e código | Bugs com teste primeiro, limpeza e cobertura | 3, 4, 5 | Concluída — API v1, importador e frontend migrados; suítes e gates verdes (13/12/2026) |
| 7 | Desempenho e UI/UX | Medição de performance e estabilização da experiência | 4, 6 | Concluída — fan-out eliminado, bundle medido, UX-03/04/06 fechados (13/12/2026) |
| 8 | Documentação e validação final | README, setup, ADRs, API e reexecução das auditorias | 7 | Concluída — documentação real, runbook e reexecução das 12 auditorias (14/12/2026) |

### Fase 0 — Consolidação e linha de base

**Objetivo:** transformar as 12 auditorias em uma lista acionável e congelar o estado atual.

Entregáveis:

- lista única de achados com ID, descrição curta, severidade P0–P3, causa-raiz, dependências e esforço estimado — em [`00-consolidacao.md`](00-consolidacao.md);
- deduplicação e agrupamento por causa-raiz — 106 achados brutos, 17 absorvidos e 89 únicos;
- tag git `baseline-auditorias` no commit da Fase 0 (código idêntico ao baseline auditado `49eec5a`);
- CI mínima em [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml), executando build e os testes existentes dos três módulos.

**Critério de saída:** lista revisada, tag criada e CI verde no baseline. A CI remota passou no run #1 (commit `4bfd489`), com backend, importador e frontend verdes.

### Fase 1 — Emergência de segurança

**Objetivo:** estancar apenas o que é explorável agora ou causa perda de dados, incluindo CVEs críticos em dependências.

Regras:

- somente P0; nada de refatoração;
- correção mínima, com teste de regressão quando possível;
- se a consolidação não identificar nenhum P0, registrar a decisão e encerrar a fase sem criar trabalho artificial.

Achados candidatos: `SEC-01` (se houver exposição pública iminente) e CVEs críticos que a varredura da Fase 0 encontrar. As auditorias atuais não confirmaram P0; a varredura de dependências deve confirmar ou afastar essa hipótese.

**Critério de saída:** P0 de segurança fechados ou mitigados, com evidência e CI verde.

**Encerramento (12/12/2026):** fase fechada por decisão registrada, sem correção artificial. Evidências:

- `SEC-01` permanece condicional: a API roda apenas em loopback no Compose e não há exposição pública configurada; rate limiting entra na Fase 5 como endurecimento, não como emergência.
- varredura OSV (`querybatch`) das 104 dependências Maven de runtime resolvidas do backend e do importador: nenhuma vulnerabilidade conhecida;
- `npm --prefix frontend audit --audit-level=high`: 0 vulnerabilidades;
- nenhuma CVE crítica aberta; os achados `DEP-*` são de alinhamento/atualização e pertencem à Fase 5.

### Fase 2 — Rede de proteção

**Objetivo:** criar testes que permitam refatorar as fases seguintes sem cegueira.

Escopo:

- correção de tentativa: `multiple_choice`, `true_false`, `numeric`, equivalência numérica e respostas inválidas;
- versionamento: versão exibida = versão corrigida e versão corrente única;
- importador: parser, validador, idempotência e reimportação;
- persistência: schema e API em PostgreSQL real (Testcontainers), não apenas H2;
- fluxo crítico de UI/E2E: estudar → praticar → responder → ver correção → histórico;
- autenticação: não se aplica à v1 por ADR-0003; testar a ausência de login, o progresso local e a fronteira de dados.

Achados relacionados: `TST-01`, `TST-02`, `TST-03`, `TST-04`, `TST-06`, `DB-03`, `CQ-07`.

**Critério de saída:** a suíte crítica roda em CI e falha quando correção, versão, importação ou persistência quebram.

**Evidências (12/12/2026):** a suíte passou de 15 para 68 testes (backend 8 → 34; importador 0 → 14; frontend 7 → 20):

- `QuestionServiceTest` (21 testes): correção de `multiple_choice`, `true_false` e `numeric`, equivalência numérica (`2/4`, `0,5`, `1/2`, tolerância), respostas nulas/vazias/inválidas, tipo não suportado, questão de outra skill e seleção da versão marcada como corrente. A imposição de unicidade de `is_current` no banco continua na Fase 4 (`DB-01`); aqui a proteção é sobre qual versão o serviço escolhe.
- `QuestionApiIntegrationTest` (4 testes): tentativa via HTTP, 400 para resposta inválida e dificuldade desconhecida, 404 para relações inexistentes, ausência de gabarito/explicação na listagem antes da tentativa e versão exibida = versão corrigida quando há versão nova não corrente.
- `PostgresIntegrationTest` (2 testes): migração Flyway, coluna `jsonb` e fluxo de listagem/correção no PostgreSQL real via Zonky `embedded-postgres`. `DB-03` aceita Testcontainers ou Zonky; Zonky foi escolhido porque o ambiente local não tem Docker e a suíte passa a validar o dialeto real sem depender dele. Testcontainers continua sendo alternativa para o CI.
- Importador (14 testes): `ValidatorTest` cobre IDs, pré-requisitos, ciclos e coerência de gabarito; `ContentImporterTest` importa um pack real duas vezes no PostgreSQL embutido e verifica parser, lição, JSONB, opções, IDs determinísticos e idempotência dos upserts; em seguida altera nome de skill, enunciado e gabarito, reimporta e confere que os registros são atualizados sem duplicação. O schema espelho em `src/test/resources/schema.sql` é mínimo e deve convergir com a fonte única do backend na Fase 3/4.
- Frontend (20 testes): `progress.test.ts` cobre persistência, evento, ordenação, limite e armazenamento corrompido; `PracticeRunner.test.tsx` cobre responder → corrigir → registrar tentativa → finalizar sessão → refazer, resposta numérica, erro da API e ausência de questões; `SessionHistory.test.tsx` cobre estado vazio, totais/percentual e atualização reativa do histórico.
- Autenticação: por ADR-0003 não há login na v1; o progresso continua local e os testes acima cobrem a persistência em `localStorage` e a ausência de dados de usuário no fluxo.

Comandos executados e verdes: `mvn -f backend/pom.xml test` (34), `mvn -f tools/content-importer/pom.xml test` (14), `npm --prefix frontend run typecheck`, `npm --prefix frontend test` (20), `npm --prefix frontend run build` e `npm --prefix frontend audit` (0 vulnerabilidades). A CI executa esses mesmos comandos; o run #48998603502 (commit `928c513`) passou nos três jobs, encerrando a fase.

### Fase 3 — Arquitetura (com escalabilidade/manutenibilidade absorvida)

**Objetivo:** fechar invariantes e fronteiras antes de mexer no banco e no código.

Decisões obrigatórias:

- versionamento de questão de ponta a ponta (`ARQ-01`);
- semântica de `question_skill` e cardinalidade de lições (`ARQ-03`, `ARQ-09`);
- importação como snapshot reconciliado e validação global (`ARQ-02`, `ARQ-08`, `ESC-01`);
- release com importação obrigatória e observável (`ARQ-04`);
- contrato frontend/backend: OpenAPI ou testes de contrato, erros tipados e nullability (`ARQ-06`, `ARQ-07`, `ESC-02`);
- limites do importador e do backend, acoplamento e modularização para novas disciplinas (`CQ-02`, `ESC-07`, `ESC-09`);
- decisão explícita sobre paginação, cache e agregações (`ARQ-05`, `ESC-02`).

**Entregáveis:** ADRs atualizados ou novos, contratos acordados e lista de mudanças de schema/código para as fases 4 e 6.

**Critério de saída:** nenhuma decisão estrutural em aberto; as fases 4 e 6 podem executar sem reabrir o modelo.

**Encerramento (12/12/2026):** fase concluída com dez ADRs aceitas e um handoff executável.

- ADRs novas: [0012](../adr/0012-versionamento-questao-ponta-a-ponta.md) (versionamento ponta a ponta), [0013](../adr/0013-semantica-question-skill.md) (`question_skill` e skill primária), [0014](../adr/0014-uma-licao-por-skill.md) (uma lição por skill), [0015](../adr/0015-importacao-snapshot-reconciliado.md) (snapshot reconciliado), [0016](../adr/0016-release-importacao-obrigatoria.md) (release com importação), [0017](../adr/0017-api-v1-contrato-openapi.md) (API v1/OpenAPI), [0018](../adr/0018-erros-tipados-nullability.md) (erros e nullability), [0019](../adr/0019-listas-amostragem-cache.md) (amostragem e cache), [0020](../adr/0020-frontend-hibrido-server-client.md) (Next híbrido) e [0021](../adr/0021-disciplinas-e-idiomas.md) (disciplinas/idiomas).
- O índice das decisões está em [`docs/adr/README.md`](../adr/README.md); a ADR-0005 foi marcada como substituída pela ADR-0020.
- O handoff [`03-handoff-fases-4-e-6.md`](03-handoff-fases-4-e-6.md) lista as mudanças de schema da Fase 4, as etapas de release da Fase 5, as alterações de backend/importador/frontend/conteúdo da Fase 6, a rastreabilidade por achado e as decisões deliberadamente adiadas.
- O critério de saída foi atendido: não restam decisões estruturais em aberto. As Fases 4 e 6 podem executar a partir do handoff sem reabrir o modelo.

### Fase 4 — Banco de dados

**Objetivo:** corrigir o esquema antes do código que o usa.

Escopo:

- PostgreSQL real nos testes (`DB-03`);
- versão corrente única (`DB-01`) e ID de opção por versão (`DB-02`);
- constraints de domínio e unicidades lógicas (`DB-05`);
- índices estruturais derivados do modelo, não de palpite (`DB-04`);
- lock de importação (`DB-06`), baseline controlado (`DB-07`), timestamps com timezone (`DB-08`), rollback/log (`DB-09`) e alinhamento JPA (`DB-10`).

**Regra:** migrações aditivas; nunca editar a V1 já aplicada; validar dados existentes antes de trocar ou remover coluna.

**Critério de saída:** o schema impõe os invariantes, migra do zero e de banco existente, e a suíte no PostgreSQL real passa.

**Encerramento (12/12/2026):** fase concluída com migração aditiva V2, alinhamento JPA/importador e suíte no PostgreSQL real.

- `backend/src/main/resources/db/migration/V2__phase4_invariants.sql` mantém a V1 intacta e repara os dados antes das constraints: duplicidades de versão corrente mantêm a maior `version_number` e questão sem corrente recebe a maior versão; lição duplicada por skill, skill primária fora de `question_skill`, slug de questão duplicado, subject duplicado e domínio/ordem inválidos abortam a migração com amostra dos registros — sem apagar conteúdo.
- Invariantes impostos pelo banco: `UNIQUE INDEX uq_question_version_current` parcial em `is_current`, `CHECK (version_number > 0)`, `question.skill_id` renomeada para `primary_skill_id` com FK composta deferida para `question_skill`, `UNIQUE(skill_id)` em `lesson`, `UNIQUE(slug)` em `question`, índice único parcial de subject em `content_node`, checks de `type`/`difficulty` e `order_index >= 0`; `question_version.created_at` convertido para `TIMESTAMPTZ`.
- `catalog_publication` criada com checks e índice de status para a publicação da Fase 6. Índices estruturais criados: `content_node(discipline, type, order_index)`, `skill(content_node_id, order_index)`, `question(primary_skill_id)`, `question_skill(skill_id, question_id)` e `catalog_publication(status, finished_at DESC)`.
- JPA alinhado ao schema: `Question.primarySkillId` e repositórios/serviços renomeados, `QuestionVersion.createdAt` como `OffsetDateTime`, `answer_json` mapeado como JSON, `TEXT` em `skill.description`/`question_option.common_error`; `ContentNode` documenta que a escrita usa apenas a FK escalar (DB-10). O SQL mínimo do importador e o schema espelho dos testes usam `primary_skill_id` e o schema V2.
- `spring.flyway.baseline-on-migrate=false` (DB-07): banco vazio aplica V1→V2 e schema não vazio sem histórico falha em vez de ser marcado como versionado.
- Testes de schema/API migrados de H2 para PostgreSQL real e efêmero (Zonky) via `EmbeddedPostgresSupport`, com um banco por classe. `SchemaV2MigrationTest` (7 testes) cobre migração do zero, reparo de V1 com versões correntes duplicadas/ausentes e abortos com relatório; `PostgresIntegrationTest` (3 testes) cobre JSONB, `TIMESTAMPTZ`, `primary_skill_id`, `catalog_publication` e a rejeição de duas versões correntes, duas lições por skill, skill primária fora de `question_skill`, slug/subject duplicados e ordem negativa.
- `DB-02` (ID de alternativa derivado da versão), `DB-06` (advisory lock) e `DB-09` (rollback/log do importador) pertencem à Fase 6 conforme o handoff e as ADRs 0012/0015, por dependerem da reescrita do importador; não são constraints de schema.
- Comandos verdes: `mvn -f backend/pom.xml test` (42 testes), `mvn -f tools/content-importer/pom.xml test` (14 testes) e `git diff --check`. O frontend não foi alterado nesta fase.

### Fase 5 — Segurança estrutural + dependências + infraestrutura/configuração

**Objetivo:** completar a postura de segurança e a operação, agora com testes para validar upgrades.

Subfases independentes, que podem ser feitas em qualquer ordem dentro da fase:

- **segurança estrutural:** rate limiting, CSP/HSTS, validação, erros seguros, YAML seguro e SQL local (`SEC-01` a `SEC-07`);
- **dependências:** scan contínuo, enforcer, alinhamento de versões, BOM/parent e política de upgrade (`DEP-01` a `DEP-07`);
- **infraestrutura:** CI/CD completo, Docker multi-stage, serviço de importação no Compose, healthchecks, limits, digests, scripts e inventário de variáveis (`INF-01` a `INF-09`);
- **gate de qualidade:** ESLint, Prettier, Spotless/SpotBugs, cobertura e E2E no CI (`CQ-01`, `TST-01`, `TST-04`, `ESC-06`, `ESC-08`, `ESC-10`).

**Critério de saída:** CI completo e bloqueante; `docker compose up` entrega ambiente utilizável; scan e headers verificáveis; nenhuma CVE crítica sem tratamento registrado.

**Andamento (13/12/2026):** entregue e verificada em produção:

- **Segurança estrutural (SEC-01 a SEC-07):** `RateLimitFilter` por IP (300 leituras e 30 tentativas de resposta por minuto, configurável por `APP_RATE_LIMIT_*`), `ApiRequestLoggingFilter` (método, rota, status, duração; sem corpo, IP ou query), CSP/HSTS no frontend (HSTS só em produção; `unsafe-eval` só em dev), erros amigáveis por classe (`ApiError`/`friendlyApiMessage`), YAML com `SafeConstructor` + limites (chaves duplicadas, 50 níveis, 10 aliases, 2 MB), SQL local com identificador validado e citável, e mensagens de erro da API não renderizadas cruas no frontend.
- **Dependências (DEP-01 a DEP-06):** OSV-Scanner no CI (`.github/workflows/osv-scan.yml`, binario oficial com checksum), Dependabot (npm, Maven, GitHub Actions), `npm audit --audit-level=high` no CI, enforcer Maven/Java 21 nos dois módulos, PostgreSQL Driver alinhado em 42.7.15, H2 removido do importador, Jackson 3.1.8 e SnakeYAML 2.7, JUnit 6.1.3/Surefire 3.5.4. DEP-07 (lockfile Maven) não tem solução nativa; DEP-04 (updates major de frontend) e DEP-06 (BOM/parent comum, bloqueado pelo contexto Docker `backend/` no Render) ficam documentados como aceitos.
- **Infraestrutura (INF-01 a INF-09):** CI completo e bloqueante (backend com SpotBugs/JaCoCo, importador com validação de conteúdo real, frontend com lint/cobertura, build das 3 imagens, Gitleaks); compose com `importer` (perfil `import`), `read_only`, `cap_drop: ALL` para backend/frontend/importador, limits, healthchecks e digests nas imagens; `stop-dev.bat` só encerra processos do projeto; inventário de variáveis em `docs/DEPLOY.md`; imagens sem tags flutuantes.
- **Gate de qualidade (CQ-01, TST-01, ESC-06/08/10):** ESLint flat config com `next/core-web-vitals` + TypeScript (zero warnings), Prettier com `format:check` bloqueante no CI, JaCoCo >= 60% instrucao (medido 63,9%), cobertura frontend >= 65/55/75/65, SpotBugs sem achados. `npm run build` verde.
- **E2E (TST-04):** Playwright com Chromium, fluxo crítico coberto em `frontend/e2e/fluxo-principal.spec.ts` (trilha → lição → prática com correção no servidor → histórico; e filtro de dificuldade). O `global-setup` sobe o backend com PostgreSQL embutido, aguarda `/api/v1/health` e importa o conteúdo de forma idempotente; o `global-teardown` encerra a árvore de processos. Roda no job `e2e` do CI (`.github/workflows/ci.yml`) e localmente com `npm run test:e2e`. O E2E revelou e permitiu corrigir dois bugs reais de CSP: a diretiva `connect-src` não incluía a origem da API quando `NEXT_PUBLIC_API_URL` não estava definida (padrão `http://localhost:8080`, igual ao `api.ts`) e faltava permitir as fontes do Google (`style-src`/`font-src`), o que bloqueava o CSS de fontes no navegador.
- **Verificação em produção (13/12/2026):** smoke test não destrutivo executado contra o ambiente real — `GET /api/v1/health` → `{"status":"UP"}`; `GET /api/v1/subjects` retorna o conteúdo importado no Neon (Fundamentos presente; na época o prefixo era `/api`, migrado para `/api/v1` na Fase 6); preflight CORS a partir de `https://projeto-aprender-phi.vercel.app` responde `access-control-allow-origin` correto; o frontend na Vercel serve o CSP novo com `connect-src` incluindo a API e as origens do Google Fonts; HSTS presente. CI verde no `master` (8 checks, incluindo o job `e2e`). `docker compose` não foi executado aqui (sem Docker no ambiente); apenas `docker compose config` roda no CI.

### Fase 6 — Funcional + código

**Objetivo:** corrigir comportamento e limpar código somente nos módulos com estrutura final.

Regras:

- bug funcional começa com teste que falha e depois corrige;
- limpeza (duplicação, tratamento de erro, nomes) só em módulos estáveis;
- ampliar a cobertura da auditoria 06.

Escopo:

- `FUN-01` a `FUN-08`: prática no currículo, ordenação, 404 de skill, encerramento de sessão, rótulos do painel, rota de questão, histórico e template de lições;
- `CQ-02` a `CQ-10`: refatoração do importador, validador, erros do backend, regras de progresso, componentes grandes, `localStorage`, Markdown, imports e formatação;
- `TST-05`, `TST-07`, `TST-08`: UI, asserções e acessibilidade.

**Nota sobre `FUN-01`:** a cobertura de 28 questões para 434 skills é uma lacuna de produto/conteúdo. Nesta fase, implementar a comunicação/limite de “Praticar” e a métrica de cobertura; a produção de questões é trabalho contínuo e não bloqueia as demais fases.

**Critério de saída:** bugs fechados com teste de regressão; módulos estáveis limpos; cobertura acordada atingida.

**Andamento (13/12/2026):** entregue e verificada localmente; falta apenas o reimport em produção (passo de deploy):

- **Backend (`FUN-02` a `FUN-07`, CQ-03):** toda a API pública passou para `/api/v1`; tentativa exige `questionVersionId` e é corrigida pela versão informada (`QUESTION_VERSION_REQUIRED`/`QUESTION_VERSION_MISMATCH`/`QUESTION_NOT_FOUND`); listagem, contagem, sessão e tentativa usam `question_skill`; lição única por skill com 404 tipado; erros em `application/problem+json` com `code` estável e sem detalhe interno; OpenAPI 3.1 gerado de anotações com `docs/api/openapi.yaml` versionado e gate de drift no CI; `practice-session` com `limit` 1–50 e filtro de dificuldade; listagem pública ilimitada removida; ETag/304 para conteúdo e `no-store` para prática/tentativa. Testes: correção pela versão informada, versão de outra questão, lição ausente, problem+json, sessão amostrada sem gabarito, contagem por `question_skill` (incluindo questão multi-skill contada nas duas skills) e contrato OpenAPI.
- **Importador (CQ-02, `DB-02`, `DB-06`, `DB-09`):** modularização em parser/validação/reconciliação/publicação; validação global em memória antes de qualquer escrita (DAG, IDs, referências, `primary_skill` obrigatório só quando há múltiplas skills, uma lição por skill); versionamento N+1 por `content_hash` canônico; snapshot com reconciliação na ordem inversa das FKs e `advisory lock`; publicação com checksum e registro em `catalog_publication`; falha global antes de escrever; ID de alternativa derivado da versão. Testes cobrem remoção de vínculos/alternativas/questões/skills/subjects, idempotência, reimportação e falha sem escrita.
- **Frontend (`FUN-06` a `FUN-08`, `CQ-04` a `CQ-08`, TST-05/07/08):** tipos gerados de `docs/api/openapi.yaml` (`api.generated.ts`) com gate `check:api`; cliente `/api/v1` com `ApiError` tipado (`status`/`code`/`traceId`) e mensagens amigáveis; estados distintos de erro/vazio/404; prática via `practice-session` com `questionVersionId`; `correctAnswer` nulo tratado na UI; progresso v2 com migração de v1 sem perda, validação item a item e histórico por questão com versão quando registrada; limiares de acurácia e agrupamento por disciplina centralizados (`45`/`75`, `accuracyClassName`, `groupSubjectsByDiscipline`); testes de UI para erro de correção, `correctAnswer` nulo e Markdown (KaTeX/HTML escapado).
- **Conteúdo e documentação (`FUN-01`):** README/ROADMAP declaram a lacuna de cobertura (28 questões em 434 habilidades); UI mantém “Prática em breve” e contagem por habilidade; `DEPLOY.md`/`UI.md` atualizados para `/api/v1` e contrato de tentativa.
- **Verificação local (13/12/2026):** `mvn -f backend/pom.xml verify`, `mvn -f tools/content-importer/pom.xml test`, `npm run typecheck|test|lint|format:check|check:api|build`, `npm run test:e2e` (fluxo trilha → lição → prática → histórico) e `git diff --check` verdes; catálogo real validado (`--validate-only`: 34 temas, 434 skills, 434 lições, 28 questões, checksum `e710721d…`) e reimportado no PostgreSQL embutido pelo setup do E2E. **Reimport em produção (Neon) é passo de deploy e não foi executado.**

### Fase 7 — Desempenho + UI/UX

**Objetivo:** otimizar com evidência e estabilizar a experiência.

Regras:

- desempenho só com medição: profiling, `EXPLAIN ANALYZE`, logs SQL, Web Vitals e bundle por rota;
- não adicionar índice por palpite; índices de modelagem já foram tratados na Fase 4;
- UX só depois de o comportamento funcional estar estável.

Escopo:

- `PERF-01` a `PERF-09`: fan-out/N+1, sessão no backend, cache/ISR, agregações de progresso, KaTeX/fontes, pool/timeouts, contexto por skill, batch do importador e observabilidade de performance;
- `UX-01` a `UX-06`: erro vs vazio, feedback de progresso, acessibilidade, escala visual, microcopy e design tokens;
- `ESC-05`: frontend dinâmico + `no-store`.

**Critério de saída:** antes/depois medido e registrado; orçamento de performance definido; estados de erro/vazio e acessibilidade testados.

**Andamento (13/12/2026):** entregue e verificada localmente:

- **PERF-01 (fan-out):** novo `GET /api/v1/roadmap` agrega subjects + skills + pré-requisitos + contagens em uma resposta (ETag/304, mesmo esquema de conteúdo). Painel/trilha/prática passaram de **1 + N×(3–5)** requisições para **1**. Medido no teste de integração: **7 statements** (`prepareStatementCount`) contra ~171 esperados no padrão anterior; o teste falha se passar de 8 (regressão para N+1). Frontend consome via `loadSubjectOverviews()` (mesmo tipo `SubjectOverview`).
- **PERF-02/06 (já concluídos):** sessão de prática com amostragem no servidor (ADR-0019); pool Hikari com timeouts explícitos em `application.properties`.
- **PERF-03 / ESC-05 (cache):** leituras de catálogo usam `next: { revalidate: 300, tags: ['catalog'], }` (Next Data Cache, 5 min; a tag permite `revalidateTag` sob demanda, mas nenhum fluxo a dispara hoje — a atualização ocorre pelo TTL); `practice-session` e tentativa seguem `no-store`. Páginas continuam dinâmicas (SSR por requisição) mas sem hit no backend dentro da janela; ETag do backend evita corpo não modificado. `force-dynamic` foi mantido deliberadamente: ISR exigiria API disponível no build do Next.
- **PERF-04 (progresso):** `summarizeAttemptsBySkill` indexa as tentativas por skill uma vez (`useMemo`); Dashboard, TrailDetail, TrailIndex e DisciplineTrail derivam de índices em vez de varrer o array por skill.
- **PERF-05 (KaTeX/fontes):** CSS do KaTeX saiu do layout raiz para o `MarkdownRenderer` (só rotas com conteúdo rico); fontes do Google trocadas por `next/font` self-hosted; `parseBlocks` e renderização de blocos memoizados; `React.memo` em `MarkdownRenderer`/`RichText`. KaTeX só em praticar/lesson/questions (~1,4–1,5 MB cliente comprimido por rota); demais rotas ~336 KB.
- **PERF-07:** resolvido na Fase 6 (contexto da skill embutido no DTO; sem varredura de subjects).
- **PERF-08 (batch do importador):** **decisão de não fazer nesta fase.** O catálogo real completo foi importado em **768 ms** no E2E; adicionar batching sem gargalo medido violaria a regra da fase. Revisitar quando a importação exceder segundos.
- **PERF-09 (medição):** `npm run analyze` (`next analyze -o`, Turbopack) gera o diagnóstico por rota (`frontend/.next/diagnostics/analyze*`). Base da medição (13/12/2026, após mudanças): `.next/static` ≈ 2,12 MB (fontes self-hosted agora contam localmente; antes ~1,97 MB sem elas e com KaTeX global); `/praticar` 2,10 MB (1,50 MB comprimido), `lesson` 1,81 MB (1,41 MB), demais rotas ~0,71–0,72 MB (~0,33 MB comprimido).
- **UX-01/02/05:** concluídos na Fase 6 (erro ≠ vazio, sessão auto-registrada na última resposta, microcopy “Encerrar sessão” consistente).
- **UX-03 (a11y):** tabelas do histórico com `<caption>` e `scope="col"`; gráfico semanal com alternativa textual (`ul.sr-only`) e `aria-describedby`; testes com `jest-axe` sem violações (painel e histórico); `sr-only` adicionado ao CSS.
- **UX-04 (escala):** busca por habilidade na prática (`Filtrar opções` + auto-seleção do primeiro resultado); hierarquia disciplina → tema → habilidade já limita a navegação.
- **UX-06 (tokens):** cores de status usam variáveis CSS (`--blue`, `--coral`, `--green`, `--ink`, `--ink2`, `--line`, novo `--muted`); hex soltos removidos dos TSX (as definições de token ficam apenas em `globals.css` e no `BrandMark`).
- **Orçamento de performance (a manter):** rotas sem KaTeX ≤ ~350 KB de JS cliente comprimido; KaTeX permitido apenas em rotas de conteúdo matemático; `.next/static` não deve crescer sem justificativa registrada no PR; backend de leitura ≤ 8 statements por endpoint de conteúdo agregado.

**Verificação (13/12/2026):** `mvn -f backend/pom.xml verify` (69 testes, incl. `RoadmapApiIntegrationTest`), `mvn -f tools/content-importer/pom.xml test` (31 testes), frontend `typecheck`/`lint`/`format:check`/`check:api`/`test` (8 arquivos, 44 testes, incl. axe)/`build`, `npm run test:e2e` (3/3, importando o catálogo real), `npm run analyze` e `git diff --check` verdes. Reimport do catálogo em produção (Neon) continua sendo passo de deploy e não foi executado.

### Fase 8 — Documentação e validação final

**Objetivo:** alinhar a documentação ao estado real e provar que as auditorias foram tratadas.

Escopo:

- `DOC-01` a `DOC-08`: stack real, API/OpenAPI, operação/deploy, importador/formato de conteúdo, testes/cobertura, segurança/observabilidade, índice e guia multiplataforma;
- atualizar README, setup, ADRs e documentação de API;
- reexecutar as 12 auditorias e comparar com a tag `baseline-auditorias`;
- registrar achados fechados, aceitos ou transferidos, com justificativa.

**Critério de saída:** documentação sem estado aspiracional; auditorias reexecutadas; nenhum P0/P1 aberto sem decisão registrada.

**Andamento (14/12/2026):** concluída e verificada localmente:

- **Documentação real:** criados [`docs/README.md`](../README.md), [`API.md`](../API.md), [`CONTENT.md`](../CONTENT.md), [`TESTING.md`](../TESTING.md), [`SECURITY.md`](../SECURITY.md), [`DEVELOPMENT.md`](../DEVELOPMENT.md), [`SECURITY.md` da raiz](../../SECURITY.md) e as seções de backup/runbook de [`DEPLOY.md`](../DEPLOY.md); README, ARCHITECTURE, DATABASE, CONTRIBUTING, ROADMAP, PEDAGOGY e UI alinhados ao estado real; ADR-0010 recebeu nota de implementação, sem reescrever a decisão.
- **Reexecução:** [`13-reexecucao-fase-8.md`](13-reexecucao-fase-8.md) classifica os 89 achados em **80 fechados, 7 aceitos com justificativa e 2 transferidos com destino**; nenhum P0 e nenhum P1 aberto sem decisão. `FUN-01` (questões) e `FUN-08` (8 lições) foram transferidos ao backlog de conteúdo; `ARQ-04` foi aceito como etapa explícita de deploy (ADR-0016).
- **Verificação (14/12/2026):** `mvn -f backend/pom.xml verify` (69 testes, JaCoCo e SpotBugs), `mvn -f tools/content-importer/pom.xml verify` (31 testes), frontend `typecheck`/`lint`/`format:check`/`check:api`/`test:coverage`/`build`/`audit`, `--validate-only`, E2E e `git diff --check` — resultados em [`13-reexecucao-fase-8.md`](13-reexecucao-fase-8.md).
- **Pendências operacionais (não bloqueiam a fase):** reimportar o catálogo no Neon, validar o deploy das Fases 6+7 e confirmar o CI remoto; Docker e CI remoto não são verificáveis neste ambiente.

## Regras de sequenciamento

- Um P0 de segurança interrompe o plano e é tratado imediatamente, mesmo fora da fase corrente.
- Uma fase não começa antes do critério de saída da anterior; as subfases independentes da Fase 5 podem rodar em paralelo.
- Toda decisão estrutural vira ADR; toda mudança de schema é migração aditiva; todo bug funcional começa com teste que falha.
- Não se otimiza sem medição; não se limpa código que ainda vai mudar de lugar.
- A lista consolidada da Fase 0 é o artefato de controle; este README mantém o mapa de fases e o status.

## Limitações gerais

- Auditorias foram principalmente estáticas; algumas execuções dinâmicas parciais foram possíveis.
- Não houve simulação de carga, Lighthouse, pentest ou teste de backup/restore.
- Não houve execução de Docker nesta sessão.
- Nenhum arquivo de produção foi alterado; somente documentação.

## Conclusão geral

O produto já tem um fluxo pedagógico e uma arquitetura simples funcional. O gargalo hoje não é adotar microserviços, mas consolidar qualidade, contrato, conteúdo, testes e automação para permitir crescimento controlado.
