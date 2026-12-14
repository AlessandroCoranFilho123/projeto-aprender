# Consolidação dos achados — Fase 0

| Campo | Valor |
|---|---|
| Data | 12/12/2026 |
| Baseline auditado | `master`, commit `49eec5a` |
| Fonte | 12 auditorias em `docs/auditorias/` |
| Tag de linha de base | `baseline-auditorias` (commit da Fase 0; código idêntico ao baseline auditado) |
| Artefato de controle | esta lista |

> **Status em 14/12/2026:** a reexecução da Fase 8 está em [`13-reexecucao-fase-8.md`](13-reexecucao-fase-8.md). Dos 89 achados, 80 estão fechados, 7 aceitos com justificativa e 2 transferidos com destino; não há P0 nem P1 aberto sem decisão. A tabela abaixo permanece como registro histórico da Fase 0.

## 1. Como ler

- **P0** — explorável agora ou perda de dados agora;
- **P1** — grave;
- **P2** — relevante;
- **P3** — cosmético.
- **Esforço:** `S` ≤ 1 dia; `M` 2–5 dias; `L` 1–2 semanas; `XL` > 2 semanas. É uma estimativa de ordem de grandeza, não um compromisso.
- **Causa-raiz:** `RC-01` a `RC-12`, detalhadas na seção 4.
- **Depende de:** achados que precisam estar resolvidos antes, ou decisões que precisam existir antes.
- **Fase:** fase do plano em `README.md`; valores como `3/4` indicam decisão na Fase 3 e implementação na Fase 4.

**Deduplicação:** quando um achado é sintoma do mesmo problema de outro, ele foi absorvido e aparece entre parênteses no ID principal. A seção 5 lista todas as absorções. A seção 7 mostra a rastreabilidade por auditoria para provar que nenhum ID foi perdido.

## 2. Resumo

| Severidade | Quantidade |
|---|---:|
| P0 confirmado | 0 |
| P1 | 22 |
| P2 | 40 |
| P3 | 27 |
| **Total único** | **89** |

O total bruto é 106 achados (101 achados numerados + 4 divergências documentais da auditoria 01 + 1 observação operacional da auditoria 04). Dezessete foram absorvidos por duplicidade, resultando em 89 itens únicos.

**P0:** nenhum achado foi confirmado como explorável agora ou como perda de dados imediata. O único candidato a P0 é `SEC-01`: se a API for exposta publicamente sem rate limiting, o abuso/DoS deixa de ser condicional e passa a ser explorável. Enquanto o uso for local/loopback, permanece P1. CVEs críticos ainda dependem da varredura da Fase 0/5; o frontend está limpo no `npm audit`, mas backend e importador não têm scan contínuo.

### Distribuição por causa-raiz

| RC | Causa-raiz | P1 | P2 | P3 | Total | Fase principal |
|---|---|---:|---:|---:|---:|---|
| RC-01 | Pipeline de conteúdo não é snapshot reconciliado, validado e publicado | 5 | 2 | 2 | 9 | 3 |
| RC-02 | Versionamento de questão ausente no contrato e no schema | 3 | 0 | 0 | 3 | 3/4 |
| RC-03 | Cardinalidades e semântica de domínio ambíguas | 1 | 2 | 1 | 4 | 3/4 |
| RC-04 | Contrato frontend/backend sem fonte de verdade e erros ambíguos | 0 | 4 | 1 | 5 | 3/6 |
| RC-05 | Consultas, paginação, cache e índices não escalam | 3 | 1 | 1 | 5 | 3/7 |
| RC-06 | Rede de testes e gate de qualidade ausentes | 4 | 3 | 4 | 11 | 0/2/5 |
| RC-07 | Schema e mapeamento JPA não são um contrato único | 0 | 1 | 1 | 2 | 4 |
| RC-08 | Dependências, build e infraestrutura não são reproduzíveis | 3 | 9 | 4 | 16 | 5 |
| RC-09 | Segurança e observabilidade para exposição pública incompletas | 2 | 3 | 2 | 7 | 1/5 |
| RC-10 | Frontend/UI com estado derivado, erros e acessibilidade inconsistentes | 0 | 12 | 4 | 16 | 6/7 |
| RC-11 | Conteúdo pedagógico sem cobertura de prática e uniformidade | 1 | 1 | 1 | 3 | 6 |
| RC-12 | Documentação desalinhada do estado real e sem guias operacionais | 0 | 2 | 6 | 8 | 8 |
| **Total** | | **22** | **40** | **27** | **89** | |

