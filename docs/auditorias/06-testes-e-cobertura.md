# Auditoria 06 — Testes e Cobertura

## 1. Identificação e resultado executivo

| Campo | Valor |
|---|---|
| Data | 11/12/2026 |
| Baseline | branch `master`, commit `49eec5a` |
| Técnica | Execução das suítes existentes, medição de cobertura backend com JaCoCo, revisão dos testes e mapeamento de lacunas |
| Resultado | **As suítes atuais passam, mas a rede de proteção é insuficiente para o sistema** |
| Achados | 3 altos, 3 médios e 2 baixos |
| Cobertura backend medida | 41,2% de linhas e 9,1% de ramos |
| Cobertura frontend/importador | não medida; frontend sem dependência de cobertura e importador sem testes |
| Testes executados | 15 no total: 8 backend, 7 frontend, 0 importador |

Os testes atuais são um bom começo, mas não protegem as regras mais críticas: correção de tentativa, equivalência numérica, versão da questão, validação do importador, interação do usuário e comportamento em erro. A cobertura medida no backend é baixa e os ramos são quase totalmente não exercidos. Sem CI e sem threshold, essas lacunas podem crescer sem alerta.

### Sumário priorizado

| ID | Severidade | Achado |
|---|---|---|
| TST-01 | **Alta** | Cobertura backend é baixa e não há gate de cobertura configurado |
| TST-02 | **Alta** | Importador não tem nenhum teste |
| TST-03 | **Alta** | Regras centrais de correção e versionamento não são testadas |
| TST-04 | **Média-alta** | Não há E2E nem Playwright, apesar de documentado |
| TST-05 | **Média** | Principais componentes de UI e estados de erro não são testados |
| TST-06 | **Média** | Testes de schema/API dependem de H2, não do PostgreSQL alvo |
| TST-07 | **Baixa** | Alguns testes usam `assert` nativo em vez de biblioteca de asserção |
| TST-08 | **Baixa** | Não há testes de acessibilidade nem de regressão visual |

## 2. Suítes executadas

| Comando | Resultado |
|---|---|
| `mvn -f backend/pom.xml test` | **Aprovado**; 8 testes, 0 falhas, 0 erros |
| `mvn -f tools/content-importer/pom.xml test` | **Aprovado, sem nenhum teste** |
| `npm --prefix frontend test` | **Aprovado**; 2 arquivos, 7 testes |
| `npm --prefix frontend test -- --coverage` | **Falhou**; falta `@vitest/coverage-v8` |
| `mvn -f backend/pom.xml org.jacoco:jacoco-maven-plugin:0.8.12:prepare-agent test org.jacoco:jacoco-maven-plugin:0.8.12:report` | **Aprovado**; relatório gerado |

Observação ambiental: a execução usou JDK 25.0.3, e o agente JaCoCo 0.8.12 emitiu avisos de classes não suportadas. O relatório ainda foi gerado com sucesso. Isso reforça a necessidade de padronizar JDK 21 em CI e/ou atualizar o plugin de cobertura.

## 3. Cobertura backend medida

| Métrica | Cobertura |
|---|---:|
| Instruções | 35,8% |
| Ramos | 9,1% |
| Linhas | 41,2% |
| Complexidade | 25,9% |
| Métodos | 30,0% |
| Classes tocadas | 67,9% |

Classes mais relevantes:

| Classe | Linhas cobertas | Linhas perdidas | Cobertura de linha |
|---|---:|---:|---:|
| `QuestionService` | 25 | 67 | 27,3% |
| `SkillService` | 43 | 2 | 95,6% |
| `LessonService` | 3 | 10 | 23,1% |
| `QuestionController` | 4 | 4 | 50,0% |
| `LessonController` | 3 | 1 | 75,0% |
| `SkillController` | 4 | 1 | 80,0% |
| `WebConfig` | 9 | 0 | 100% |
| `LocalEmbeddedPostgresConfig` | 0 | 19 | 0% |
| `SkillDTO` | 28 | 4 | 87,5% |
| `QuestionDTO` | 14 | 7 | 66,7% |

