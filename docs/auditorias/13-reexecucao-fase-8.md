# Reexecução das auditorias — Fase 8

| Campo | Valor |
|---|---|
| Data | 14/12/2026 |
| Baseline | tag `baseline-auditorias` (`3c382e8`), código do baseline `49eec5a` |
| Estado auditado | `964f2aa` + árvore de trabalho da Fase 8 |
| Artefato de controle | [`00-consolidacao.md`](00-consolidacao.md) |
| Método | Revisão estática dos 12 eixos contra a árvore atual, confrontada com os testes e gates executados nas Fases 2–8 |

Este relatório compara o estado atual com os 89 achados únicos consolidados na Fase 0. Ele **não reescreve** os arquivos `01` a `12`, que permanecem como instantâneos do baseline. O status por achado e as decisões de aceitação/transferência ficam aqui e no [`README.md`](README.md).

---

## 1. Resumo

| Situação | Quantidade |
|---|---:|
| Fechado | 80 |
| Aceito com justificativa | 7 |
| Transferido com destino definido | 2 |
| **Total** | **89** |
| P0 confirmado | 0 |
| P1 fechado | 20 |
| P1 aceito | 1 (`ARQ-04`) |
| P1 transferido | 1 (`FUN-01`) |
| P1 aberto sem decisão | **0** |

Por severidade:

| Severidade | Fechado | Aceito | Transferido | Total |
|---|---:|---:|---:|---:|
| P1 | 20 | 1 | 1 | 22 |
| P2 | 38 | 2 | 0 | 40 |
| P3 | 22 | 4 | 1 | 27 |

**Conclusão do critério de saída:** não há P0; os dois P1 não fechados têm decisão registrada (um aceito por decisão operacional, um transferido ao backlog de conteúdo). A documentação não depende mais de estado aspiracional para descrever stack, banco, API, testes, segurança e operação.

---

## 2. Resultado por auditoria

| # | Auditoria | Fechados | Aceitos | Transferidos | Situação |
|---:|---|---:|---:|---:|---|
| 1 | Arquitetura | 12 | 1 | 0 | Tratada |
| 2 | Qualidade de código | 9 | 1 | 0 | Tratada |
| 3 | Segurança | 6 | 1 | 0 | Tratada |
| 4 | Banco de dados | 11 | 0 | 0 | Tratada |
| 5 | Desempenho | 6 | 1 | 0 | Tratada |
| 6 | Testes e cobertura | 6 | 0 | 0 | Tratada |
| 7 | Funcional | 6 | 0 | 2 | Tratada com backlog de conteúdo |
| 8 | Dependências | 3 | 3 | 0 | Tratada |
| 9 | Infraestrutura | 8 | 0 | 0 | Tratada |
| 10 | UI/UX | 4 | 0 | 0 | Tratada |
| 11 | Documentação | 8 | 0 | 0 | Tratada |
| 12 | Escalabilidade | 1 | 0 | 0 | Tratada |

---

## 3. Arquitetura (`01-arquitetura.md`)