## 3. Lista consolidada

Ordenada por causa-raiz e, dentro dela, por severidade. IDs entre parênteses foram absorvidos.

| ID | Descrição curta | P | Causa-raiz | Depende de | Esforço | Fase |
|---|---|---|---|---|---|---|
| ARQ-02 (ESC-01) | Banco derivado não é reconciliado com o snapshot do Git; remoções e vínculos obsoletos permanecem. | P1 | RC-01 | ARQ-08, TST-02, DB-06 | XL | 3 |
| ARQ-04 | Release/inicialização não integra o importador; app pode abrir vazio ou desatualizado. | P1 | RC-01 | ARQ-02, INF-03 | M | 3 |
| CQ-02 | `ContentImporter` monolítico: parser, validação, SQL e relatório na mesma classe. | P1 | RC-01 | TST-02 | L | 6 |
| CQ-03 | `Validator` tem código morto e pode lançar `NullPointerException` para questão sem tipo. | P1 | RC-01 | TST-02 | S | 6 |
| INF-03 | Compose não tem job/serviço de importação; volume novo sobe sem conteúdo. | P1 | RC-01 | ARQ-04, INF-02 | M | 5 |
| ARQ-08 | Validação por pacote não garante unicidade e referências do catálogo completo. | P2 | RC-01 | TST-02 | M | 3 |
| DB-06 | Importação concorrente não tem lock lógico no banco. | P2 | RC-01 | ARQ-02 | S | 4 |
| DB-09 | Transação do importador sem rollback explícito nem log estruturado. | P3 | RC-01 | CQ-02 | S | 4 |
| PERF-08 | Importador grava item por item, sem batch JDBC. | P3 | RC-01 | CQ-02, PERF-09 | M | 7 |
| ARQ-01 | Versão da questão não atravessa importador, DTO, correção e histórico. | P1 | RC-02 | TST-03, ARQ-03 | L | 3 |
| DB-01 | Sem garantia de uma única `question_version.is_current = true` por questão. | P1 | RC-02 | ARQ-01, DB-03 | S | 4 |
| DB-02 | ID de `question_option` colide quando existirem versões futuras da mesma questão. | P1 | RC-02 | ARQ-01, DB-03 | M | 4 |
| ARQ-03 | Relação N:N `question_skill` é persistida e documentada, mas ignorada pela API. | P1 | RC-03 | TST-03 | L | 3 |
| ARQ-09 | Cardinalidade de lições contraditória; fallback posicional pode associar à skill errada. | P2 | RC-03 | — | M | 3 |
| DB-05 | Faltam constraints de domínio e unicidades lógicas no schema. | P2 | RC-03 | ARQ-03, ARQ-09, DB-03 | M | 4 |
| ESC-09 | Sem decisão de modularização para novas disciplinas e idiomas. | P3 | RC-03 | ARQ-03, ARQ-09 | M | 3/8 |
| ARQ-06 (UX-01) | Falhas de API viram conteúdo vazio ou lição sintética; erro e vazio são indistinguíveis. | P2 | RC-04 | ARQ-07, CQ-04 | M | 3 |
| ARQ-07 | Contratos TypeScript e Java são duplicados e já divergem; não há fonte de verdade. | P2 | RC-04 | — | L | 3 |
| CQ-04 | Backend engole falhas de gabarito e não tem política central de erro. | P2 | RC-04 | TST-03 | M | 6 |
| DOC-02 | Sem documentação de API, contrato de erro e limites de entrada. | P2 | RC-04 | ARQ-07 | M | 8 |
| SEC-07 | Frontend exibe mensagem técnica da API diretamente ao usuário. | P3 | RC-04 | ARQ-06, CQ-04 | S | 6 |
| ARQ-05 (PERF-01, PERF-07) | Fan-out HTTP, N+1 e descoberta de contexto por varredura de subjects. | P1 | RC-05 | TST-03, PERF-09 | L | 3/7 |
| PERF-02 | Prática baixa todas as questões da skill e só depois embaralha/corta no cliente. | P1 | RC-05 | ARQ-05, ARQ-07 | M | 7 |
| PERF-03 (ESC-05) | Todas as páginas de conteúdo são dinâmicas e todas as chamadas usam `no-store`. | P1 | RC-05 | ARQ-05, ARQ-04, PERF-09 | L | 7 |
| DB-04 | Índices não acompanham a forma real das consultas e relações reversas. | P2 | RC-05 | ARQ-03, ARQ-05, DB-05 | M | 4 |
| PERF-09 | Sem bundle analyzer, profiling ou orçamento de performance. | P3 | RC-05 | CQ-01 | S | 7 |
| CQ-01 (TST-01, INF-01, ESC-06) | CI/CD e gate de qualidade ausentes; lint quebrado, sem cobertura, scan ou validação de conteúdo. | P1 | RC-06 | — | L | 0/5 |
| TST-02 | Importador não tem nenhum teste. | P1 | RC-06 | CQ-01 | L | 2 |
| TST-03 | Correção de tentativa, equivalência numérica e versionamento não têm teste dedicado. | P1 | RC-06 | CQ-01 | L | 2 |
| DB-03 (TST-06) | Testes de schema/API usam H2, não PostgreSQL real. | P1 | RC-06 | CQ-01 | M | 2/4 |
| TST-04 | Sem E2E/Playwright do fluxo principal de estudo e prática. | P2 | RC-06 | CQ-01, TST-03 | L | 2/5 |
| TST-05 | Componentes de UI e estados de erro não são testados. | P2 | RC-06 | CQ-01, ARQ-06, CQ-07 | M | 6 |
| DOC-05 | Sem documentação de testes, cobertura e política de qualidade. | P2 | RC-06 | CQ-01 | S | 8 |
| CQ-09 | Imports `React` não usados e tipos gerados no escopo do typecheck. | P3 | RC-06 | CQ-01 | S | 6 |
| CQ-10 | Sem formatter ativo; imports curinga e logs por console no importador. | P3 | RC-06 | CQ-01 | S | 6 |
| TST-07 | Alguns testes usam `assert` nativo em vez de AssertJ. | P3 | RC-06 | CQ-01 | S | 6 |
| TST-08 | Sem testes de acessibilidade nem regressão visual. | P3 | RC-06 | CQ-01, UX-03 | M | 6 |
| DB-08 | `question_version.created_at` usa `TIMESTAMP` sem timezone. | P2 | RC-07 | DB-03 | M | 4 |
| DB-10 | Pequenas divergências entre tipos do schema e mapeamento JPA. | P3 | RC-07 | DB-03 | S | 4 |
| DEP-02 | Versionamento Maven inconsistente entre backend e importador. | P1 | RC-08 | — | M | 5 |
| DEP-03 | Sem enforcer de versão mínima de Maven/JDK. | P1 | RC-08 | — | S | 5 |
| INF-02 | Backend Docker copia JAR pré-compilado; build não é autossuficiente. | P1 | RC-08 | — | M | 5 |
| DEP-04 | Sete pacotes frontend desatualizados, sem CVE conhecido. | P2 | RC-08 | CQ-01 | M | 5 |
| DEP-05 | Dependências de teste divergem entre backend e importador. | P2 | RC-08 | DEP-02 | S | 5 |
| INF-04 | Sem resource limits, restart, read-only, `cap_drop` ou shutdown gracioso. | P2 | RC-08 | — | M | 5 |
| INF-05 | Imagens usam tags flutuantes, não digests. | P2 | RC-08 | — | S | 5 |
| INF-06 | Frontend sem healthcheck; backend sem probes/timeouts explícitos. | P2 | RC-08 | — | S | 5 |
| INF-07 | `stop-dev.bat` encerra por porta, sem identificar o processo. | P2 | RC-08 | — | S | 5 |
| DB-07 | `baseline-on-migrate=true` pode mascarar schema pré-existente. | P2 | RC-08 | DB-03, CQ-01 | S | 4/5 |
| PERF-06 | Pool JDBC e timeouts não estão configurados. | P2 | RC-08 | ARQ-05 | S | 5/7 |
| DB-OPS-01 | Sem snapshot/backup antes de migração destrutiva ou reconciliação. | P2 | RC-08 | DOC-03 | M | 5/8 |
| DEP-06 | Sem BOM/parent comum para tooling Maven. | P3 | RC-08 | DEP-02 | M | 5 |
| DEP-07 | Sem lockfile de dependências Java. | P3 | RC-08 | DEP-02 | M | 5 |
| INF-08 | Sem inventário e validação de variáveis de ambiente. | P3 | RC-08 | — | S | 5 |
| INF-09 | Sem arquivos de infraestrutura de produção. | P3 | RC-08 | DOC-03 | L | 5/8 |
| SEC-01 | API sem rate limiting/controle de abuso; vira P0 se exposta publicamente. | P1 | RC-09 | SEC-04 | M | 1/5 |
| SEC-03 (DEP-01) | Sem secret scanning nem varredura de dependências no backend/importador. | P1 | RC-09 | CQ-01 | M | 5 |
| SEC-02 | Sem CSP e HSTS para a implantação pública planejada. | P2 | RC-09 | — | M | 5 |
| SEC-04 (ESC-08) | Sem logs, métricas e eventos orientados a segurança/observabilidade. | P2 | RC-09 | CQ-01 | M | 5 |
| DOC-06 | Sem documentação de segurança, observabilidade e resposta a incidentes. | P2 | RC-09 | SEC-01, SEC-03, SEC-04 | M | 8 |
| SEC-05 | YAML do conteúdo usa loader padrão, sem limites ou schema explícito. | P3 | RC-09 | CQ-02 | S | 5 |
| SEC-06 | SQL de criação do banco local concatena nome, embora constante. | P3 | RC-09 | — | S | 5 |
| CQ-05 | Regras de progresso, agrupamento por disciplina e limiares duplicados. | P2 | RC-10 | — | M | 6 |
| CQ-06 | Componentes grandes derivam estruturas no render. | P2 | RC-10 | CQ-05, PERF-04 | M | 6 |
| CQ-07 | Dados do `localStorage` são convertidos sem validação estrutural. | P2 | RC-10 | ARQ-01 | M | 6 |
| CQ-08 | Renderer próprio de Markdown/LaTeX sem testes dedicados de parser. | P2 | RC-10 | TST-05 | M | 6 |
| FUN-02 | Rota de disciplina não ordena temas por `orderIndex`. | P2 | RC-10 | — | S | 6 |
| FUN-03 | Skill inexistente em lição/prática não gera 404 claro. | P2 | RC-10 | ARQ-06, ARQ-07 | S | 6 |
| FUN-04 (UX-05) | “Encerrar sem salvar” é impreciso e pode não sair da sessão ativa. | P2 | RC-10 | UX-02 | S | 6 |
| FUN-05 | Dashboard usa rótulos mais fortes que os dados exibidos. | P2 | RC-10 | CQ-05 | S | 6 |
| PERF-04 | Agregações de progresso são recalculadas com varreduras repetidas no render. | P2 | RC-10 | CQ-05 | M | 7 |
| PERF-05 | KaTeX/fontes carregados globalmente e Markdown reprocessado sem memoização. | P2 | RC-10 | PERF-09 | M | 7 |
| UX-02 | Feedback de progresso local não é uniforme entre as telas. | P2 | RC-10 | — | S | 7 |
| UX-03 | Acessibilidade não cobre tabela de histórico, cards grandes e dados do gráfico. | P2 | RC-10 | — | M | 7 |
| FUN-06 | Rota de questão individual é inalcançável e não valida o ID. | P3 | RC-10 | FUN-03 | S | 6 |
| FUN-07 | Histórico de sessões pode divergir do histórico de tentativas. | P3 | RC-10 | FUN-04, UX-02 | S | 6 |
| UX-04 | Layout pode ficar longo e repetitivo com catálogo grande. | P3 | RC-10 | FUN-01, ARQ-05 | M | 7 |
| UX-06 | Sem design tokens centralizados para cores, status e espaçamento. | P3 | RC-10 | CQ-05 | M | 7 |
| FUN-01 (ESC-03) | Apenas 28 questões para 434 skills; 426 skills sem prática. | P1 | RC-11 | — | XL | 6+ |
| DOC-04 | Sem documentação do importador e do formato de conteúdo. | P2 | RC-11 | ARQ-02, ARQ-08 | M | 8 |
| FUN-08 | Estrutura das lições não é uniforme entre os temas. | P3 | RC-11 | DOC-04 | M | 6 |
| DOC-01 | Documentação aspiracional descreve ferramentas e fluxos não implementados. | P2 | RC-12 | ARQ-02, ARQ-04 | S | 8 |
| DOC-03 | Sem guia de operação, deploy e runbook. | P2 | RC-12 | INF-02, INF-03 | M | 8 |
| ARQ-DIV-01 | `ARCHITECTURE.md` atribui escrita/importação de conteúdo ao backend. | P3 | RC-12 | ARQ-02, ARQ-04 | S | 8 |
| ARQ-DIV-02 | ADR-0005 descreve Next apenas como cliente, sem SSR. | P3 | RC-12 | — | S | 8 |
| ARQ-DIV-03 | `DATABASE.md` descreve hierarquia `subject → topic → module → subtopic` inexistente. | P3 | RC-12 | ARQ-09 | S | 8 |
| ARQ-DIV-04 | Diagrama mermaid diz que repositories persistem entidades de domínio. | P3 | RC-12 | — | S | 8 |
| DOC-07 | Sem índice central de documentação. | P3 | RC-12 | — | S | 8 |
| DOC-08 | Sem guia multiplataforma de desenvolvimento local. | P3 | RC-12 | — | S | 8 |