Domínio tem cobertura baixa, mas parte disso é código de acesso/mapeamento. O problema prioritário não é “cobrir getters”; é que `QuestionService`, responsável pela correção, tem apenas 27,3% de linhas e nenhuma suíte dedicada aos ramos de `multiple_choice`, `true_false`, `numeric` e erro.

## 4. O que os testes atuais realmente garantem

### Backend

| Teste | Garantia atual |
|---|---|
| `ApplicationContextTest.contextLoads` | Contexto Spring sobe sem perfil explícito |
| `SchemaLoadTest.contextLoads` | Flyway executa V1 e entidades JPA validam em H2 `MODE=PostgreSQL` |
| `ContentApiIntegrationTest.contextLoadsWithSchema` | Repositórios são injetados com schema |
| `ContentApiIntegrationTest.skillAndLessonCrud` | Persistir subject, skill e lição funciona em repositório |
| `ContentApiIntegrationTest.questionAndCorrectionData` | Persistir questão/versão/opção e consultar listagem/contagens funciona |
| `QuestionApiIntegrationTest.filtersQuestionsByDifficultyAndExposesDifficultyCounts` | API filtra por dificuldade e expõe contagens por skill |
| `HelloControllerTest.helloReturnsMessage` | `/api/hello` retorna mensagem |
| `HelloControllerTest.healthReturnsUp` | `/api/health` retorna `UP` |

### Frontend

| Teste | Garantia atual |
|---|---|
| `PracticeLauncher` agrupa disciplinas | Duas disciplinas com três subjects geram duas opções, sem duplicar rótulo |
| `PracticeLauncher` ordem inicial | O primeiro tema respeita `orderIndex`, não ordem da API |
| `PracticeLauncher` filtro de dificuldade | `listQuestions` recebe dificuldade escolhida |
| `progress.accuracyOf` | Calcula percentual arredondado e retorna `null` para vazio |
| `progress.attemptsForSkill` | Filtra tentativas por habilidade |
| `progress.masteredSkillIds` | Domínio exige ao menos 2 tentativas e 75% |
| `progress.attemptsByDay` | Gera 7 dias e soma contagens |

### Importador

Nenhum teste. O comando de teste compila e não encontra fontes de teste.

## 5. Achados detalhados

### TST-01 — Cobertura backend é baixa e não há gate configurado

**Severidade: alta. Tipo: falta de salvaguarda.**

#### Evidências

- `backend/pom.xml:71-78` não declara JaCoCo nem threshold.
- Medição pontual com JaCoCo resultou em **41,2% de linhas** e **9,1% de ramos**.
- A cobertura frontend não está configurada; `npm --prefix frontend test -- --coverage` falha por falta de `@vitest/coverage-v8`.
- Não há CI para executar testes/cobertura (`docs/CONTRIBUTING.md:43-49`).
- Não existe política de cobertura mínima no README/ADR, apesar de o prompt inicial prever cobertura mínima para regras de negócio.

#### Impacto

Regressões em correção, listagem, validação e schema podem passar despercebidas. A ausência de gate também permite que a cobertura caia a cada nova feature.

#### Recomendação

1. Adicionar JaCoCo ao backend com relatório e threshold inicial realista.
2. Adicionar `@vitest/coverage-v8` ao frontend e script `test:coverage`.
3. Definir metas por área, por exemplo 80% para `service` e 70% global no backend, aumentando gradualmente.
4. Excluir apenas código gerado/boilerplate, não services.
5. Publicar relatório de cobertura no CI e falhar PRs abaixo do threshold.

#### Critério de aceite

CI gera cobertura backend/frontend e bloqueia queda abaixo da meta declarada.

---

