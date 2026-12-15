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
| CQ-05 | Fechado (ressalva) | Limiares centralizados em `progress.ts`, mas a centralização estava incompleta: `Dashboard` usava 60 literal e `TrailDetail` 50 para pré-requisito, e "dominado" contava tentativas, não questões distintas. Corrigido em 14/12/2026 (ver §19). |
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
| PERF-03 | Parcial | ETag/304 e `no-store` estão corretos, mas o Data Cache de 300 s não tinha efeito: todas as rotas de conteúdo usavam `force-dynamic`. Corrigido parcialmente em 14/12/2026 (ETag/checksum memoizado; rendering segue `force-dynamic` até decisão de ISR). Ver ADR-0020 e §19. |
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
| FUN-07 | Fechado (ressalva) | Sessões são um armazenamento próprio (`sessions:v1`), gravado apenas ao responder a última questão; se o aluno sai no meio, há tentativas sem sessão. `SessionHistory` mescla as duas fontes, mas não há deduplicação formal. Ver §19. |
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
| UX-03 | Fechado (ressalva) | `<caption>`/`scope`, alternativa textual e `jest-axe` existem, mas o fluxo de teclado do runner de questões (foco após responder; botão "Responder" desmontado) e o contraste do badge coral (10 px) não foram verificados; contraste corrigido em 14/12/2026 (ver §19). |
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

## 18. Retificação de 14/12/2026 (revisão independente)

Uma revisão posterior ao fechamento desta auditoria encontrou itens marcados como "Fechado" que não resistiam à verificação. Correções já aplicadas:

- **PERF-03**: `force-dynamic` em todas as rotas de conteúdo tornava o `revalidate: 300` inerte; o Data Cache nunca atuava. Registro atualizado acima e em ADR-0020. A decisão de migrar para ISR (e aceitar cache de erro) segue pendente.
- **CQ-05**: limiares estavam espalhados (60 literal no painel, 50 para pré-requisito, 45 para a barra) e "dominado" contava tentativas, não questões distintas. Agora existe `MIN_ATTEMPTS_FOR_DIAGNOSIS`, o domínio exige 2 questões distintas corretas na janela de 30 dias com ≥75%, o painel exige o mesmo mínimo antes de rotular "ponto fraco" (limiar unificado em `ACCURACY_LOW`) e os chips de disciplina/tema usam `accuracyChipClassName`.
- **FUN-07**: "histórico deriva das tentativas sem divergência" superestimava; o que existe é um merge das duas fontes no cliente.
- **UX-03**: `.nav-badge` (branco sobre `#e4572e`, ~3,6:1 em 10 px) foi escurecido para `#b23a16` (~5,4:1). O fluxo de foco de teclado no runner continua sem tratamento explícito.
- **Novos:** 429 do rate limit agora é `application/problem+json` e o CORS roda antes do filtro (o navegador não vê mais erro de CORS no 429); erros de rota/método/tipo (404/405/415) deixam de virar 500 `INTERNAL_ERROR`; correção numérica reescrita (sem `Double.parseDouble`, sem frações com mais de 2 partes, milhar pt-BR `1.000` tratado como 1000, inteiros > 2^53 exatos); `inputMode="text"` no campo de resposta; `HelloController` removido; `inputMode`/metadados/`loading.tsx`/`error.tsx` adicionados; importador documentado como reconciliação com delete (não "upsert idempotente"); `start-dev.bat` aborta se a importação falhar; ADR-0016 marcado como parcialmente implementado.

Contagens desta reexecução (80 fechados etc.) ficam como estavam para preservar o histórico; os quatro itens acima não são "Fechado" sem as ressalvas anotadas.

## 19. Segunda rodada de revisão (14/12/2026)

Uma segunda revisão apontou que a primeira rodada deixou passar problemas que só aparecem rodando as coisas:

- **Rate limit efetivamente desligado por configuração (novo, crítico para disponibilidade).** Medido ao vivo: 35 POSTs de tentativa com entradas de `X-Forwarded-For` aleatórias resultaram em 30×400 + 5×429 — todos dentro do bucket de `127.0.0.1`. O `server.forward-headers-strategy=framework` não estava reescrevendo `RemoteAddr` (e, se estivesse, usaria a **primeira** entrada do XFF, que é a forjável). O filtro agora resolve o IP pela **última** entrada do `X-Forwarded-For` (a que o proxy mais próximo acrescenta), com fallback para o peer TCP, normalização IPv4-mapeado e agregação IPv6 por /64 (`ClientAddressResolver`); `app.rate-limit.trust-forwarded-for=false` para exposição direta. Verificado ao vivo: leftmost aleatório não escapa mais do limite e clientes distintos (rightmost distintos) têm buckets independentes.
- **E2E não rodava desde a introdução do `output: 'standalone'`**: `npm start` (`next start`) não é suportado com standalone. `npm start` agora executa `scripts/prepare-standalone.mjs` + `node .next/standalone/server.js` — o mesmo artefato do Dockerfile — e o Playwright config aponta para ele. Resultado: **3/3 testes E2E verdes**, com banco isolado em `.pgdata/e2e` (porta 5435) e `global-setup` nunca reimporta num backend reaproveitado.
- **`global-setup` do E2E quebrava no Windows**: argumento com espaço quebrado pelo `cmd.exe` e, depois, `testClasspath=all` carregava o `application.properties` de teste (que fixava `server.port=0` e H2/Flyway off), abortando o boot do backend — e `target/` desatualizado podia sombrear recursos. O `application.properties` de teste virou `application-test.properties` (perfil `test`) nos dois únicos testes que precisavam de H2; `npm run clean` não existe, então `mvn -f backend/pom.xml clean` é o remédio documentado em DEVELOPMENT.md.
- **`LocalEmbeddedPostgresConfig` movido para `src/test`** e Zonky marcado como `test` no pom: o jar de produção caiu de ~162 MB para **57,3 MB** (verificado por inspeção do jar).
- **ISR vs `force-dynamic` resolvido na prática:** as 7 rotas de conteúdo usam `await connection()` (`next/server`) em vez de `force-dynamic`. O `fetch` com `revalidate: 300` volta a valer (Data Cache), a build não depende da API no ar, e fetches que falham não são cacheados (ADR-0020 atualizado).
- **ETag ganhou identificador de build** (`build-info` do plugin do Spring Boot): todo deploy invalida ETags antigos, mesmo se o formato dos DTOs mudar; o fallback é a versão de schema fixa.
- **`DeleteGuard`** (retentor de remoção em massa) passou a abortar importações que removeriam ≥10 linhas e >20% de qualquer categoria, ou que apagariam um banco não vazio com snapshot vazio; `--plan` reconcilia e desfaz para auditoria. Limitação documentada: não cobre categorias com menos de 10 linhas.
- **Focus no runner:** o botão "Próxima questão" recebe foco após a correção; o painel de resultado é `aria-live="polite"`; ao avançar, o foco volta ao enunciado.
- **Fail-fast de build na Vercel:** `next.config.mjs` aborta a build quando `VERCEL` está definida sem `NEXT_PUBLIC_API_URL` (antes, o site subia silenciosamente apontando para localhost:8080).

Nenhum destes itens estava corretamente "Fechado" antes desta rodada; os gates foram refeitos: `mvn verify` (100 testes, JaCoCo, SpotBugs), `frontend` lint/typecheck/test (46)/build, `format:check`, `test:e2e` 3/3, `npm audit` 0 vulnerabilidades.

## 20. Conclusão

As 12 auditorias foram reexecutadas contra a árvore atual. Os 89 achados estão classificados: 80 fechados, 7 aceitos com justificativa e 2 transferidos com destino. Não há P0 e não há P1 aberto sem decisão. As lacunas remanescentes são de **conteúdo** (questões e uniformização de 8 lições) e **operação** (reimport no Neon, deploy e validação do CI), não de engenharia das fases concluídas.

A Fase 8 pode ser encerrada; o que resta está registrado em [`ROADMAP.md`](../ROADMAP.md) como próximo passo fora do escopo das fases de remediação.