## 4. Causas-raiz

### RC-01 — Pipeline de conteúdo não é snapshot reconciliado, validado e publicado

O importador faz upsert por pacote, mas não publica o catálogo como um snapshot: não remove conteúdo ausente, não valida IDs globalmente, não serializa execuções, não tem rollback/log estruturado e não é uma etapa obrigatória do release. A ausência de testes e o monólito do importador são parte da mesma causa: o componente que protege a fonte de verdade não tem rede de proteção.

Achados: `ARQ-02`, `ARQ-04`, `ARQ-08`, `CQ-02`, `CQ-03`, `DB-06`, `DB-09`, `INF-03`, `PERF-08`.

Tratamento: decidir o modelo de publicação na Fase 3; implementar validação/reconciliação/lock/rollback na Fase 3–4; refatorar o importador na Fase 6, depois dos testes da Fase 2.

### RC-02 — Versionamento de questão ausente no contrato e no schema

A identidade da versão não faz parte do contrato: o importador sobrescreve a versão 1, o DTO não expõe a versão, a tentativa não envia a versão e o schema não garante uma única versão corrente. `DB-02` é consequência direta: o ID da opção é derivado sem a versão, então versões futuras colidiriam.

Achados: `ARQ-01`, `DB-01`, `DB-02`.