### TST-02 — Importador não tem nenhum teste

**Severidade: alta. Tipo: ausência de proteção no componente mais crítico.**

#### Evidências

- `tools/content-importer` tem apenas classes de produção: `ContentImporter`, `Validator` e models.
- `mvn -f tools/content-importer/pom.xml test` roda com sucesso, mas informa “No tests to run”.
- O validador contém código morto e potencial `NullPointerException`, conforme CQ-03, justamente no fluxo sem testes.
- O conteúdo atual tem 34 `skills.yml`, 434 skills, 434 lições e 28 questões.

#### Impacto

Uma mudança em YAML, front matter, gabarito ou SQL pode quebrar o pipeline de conteúdo sem alerta. Como o banco é derivado do conteúdo, falhas aqui afetam todo o catálogo.

#### Recomendação

1. Adicionar testes unitários para `Validator.validate`:
   - skill sem ID, ID duplicado, pré-requisito inexistente e ciclo;
   - questão sem ID, tipo nulo/desconhecido, skill inexistente, gabarito inválido.
2. Adicionar testes para parsing de YAML/front matter:
   - skill correto, título do front matter, fallback por nome de arquivo, BOM, CRLF e LaTeX;
   - `multiple_choice`, `true_false` e `numeric`.
3. Adicionar testes de SQL/reconciliação contra PostgreSQL real, mesmo que via Testcontainers.
4. Testar idempotência: importar duas vezes e comparar estado.

#### Critério de aceite

O validador e o parser têm suíte dedicada; importação/reimportação é verificada automaticamente.

---

### TST-03 — Regras centrais de correção e versionamento não são testadas

**Severidade: alta. Tipo: risco no comportamento pedagógico.**

#### Evidências

- `QuestionService.attempt` tem ramos para `multiple_choice`, `true_false`, `numeric` e tipo inválido (`QuestionService.java:98-119`), mas nenhum teste direto de tentativa foi encontrado.
- `numericEquals` suporta inteiro, decimal, fração/fração e fração/decimal (`QuestionService.java:148-197`), sem testes.
- Não há teste para:
  - resposta correta e incorreta;
  - resposta vazia/branca maior que 200;
  - skill inválida;
  - questão não pertencente à skill;
  - versão corrente ausente;
  - gabarito JSON inválido;
  - explicações retornadas somente após tentativa.
- A regra de versão atual não tem teste de duplicidade, conforme DB-01.

#### Impacto

Um erro na correção pode classificar resposta correta como errada. Isso é o defeito mais grave possível para uma plataforma de estudo, mesmo sem dados de usuário.

#### Recomendação

1. Criar suíte de integração para `POST /attempt`, com dados por tipo de questão.
2. Criar testes unitários parametrizados para equivalência numérica:
   - `8` vs `8,0`; `1/2` vs `0,5`; `2/4` vs `1/2`; `-1/3` vs `-0,333...`;
   - divisão por zero, `NaN`, `Infinity`, espaços e vírgula.
3. Testar todos os status HTTP e mensagens esperadas.
4. Testar gabarito corrompido: deve retornar erro controlado, não “resposta errada”.
5. Testar que `QuestionDTO` não expõe resposta/explicação antes da tentativa.

#### Critério de aceite

Cada tipo de questão tem casos positivos, negativos, limite e erro; nenhum gabarito aparece antes da tentativa.

---

### TST-04 — Não há E2E nem Playwright

**Severidade: média-alta. Tipo: ausência de teste de fluxo completo.**

#### Evidências

- A stack documentada inclui Playwright (`docs/adr/0010-stack-tecnologica.md:18`).
- `frontend/package.json:21-37` não contém Playwright ou dependência equivalente.
- Não há diretório de E2E nem script `e2e`.
- O roadmap coloca E2E na Fase 5 (`docs/ROADMAP.md:60-64`), mas a fatia de estudo já está implementada.