| ID | Status | Evidência / decisão |
|---|---|---|
| ARQ-01 | Fechado | `questionVersionId` atravessa importador, contrato, sessão, tentativa e `localStorage` v2; a correção usa a versão exibida (`QuestionService`, `progress.ts`, `QuestionApiIntegrationTest`). |
| ARQ-02 | Fechado | `SnapshotReconciler` remove vínculos, alternativas, versões, questões, lições, skills e subjects ausentes; testes cobrem remoção e idempotência. |
| ARQ-03 | Fechado | `question_skill` é usado em listagem, contagem, sessão e tentativa; teste cobre questão multi-skill. |
| ARQ-04 | **Aceito** | A importação é etapa explícita do release (ADR-0016), com ordem `migrate → import → smoke test` em [`DEPLOY.md`](../DEPLOY.md#5-ordem-de-deploy-e-smoke-test); o backend não importa no startup por decisão. Revisitar se o deploy deixar de ser manual. |
| ARQ-05 | Fechado | `GET /api/v1/roadmap` agrega subjects, skills, pré-requisitos e contagens; `RoadmapApiIntegrationTest` mede 7 statements e falha acima de 8. |
| ARQ-06 | Fechado | Cliente distingue erro, vazio e 404; `ApiError` carrega `status`/`code`/`traceId` e a UI não transforma falha em catálogo vazio. |
| ARQ-07 | Fechado | OpenAPI 3.1 versionado em `docs/api/openapi.yaml`, tipos gerados em `api.generated.ts`, `OpenApiContractTest` e gate `check:api`. |
| ARQ-08 | Fechado | `Validator` valida o catálogo completo em memória antes de qualquer escrita (IDs, referências, DAG, lições, questões). |
| ARQ-09 | Fechado | `UNIQUE(skill_id)` em `lesson` + validação por front matter `skill:`; sem fallback posicional (ADR-0014). |
| ARQ-DIV-01 | Fechado | [`ARCHITECTURE.md`](../ARCHITECTURE.md) atribui a escrita/importação ao importador e a leitura ao backend. |
| ARQ-DIV-02 | Fechado | [`adr/README.md`](../adr/README.md) marca a ADR-0005 como substituída pela ADR-0020. |
| ARQ-DIV-03 | Fechado | [`DATABASE.md`](../DATABASE.md) descreve o schema real (`content_node` como subject, sem `topic/module/subtopic` em uso). |
| ARQ-DIV-04 | Fechado | Diagramas e camadas de [`ARCHITECTURE.md`](../ARCHITECTURE.md) não afirmam que repositories persistem entidades de domínio. |

---

## 4. Qualidade de código (`02-codigo.md`)

| ID | Status | Evidência / decisão |
|---|---|---|
| CQ-01 | Fechado | CI com jobs de backend, importador, frontend, E2E, Docker e segredos; gates bloqueantes. |
| CQ-02 | Fechado | Importador separado em parser, validação, reconciliação, publicação e CLI. |
| CQ-03 | Fechado | `Validator` sem código morto/NPE; casos de questão sem tipo cobertos por teste. |
| CQ-04 | Fechado | `ApiExceptionHandler` centraliza `application/problem+json` com `code` estável. |
| CQ-05 | Fechado | Limiares (45%/75%), `accuracyClassName` e agrupamento por disciplina centralizados em `progress.ts`. |
| CQ-06 | Fechado | Componentes derivam estruturas com `useMemo`; agregações por skill usam índice único. |
| CQ-07 | Fechado | `progress.ts` valida item a item e migra v1 → v2 sem perda. |
| CQ-08 | Fechado | `MarkdownRenderer.test.tsx` cobre Markdown, KaTeX e ausência de HTML inseguro. |
| CQ-09 | Fechado | Imports `React` são usados (`React.memo`, tipos); os tipos gerados compilam no `typecheck`. |
| CQ-10 | **Aceito** | Prettier ativo no frontend; backend sem Spotless por decisão registrada na [ADR-0010](../adr/0010-stack-tecnologica.md). Resta 1 import curinga (`QuestionController`) e o CLI usa `System.out` como saída funcional. P3 cosmético. |

---

## 5. Segurança (`03-seguranca.md`)

| ID | Status | Evidência / decisão |
|---|---|---|
| SEC-01 | Fechado | Rate limit de 300 leituras/30 tentativas por 60 s, com `X-RateLimit-*` e `Retry-After`; `RateLimitFilterTest`. |
| SEC-02 | Fechado | CSP, HSTS (produção), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy` em `security-headers.mjs`, com teste. |
| SEC-03 | Fechado | Gitleaks, OSV-Scanner, `npm audit` e Dependabot semanal. |
| SEC-04 | **Aceito** | Logs de erro/lentidão sem PII, `traceId` em 5xx e `/actuator/health`. Não há métricas/APM: decisão compatível com instância única e free tier. Revisitar com múltiplas instâncias ou SLA. |
| SEC-05 | Fechado | `YamlLoader` usa `SafeConstructor` e limites de tamanho/profundidade/aliases; testes de rejeição. |
| SEC-06 | Fechado | Nome do banco local passa por regex e é aspeado em `LocalEmbeddedPostgresConfig`; sem concatenação de entrada. |
| SEC-07 | Fechado | `api-error.ts` traduz `ApiProblem` em mensagem amigável; detalhe técnico não é exibido. |

---

## 6. Banco de dados (`04-banco-de-dados.md`)

| ID | Status | Evidência / decisão |
|---|---|---|
| DB-01 | Fechado | `uq_question_version_current` (índice único parcial) garante uma versão corrente por questão. |
| DB-02 | Fechado | ID de `question_option` deriva da versão; versões futuras não colidem. |
| DB-03 | Fechado | Testes de integração e do importador usam PostgreSQL real (Zonky); H2 só em contexto. |
| DB-04 | Fechado | Índices estruturais criados na V2 para disciplina, skill, questão, vínculo e publicação. |
| DB-05 | Fechado | Constraints de tipo, dificuldade, ordem, versão, slug e lição única. |
| DB-06 | Fechado | `pg_advisory_xact_lock` serializa importações concorrentes. |
| DB-07 | Fechado | `baseline-on-migrate=false`; schema não vazio sem histórico falha em vez de ser marcado. |
| DB-08 | Fechado | `question_version.created_at` convertido para `TIMESTAMPTZ`. |
| DB-09 | Fechado | Importação transacional com rollback e resumo estruturado; falha global antes de escrever. |
| DB-10 | Fechado | `ddl-auto=validate` + testes contra o schema Flyway real. |
| DB-OPS-01 | Fechado | Procedimento de backup, restauração e runbook em [`DEPLOY.md`](../DEPLOY.md#6-backup-e-restauracao); execução é passo operacional. |

---

## 7. Desempenho (`05-desempenho.md`)

| ID | Status | Evidência / decisão |
|---|---|---|
| PERF-02 | Fechado | Amostragem e limite no servidor (`practice-session`, 1–50), sem baixar todas as questões. |
| PERF-03 | Fechado | Catálogo com Data Cache de 300 s e ETag/304; prática e tentativa `no-store`. |
| PERF-04 | Fechado | `summarizeAttemptsBySkill` indexa as tentativas uma vez; telas derivam de índices. |
| PERF-05 | Fechado | KaTeX restrito às rotas de conteúdo, fontes via `next/font` e renderização memoizada. |
| PERF-06 | Fechado | Pool Hikari pequeno com timeouts explícitos para Neon/Render. |
| PERF-08 | **Aceito** | Catálogo completo importado em 768 ms no E2E; batching sem gargalo medido violaria a regra da fase. Revisitar quando a importação levar segundos. |
| PERF-09 | Fechado | `npm run analyze` e orçamento registrados no [`README.md`](README.md) da fase 7. |

---

## 8. Testes e cobertura (`06-testes-e-cobertura.md`)

| ID | Status | Evidência / decisão |
|---|---|---|
| TST-02 | Fechado | Importador com 31 testes (parser, validação, reconciliação, checksum, CLI e banco real). |
| TST-03 | Fechado | `QuestionServiceTest` (24 testes) + `QuestionApiIntegrationTest` cobrem correção, equivalência numérica e versão. |
| TST-04 | Fechado | E2E Playwright percorre trilha → lição → prática → correção → histórico. |
| TST-05 | Fechado | Testes de UI para sessão, filtros, histórico, erro de correção e `correctAnswer` nulo. |
| TST-07 | Fechado | Testes usam AssertJ em vez de `assert` nativo. |
| TST-08 | Fechado | `jest-axe` sem violações no painel e no histórico; a11y descrita em [`UI.md`](../UI.md). |

---

## 9. Funcional (`07-funcional.md`)

| ID | Status | Evidência / decisão |
|---|---|---|
| FUN-01 | **Transferido** | UI comunica “Prática em breve”, mostra contagem por skill e a métrica é conhecida. O banco continua com 28 questões em 8 de 16 skills de Fundamentos. Produção de questões é backlog de conteúdo, conforme decisão da fase 6. |
| FUN-02 | Fechado | Disciplina ordena temas por `order_index`. |
| FUN-03 | Fechado | Skill/lição inexistente retorna 404 tipado (`SKILL_NOT_FOUND`, `LESSON_NOT_FOUND`). |
| FUN-04 | Fechado | Microcopy de encerramento corrigida; sessão é registrada na última resposta. |
| FUN-05 | Fechado | Rótulos do painel alinhados aos dados (sem prometer domínio que não existe). |
| FUN-06 | Fechado | Rota de questão acessível e com validação de ID. |
| FUN-07 | Fechado | Histórico de sessões deriva do histórico de tentativas, sem divergência. |
| FUN-08 | **Transferido** | 426 de 434 lições seguem o template padrão; 8 lições de Fundamentos mantêm estrutura estendida (pré-requisitos, exemplos resolvidos, exercícios, autoexplicação). O template mínimo está em [`CONTENT.md`](../CONTENT.md); a validação automática de seções não foi implementada. Backlog de conteúdo. |

---

## 10. Dependências (`08-dependencias.md`)

| ID | Status | Evidência / decisão |
|---|---|---|
| DEP-02 | Fechado | Versões de driver, Jackson, JUnit e H2 alinhadas entre backend e importador. |
| DEP-03 | Fechado | `maven-enforcer-plugin` exige Maven e JDK mínimos nos dois POMs. |
| DEP-04 | **Aceito** | Pacotes frontend desatualizados sem CVE conhecida; Dependabot abre PRs semanais e o CI roda `npm audit`/OSV. Revisitar em qualquer advisory. |
| DEP-05 | Fechado | Dependências de teste alinhadas entre os módulos. |
| DEP-06 | **Aceito** | Sem BOM/parent comum: dois POMs pequenos, versões explícitas e enforcer. Custo de BOM não se justifica hoje; revisitar com um terceiro módulo. |
| DEP-07 | **Aceito** | Sem lockfile Java: versões fixadas no POM, Dependabot/OSV e build reproduzível no CI. Revisitar se houver incidente de resolução. |

---

## 11. Infraestrutura (`09-infraestrutura.md`)

| ID | Status | Evidência / decisão |
|---|---|---|
| INF-02 | Fechado | Dockerfiles multi-stage compilam o JAR dentro do container; sem `target/` versionado. |
| INF-03 | Fechado | Compose tem o profile `import` e o container lê `./content` como somente leitura. |
| INF-04 | Fechado | `read_only`, `cap_drop`, `no-new-privileges`, limites de CPU/memória, `init` e shutdown gracioso. |
| INF-05 | Fechado | Imagens fixadas por digest no Compose/Dockerfiles. |
| INF-06 | Fechado | Healthchecks no Compose e timeouts explícitos de pool/conexão. |
| INF-07 | Fechado | `stop-dev.bat` identifica o processo e o diretório antes de encerrar. |
| INF-08 | Fechado | Inventário de variáveis em [`DEPLOY.md`](../DEPLOY.md#inventario-de-variaveis) e [`DEVELOPMENT.md`](../DEVELOPMENT.md). |
| INF-09 | Fechado | Dockerfiles, Compose, workflows de CI/deploy e runbook de produção versionados. |

---

## 12. UI/UX (`10-ui-ux.md`)

| ID | Status | Evidência / decisão |
|---|---|---|
| UX-02 | Fechado | Feedback de progresso/salvamento uniforme entre prática, lição e histórico. |
| UX-03 | Fechado | Tabelas com `<caption>`/`scope`, gráfico com alternativa textual e testes `jest-axe`. |
| UX-04 | Fechado | Busca por habilidade na prática + hierarquia disciplina → tema → skill. |
| UX-06 | Fechado | Cores de status em variáveis CSS; sem hex solto nos TSX. |

---

## 13. Documentação (`11-documentacao.md`)

| ID | Status | Evidência / decisão |
|---|---|---|
| DOC-01 | Fechado | README, ARCHITECTURE, DATABASE, CONTRIBUTING, ROADMAP, PEDAGOGY e UI descrevem o estado real; ADR-0010 recebeu nota de implementação. |
| DOC-02 | Fechado | [`API.md`](../API.md) + OpenAPI 3.1 cobrem endpoints, erros, cache, rate limit e CORS. |
| DOC-03 | Fechado | [`DEPLOY.md`](../DEPLOY.md) cobre Neon/Render/Vercel, importação, deploy contínuo, smoke test, backup/restauração e runbook. |
| DOC-04 | Fechado | [`CONTENT.md`](../CONTENT.md) cobre formato, IDs determinísticos, validações e importação. |
| DOC-05 | Fechado | [`TESTING.md`](../TESTING.md) cobre estratégia, comandos, cobertura, fixtures, CI e lacunas. |
| DOC-06 | Fechado | [`SECURITY.md`](../SECURITY.md) + [`../SECURITY.md`](../../SECURITY.md) cobrem ameaça, controles, incidentes e divulgação. |
| DOC-07 | Fechado | [`README.md`](../README.md) é o índice central, com mapa, regras e comandos. |
| DOC-08 | Fechado | [`DEVELOPMENT.md`](../DEVELOPMENT.md) cobre Windows, macOS/Linux, Docker, reset e troubleshooting. |

---

## 14. Escalabilidade (`12-escalabilidade.md`)

| ID | Status | Evidência / decisão |
|---|---|---|
| ESC-09 | Fechado | [ADR-0021](../adr/0021-disciplinas-e-idiomas.md) decide disciplinas/idiomas como evolução por dados; o importador e o schema suportam novos subjects sem reescrever a aplicação. |

---

## 15. Aceitos e transferidos

### 15.1 Aceitos

| ID | P | Decisão | Gatilho para revisitar |
|---|---|---|---|
| ARQ-04 | P1 | Importação explícita no deploy (ADR-0016), com smoke test; sem import no startup. | Deploy automatizado ou aumento de frequência. |
| SEC-04 | P2 | Logs, `traceId` e health sem métricas/APM. | Múltiplas instâncias, SLA ou incidente sem diagnóstico. |
| DEP-04 | P2 | Pacotes desatualizados sem CVE; Dependabot semanal. | Advisory de segurança ou quebra de compatibilidade. |
| DEP-06 | P3 | Sem BOM/parent; dois POMs pequenos com enforcer. | Terceiro módulo Maven. |
| DEP-07 | P3 | Sem lockfile Java; versões fixadas + Dependabot/OSV. | Incidente de resolução ou build não reproduzível. |
| PERF-08 | P3 | Sem batch JDBC; importação medida em 768 ms. | Importação acima de poucos segundos. |
| CQ-10 | P3 | Prettier no frontend; backend sem Spotless (ADR-0010); 1 import curinga e stdout do CLI. | Revisão de estilo do backend. |

### 15.2 Transferidos

| ID | P | Destino | O que foi feito | O que falta |
|---|---|---|---|---|
| FUN-01 | P1 | Backlog de conteúdo | UI comunica ausência de prática, mostra contagem por skill e a métrica de cobertura; 28 questões em 8 de 16 skills. | Ampliar o banco de questões e cobrir as demais skills. |
| FUN-08 | P3 | Backlog de conteúdo | Template mínimo documentado em [`CONTENT.md`](../CONTENT.md); 426/434 lições uniformes. | Migrar as 8 lições de Fundamentos ou validar formalmente dois formatos no importador. |

---

## 16. Evidências executáveis

### 16.1 Fase 8 (14/12/2026)

| Comando | Resultado |
|---|---|
| `mvn -f backend/pom.xml verify` | 69 testes, 0 falhas; JaCoCo OK; SpotBugs 0 ocorrências |
| `mvn -f tools/content-importer/pom.xml verify` | 31 testes, 0 falhas; jar sombreado gerado |
| `npm --prefix frontend run typecheck` | OK |
| `npm --prefix frontend run lint` | OK |
| `npm --prefix frontend run format:check` | OK |
| `npm --prefix frontend run check:api` | OK; `api.generated.ts` sem diff |
| `npm --prefix frontend run test:coverage` | 8 arquivos, 44 testes; 78,53% statements, 72,06% branches, 77,18% functions, 79,69% lines |
| `npm --prefix frontend run build` | OK (Next.js 16.5.1, Turbopack) |
| `npm --prefix frontend audit` | 0 vulnerabilidades |
| `npm --prefix frontend run test:e2e` | 3/3 testes; catálogo importado (34 subjects, 434 skills, 434 lições, 28 questões) |
| `mvn -f tools/content-importer/pom.xml exec:java "-Dexec.args=--validate-only"` | OK; 34 subjects, 434 skills, 434 lições, 28 questões; checksum `e710721d…` |
| `git diff --check` | OK, sem erros de whitespace |

### 16.2 Evidências das fases anteriores

As Fases 2–7 registraram, no [`README.md`](README.md), os testes e medições que sustentam os fechamentos: 69 testes de backend, 31 do importador, 44 testes de frontend, E2E do fluxo principal, 7 statements do `/roadmap`, importação do catálogo em 768 ms e orçamento de bundle. Esta reexecução usou esses registros e repetiu os gates aplicáveis; não refez a auditoria dinâmica de carga, Lighthouse ou pentest.

---

## 17. Limitações desta reexecução

- **Docker:** indisponível neste ambiente. As imagens e o Compose são validados no CI (`docker compose config` + build das 3 imagens), não aqui.
- **CI remoto:** `gh` não está instalado e a API anônima do GitHub retorna 403; o resultado da execução do CI para este commit não foi verificado daqui.
- **Produção:** a reimportação no Neon e o deploy das Fases 6+7 são passos operacionais e não foram executados nesta sessão.
- **Auditoria dinâmica:** não houve teste de carga, Lighthouse, pentest ou simulação de restore. As conclusões são estáticas + testes automatizados.
- **Conteúdo:** a auditoria funcional mede a fonte Git; não valida a correção matemática de cada questão além do que os testes e a revisão editorial já cobrem.

---

## 18. Conclusão

As 12 auditorias foram reexecutadas contra a árvore atual. Os 89 achados estão classificados: 80 fechados, 7 aceitos com justificativa e 2 transferidos com destino. Não há P0 e não há P1 aberto sem decisão. As lacunas remanescentes são de **conteúdo** (questões e uniformização de 8 lições) e **operação** (reimport no Neon, deploy e validação do CI), não de engenharia das fases concluídas.

A Fase 8 pode ser encerrada; o que resta está registrado em [`ROADMAP.md`](../ROADMAP.md) como próximo passo fora do escopo das fases de remediação.