Tratamento: decidir o contrato na Fase 3; criar índice único parcial, correção por versão e IDs versionados na Fase 4; registrar a versão no progresso local na Fase 6.

### RC-03 — Cardinalidades e semântica de domínio ambíguas

Documentação, schema, importador e API divergem: `question_skill` é N:N no DER, mas a API usa apenas `Question.skillId`; o schema permite várias lições por skill, mas o importador usa `lesson::<skillId>` e o service devolve só a primeira. Faltam constraints para fechar os valores permitidos.

Achados: `ARQ-03`, `ARQ-09`, `DB-05`, `ESC-09`.

Tratamento: escolher a semântica na Fase 3, impor no schema na Fase 4 e refletir na API/frontend na Fase 6.

### RC-04 — Contrato frontend/backend sem fonte de verdade e erros ambíguos

Os tipos TypeScript e Java são escritos à mão e já divergem; não há OpenAPI nem testes de contrato. O cliente HTTP transforma falha em lista vazia/lição sintética, o backend engole falha de gabarito e cada service trata erro localmente. O usuário final vê mensagem técnica ou “conteúdo indisponível” quando o correto seria erro.

Achados: `ARQ-06`, `ARQ-07`, `CQ-04`, `SEC-07`, `DOC-02`.

Tratamento: definir contrato e política de erro na Fase 3; implementar `@RestControllerAdvice`, tipos e mensagens na Fase 6; documentar em `docs/API.md`/OpenAPI na Fase 8.