#### Impacto

Não há verificação automatizada do fluxo real: abrir trilha → estudar → responder → ver correção → salvar histórico. Problemas de integração frontend/backend, roteamento, estado local e renderização podem escapar dos testes unitários.

#### Recomendação

1. Adicionar Playwright com ambiente controlado (backend + banco + conteúdo mínimo).
2. Criar E2E prioritário: estudar lição → praticar → responder → ver correção → ver histórico.
3. Criar E2E de fallback: backend indisponível deve mostrar estado de erro, não “sem questões”.
4. Rodar em CI com base de dados isolada.
5. Começar com poucos testes estáveis antes de ampliar cobertura.

#### Critério de aceite

Ao menos um E2E cobre o fluxo pedagógico principal de ponta a ponta e roda em CI.

---

### TST-05 — Componentes de UI e estados de erro não são testados

**Severidade: média. Tipo: lacuna de regressão frontend.**

#### Evidências

- `PracticeRunner.tsx` tem 304 linhas e não tem teste.
- `MarkdownRenderer.tsx` tem 266 linhas e não tem teste.
- `Dashboard.tsx`, `TrailIndex.tsx`, `TrailDetail.tsx`, `DisciplineTrail.tsx` e `SessionHistory.tsx` não têm testes.
- `api.ts` não é testado; os fallbacks de erro são parte do comportamento atual.
- `PracticeLauncher.test.tsx` substitui `PracticeRunner` por stub (`PracticeLauncher.test.tsx:14-16`), então o fluxo interno do runner não é exercitado.
- `progress.test.ts` não cobre leitura/escrita de `localStorage`, limite de 1.000 tentativas nem dado corrompido.

#### Impacto

Os estados mais difíceis de manter — erro de API, conteúdo vazio, histórico corrompido, feedback após tentativa e gráficos derivados de progresso — estão fora da proteção automatizada.

#### Recomendação

1. Testar `PracticeRunner` com mock de `api.submitAttempt`:
   - acerto, erro, explicação, progresso salvo, erro de rede.
2. Testar `api.ts` com fetch mockado:
   - 200, 404, 500, resposta inválida, rede off.
3. Testar `progress.ts` com `localStorage` mockado:
   - leitura, gravação, limite, JSON inválido, data inválida.
4. Testar `MarkdownRenderer` como módulo puro para blocos e inline.
5. Adicionar testes de renderização leve para painel/trilha com dados de exemplo.

#### Critério de aceite

Estados de sucesso, vazio e erro das telas principais têm testes determinísticos.

---

### TST-06 — Testes de schema/API usam H2, não PostgreSQL alvo

**Severidade: média. Tipo: fidelidade do ambiente de teste.**

#### Evidências

- `SchemaLoadTest.java:8-12`, `ContentApiIntegrationTest.java:25-29` e `QuestionApiIntegrationTest.java:25-29` usam H2 `MODE=PostgreSQL`.
- `backend/src/test/resources/application.properties:1-8` desabilita Flyway por padrão; os testes individuais reabilitam.
- Não há Testcontainers/PostgreSQL real no backend.

#### Impacto

Regras específicas de PostgreSQL podem passar em H2 e falhar em produção, ou vice-versa. Isso reduz o valor do teste de schema. Detalhes estão tratados como DB-03; aqui o foco é que a suíte atual não é suficiente para declarar o banco validado.

#### Recomendação

1. Adicionar Testcontainers PostgreSQL ou usar a dependência Zonky em escopo de teste.
2. Manter H2 apenas como smoke rápido, se necessário.
3. Testar JSONB, índice parcial, `ON CONFLICT` e timestamps reais.
4. Documentar qual suíte roda em qual banco.

---

### TST-07 — Alguns testes usam `assert` nativo em vez de biblioteca de asserção

**Severidade: baixa. Tipo: qualidade e mensagem de falha.**

#### Evidências

- `ContentApiIntegrationTest.java:52,75-78,119-141` usa `assert` em várias verificações.
- Outros testes usam AssertJ/Vitest, que produzem mensagens melhores.

#### Impacto

Quando falha, a mensagem pode ser mínima e dificultar diagnóstico. Depende também de flags de `ea` do JVM, embora o Maven normalmente habilite.

#### Recomendação

Padronizar AssertJ no backend e manter um estilo de asserção por suíte.

---

### TST-08 — Não há testes de acessibilidade nem regressão visual

**Severidade: baixa. Tipo: qualidade de interface.**

#### Evidências

- Não há axe, Playwright visual, snapshot de acessibilidade ou teste de navegação por teclado.
- Os testes frontend atuais verificam apenas lógica de filtros/contagens.

#### Impacto

Regressões de rótulos, foco, contraste e navegação não são detectadas. Isso é mais relevante para um produto educacional público.

#### Recomendação

1. Adicionar axe-core aos testes de componentes principais.
2. Adicionar teste de navegação por teclado no runner de prática.
3. Avaliar snapshots visuais apenas em componentes estáveis e pequenos.
4. Complementar com auditoria manual de UI/UX, que será tratada separadamente.

## 6. Matriz de risco x cobertura

| Área crítica | Risco | Teste atual | Lacuna |
|---|---|---|---|
| Correção de tentativa | muito alto | indireto/nenhum | todos os tipos, erro e status HTTP |
| Equivalência numérica | muito alto | nenhum | fração, decimal, vírgula, bordas |
| Versão da questão | alto | nenhum | versão corrente única e correção da versão vista |
| Validador do importador | alto | nenhum | ciclo, duplicidade, gabarito, tipo nulo |
| Parsing YAML/front matter | alto | nenhum | LaTeX, CRLF, BOM, fallback, erros |
| Schema PostgreSQL | médio | H2 apenas | índice parcial, JSONB, PostgreSQL real |
| UI de prática | alto | stub do runner | respostas, correção, erro, histórico |
| Progresso local | médio | funções puras | storage, limites, corrupção |
| Markdown/KaTeX | médio | nenhum | blocos, inline, código, LaTeX |
| E2E principal | alto | nenhum | fluxo completo de estudo/prática |
| Acessibilidade | médio | nenhum | foco, rótulos, navegação |

## 7. Plano de teste recomendado

| Prioridade | Tipo | Objetivo |
|---:|---|---|
| 1 | Unitário backend | `numericEquals`, tipos de correção, erros |
| 2 | Integração backend | `/attempt`, versionamento, status HTTP |
| 3 | Unitário importador | validador e parser |
| 4 | Integração importador | PostgreSQL real + reimportação |
| 5 | Unitário frontend | `api.ts`, `progress.ts`, `MarkdownRenderer` |
| 6 | Componente frontend | `PracticeRunner`, estados de erro |
| 7 | E2E | fluxo estudar → praticar → corrigir → histórico |
| 8 | A11y | foco, rótulos e navegação |

## 8. Limitações

- A cobertura frontend não foi medida porque a dependência de cobertura não está instalada.
- A cobertura backend foi medida pontualmente com JaCoCo 0.8.12 em JDK 25; o relatório é válido, mas o agente emitiu avisos de classes JDK não suportadas.
- Não houve execução em PostgreSQL real nesta auditoria.
- Não houve mutação de testes (`mutation testing`), então a cobertura não mede qualidade das asserções.
- Nenhum arquivo de produção ou de teste foi alterado; apenas este relatório foi criado.

## 9. Conclusão

O estado atual é “suíte mínima passando”, não “sistema testado”. As prioridades são claras: proteger a correção, testar o importador e estabelecer cobertura no CI. Essas três mudanças desbloqueiam refactors maiores e dão confiabilidade ao conteúdo pedagógico antes de expandir o catálogo.