### RC-05 — Consultas, paginação, cache e índices não escalam

As consultas são orientadas a itens e telas, não a casos de uso: o painel faz fan-out por subject, o roadmap faz N+1 de pré-requisitos, a listagem faz N+1 de versões/opções, a prática baixa todas as questões e o conteúdo é sempre dinâmico com `no-store`. Os índices atuais não acompanham essa forma.

Achados: `ARQ-05`, `PERF-02`, `PERF-03`, `DB-04`, `PERF-09`.

Tratamento: decidir endpoints agregados/paginação/cache na Fase 3; criar índices estruturais na Fase 4; medir e implementar na Fase 7.

### RC-06 — Rede de testes e gate de qualidade ausentes

Não há CI, o lint está quebrado, a cobertura do backend é baixa, o importador não tem testes e as regras centrais de correção/versionamento não são exercitadas. Várias “lacunas” de outras auditorias são sintomas desta: sem rede de proteção, qualquer refatoração é cega.

Achados: `CQ-01`, `TST-02`, `TST-03`, `DB-03`, `TST-04`, `TST-05`, `DOC-05`, `CQ-09`, `CQ-10`, `TST-07`, `TST-08`.

Tratamento: CI mínima na Fase 0; testes críticos e PostgreSQL real na Fase 2; gate completo, lint, cobertura, scan e E2E na Fase 5; ampliação na Fase 6.

### RC-07 — Schema e mapeamento JPA não são um contrato único

O schema usa `TIMESTAMP` sem timezone e o mapeamento JPA tem pequenas divergências de tipo e representação (por exemplo, `parent_id` escalar e relação ao mesmo tempo). Não há falha atual, mas o banco deixa de ser a última barreira de integridade.

Achados: `DB-08`, `DB-10`.

Tratamento: migrações aditivas e alinhamento de entidades na Fase 4.

### RC-08 — Dependências, build e infraestrutura não são reproduzíveis

Backend e importador são POMs independentes, sem parent/BOM/enforcer, com versões divergentes de driver, H2, Jackson e JUnit. O build Docker do backend depende de um JAR gerado fora do container; o Compose não importa conteúdo; as imagens usam tags flutuantes; faltam limits, healthchecks, probes, inventário de variáveis e infraestrutura de produção.

Achados: `DEP-02`, `DEP-03`, `DEP-04`, `DEP-05`, `DEP-06`, `DEP-07`, `INF-02`, `INF-04`, `INF-05`, `INF-06`, `INF-07`, `INF-08`, `INF-09`, `DB-07`, `PERF-06`, `DB-OPS-01`.

Tratamento: alinhar versões/enforcer/BOM e migrar Docker para multi-stage na Fase 5; completar healthchecks, limits, digests, scripts, variáveis e infraestrutura de produção na Fase 5; documentar operação na Fase 8.

### RC-09 — Segurança e observabilidade para exposição pública incompletas

A v1 foi desenhada para uso local: não há rate limiting, CSP/HSTS, secret scanning, varredura Maven, logs/métricas de segurança ou hardening completo de containers. A superfície atual é pequena e não há dado pessoal, mas a postura ainda não sustenta exposição pública.

Achados: `SEC-01`, `SEC-02`, `SEC-03`, `SEC-04`, `SEC-05`, `SEC-06`, `DOC-06`.

Tratamento: `SEC-01` antecipa para a Fase 1 apenas se houver exposição pública iminente/P0; o restante entra na Fase 5, com documentação na Fase 8.

### RC-10 — Frontend/UI com estado derivado, erros e acessibilidade inconsistentes

O frontend concentra regras de domínio em componentes grandes, recalcula agregações no render, engole erros de API, não valida o `localStorage` e repete limiares de status. Disso decorrem inconsistência de “dominado”, feedback de salvamento, microcopy, acessibilidade, rotas sem 404 e peso de KaTeX/fontes.

Achados: `CQ-05`, `CQ-06`, `CQ-07`, `CQ-08`, `FUN-02`, `FUN-03`, `FUN-04`, `FUN-05`, `PERF-04`, `PERF-05`, `UX-02`, `UX-03`, `FUN-06`, `FUN-07`, `UX-04`, `UX-06`.

Tratamento: centralizar regras e validar storage na Fase 6; corrigir comportamento e acessibilidade na Fase 6; medir e otimizar assets/render na Fase 7.

### RC-11 — Conteúdo pedagógico sem cobertura de prática e uniformidade

O conteúdo teórico cobre 434 skills, mas apenas 8 têm questões (28 no total). O template de lição também não é uniforme. Não é um bug de código: é uma lacuna de produto e de processo de conteúdo, e precisa de métrica/gate para não crescer em desequilíbrio.

Achados: `FUN-01`, `DOC-04`, `FUN-08`.

Tratamento: comunicar/limitar “Praticar” e medir cobertura na Fase 6; documentar o schema de conteúdo na Fase 8. A produção de questões é contínua e não bloqueia as demais fases.

### RC-12 — Documentação desalinhada do estado real e sem guias operacionais

A documentação mistura estado real e aspiracional: cita Spotless/SpotBugs/Testcontainers/Playwright/CI como se estivessem ativos, descreve fluxos que não existem e não cobre API, operação, segurança, testes e desenvolvimento multiplataforma. As divergências da auditoria 01 são sintomas da mesma falta de sincronização.

Achados: `DOC-01`, `DOC-03`, `ARQ-DIV-01`, `ARQ-DIV-02`, `ARQ-DIV-03`, `ARQ-DIV-04`, `DOC-07`, `DOC-08`.

Tratamento: atualizar a documentação na Fase 8, depois que arquitetura, banco, segurança e comportamento estiverem estáveis; manter os documentos técnicos específicos (`DOC-02`, `DOC-04`, `DOC-05`, `DOC-06`) junto das respectivas fases.

## 5. Duplicados absorvidos

| ID absorvido | Absorvido por | Motivo |
|---|---|---|
| ESC-01 | ARQ-02 | Mesma ausência de reconciliação global do catálogo. |
| PERF-01 | ARQ-05 | Mesmo fan-out HTTP/N+1; ARQ-05 é a decisão arquitetural, PERF-01 é a medição estática. |
| PERF-07 | ARQ-05 | Descoberta de contexto por varredura é uma forma do mesmo fan-out. |
| UX-01 | ARQ-06 | Sintoma de UI da mesma falha de contrato que transforma erro em vazio. |
| TST-01 | CQ-01 | Cobertura sem gate é parte da ausência de gate de qualidade. |
| INF-01 | CQ-01 | CI/CD ausente é a mesma causa da ausência de gate. |
| ESC-06 | CQ-01 | Mesma ausência de CI/cobertura para equipe. |
| TST-06 | DB-03 | Mesma lacuna de testes em H2 em vez de PostgreSQL real. |
| ESC-03 | FUN-01 | Mesma lacuna de cobertura de prática no catálogo. |
| UX-05 | FUN-04 | Mesma microcopy de encerramento/salvamento. |
| ESC-05 | PERF-03 | Mesma estratégia de páginas dinâmicas + `no-store`. |
| DEP-01 | SEC-03 | Mesmo scanning contínuo de dependências. |
| ESC-08 | SEC-04 | Mesma ausência de observabilidade/logs/métricas. |
| ESC-02 | ARQ-07, ARQ-05, PERF-03 | Contrato/versionamento em ARQ-07; paginação em ARQ-05; cache em PERF-03. |
| ESC-04 | DB-01, DB-04, DB-05 | Versão corrente em DB-01; índices em DB-04; constraints em DB-05. |
| ESC-07 | CQ-02, CQ-05, CQ-08, ARQ-07 | Acoplamento/repetição distribuído entre importador, progresso, Markdown e contrato. |
| ESC-10 | SEC-03, CQ-01 | Automação de dependências e CI cobertas por SEC-03/CQ-01. |

## 6. Caminho crítico e bloqueios

1. **Fase 1:** não há P0 confirmado. Se a API for exposta publicamente antes do rate limiting, `SEC-01` vira P0 e interrompe o plano.
2. **Fase 2:** `CQ-01` (CI mínima) é pré-requisito de `TST-02`, `TST-03` e `DB-03`. Sem esses três, as decisões de arquitetura e banco ficam sem prova.
3. **Fase 3:** `ARQ-03` (semântica N:N) e `ARQ-01` (versionamento) precisam ser decididos antes de `DB-01`, `DB-02` e `DB-05`. `ARQ-02`/`ARQ-08` precisam ser decididos antes de `DB-06` e da implementação de `ARQ-04`.
4. **Fase 4:** `DB-03` (PostgreSQL real) valida `DB-01`, `DB-02`, `DB-05`, `DB-08` e `DB-10`. `DB-04` depende da semântica de `ARQ-03` e da forma de consulta definida em `ARQ-05`.
5. **Fase 5:** `CQ-01` (gate completo) habilita `SEC-03`/`DEP-01`, cobertura e scan. `INF-03` depende de `ARQ-04`. As subfases de segurança, dependências e infraestrutura são independentes entre si.
6. **Fase 6:** `CQ-02`/`CQ-03` dependem de `TST-02`; `CQ-04` depende de `TST-03`; `CQ-07` depende de `ARQ-01`; `CQ-05` deve ser centralizado antes de `CQ-06`/`PERF-04`/`UX-06`.
7. **Fase 7:** `ARQ-05`/`PERF-02`/`PERF-03` dependem de `ARQ-07` e de medição (`PERF-09`); `PERF-05` também depende de `PERF-09`. `UX-03`/`TST-08` devem ser tratados juntos.
8. **Fase 8:** `DOC-01`/`ARQ-DIV-01` dependem de `ARQ-02`/`ARQ-04`; `DOC-03`/`INF-09`/`DB-OPS-01` dependem de `INF-02`/`INF-03`; a reauditoria usa a tag `baseline-auditorias`.

## 7. Rastreabilidade por auditoria

| Auditoria | Achados originais | Absorvidos | Itens únicos no consolidado |
|---|---:|---:|---:|
| 01 Arquitetura | 13 (9 + 4 divergências) | 0 | 13 |
| 02 Código | 10 | 0 | 10 |
| 03 Segurança | 7 | 0 | 7 |
| 04 Banco de dados | 11 (10 + 1 observação) | 0 | 11 |
| 05 Desempenho | 9 | 2 (`PERF-01`, `PERF-07`) | 7 |
| 06 Testes | 8 | 2 (`TST-01`, `TST-06`) | 6 |
| 07 Funcional | 8 | 0 | 8 |
| 08 Dependências | 7 | 1 (`DEP-01`) | 6 |
| 09 Infraestrutura | 9 | 1 (`INF-01`) | 8 |
| 10 UI/UX | 6 | 2 (`UX-01`, `UX-05`) | 4 |
| 11 Documentação | 8 | 0 | 8 |
| 12 Escalabilidade | 10 | 9 (`ESC-01` a `ESC-08`, `ESC-10`) | 1 |
| **Total** | **106** | **17** | **89** |

## 8. Critérios de conclusão da Fase 0

- [x] Lista única consolidada com ID, descrição, severidade, causa-raiz, dependências e esforço.
- [x] Deduplicação e agrupamento por causa-raiz.
- [x] CI mínima com build e testes existentes.
- [x] Tag `baseline-auditorias` (aplicada ao commit da Fase 0).
- [x] Verificação local dos comandos da CI.
- [x] `README.md` atualizado com o link desta consolidação e o status da fase.

### Verificação local da CI — 12/12/2026

| Módulo | Comando | Resultado |
|---|---|---|
| Backend | `mvn -B -f backend/pom.xml test` | 8 testes, 0 falhas |
| Importador | `mvn -B -f tools/content-importer/pom.xml test` | build ok; nenhum teste existente (`TST-02`) |
| Frontend | `npm ci` | 485 pacotes, 0 vulnerabilidades |
| Frontend | `npm run typecheck` | ok |
| Frontend | `npm test` | 2 arquivos, 7 testes, 0 falhas |
| Frontend | `npm run build` | build de produção ok (Next.js 16.5.1) |
| Frontend | `npm audit --audit-level=high` | 0 vulnerabilidades |
| CI remota | run #1 | backend, importador e frontend verdes |

A CI remota passou no run #1 (commit `4bfd489`), com os três jobs verdes. O workflow foi atualizado para `actions/setup-java@v5` em commit de acompanhamento para eliminar os avisos de depreciação.
