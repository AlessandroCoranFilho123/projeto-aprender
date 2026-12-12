# Auditoria 02 — Qualidade de Código

## 1. Identificação e resultado executivo

| Campo | Valor |
|---|---|
| Data | 11/12/2026 |
| Baseline | branch `master`, commit `49eec5a` |
| Técnica | Revisão estática de produção, compilação limpa, typecheck, testes de regressão existentes e heurísticas de complexidade/duplicação |
| Escopo | 35 classes Java do backend, 6 do importador e 28 arquivos TS/TSX do frontend |
| Resultado | **Código legível e testes existentes passam, mas o gate de qualidade é inoperante e há defeitos locais concretos** |
| Achados | 3 altos, 4 médios, 1 médio-baixo e 2 baixos |
| Relação com outras auditorias | Decisões de fronteiras/versionamento estão em `01-arquitetura.md`; aqui tratam-se de implementação, correção local e manutenibilidade |

O código de aplicação é pequeno e majoritariamente compreensível. Não há `any`, `@ts-ignore`, `TODO`/`FIXME` acumulados nem getters/setters malformados. O backend compila limpo, o `typecheck` do frontend passa e as suítes existentes passam. O problema central é que **as salvaguardas prometidas não estão ativas**: o script de lint está quebrado, não há configuração ESLint, não há Spotless/SpotBugs/Prettier configurados e o módulo mais arriscado — o importador — não tem testes.

### Sumário priorizado

| ID | Severidade | Achado |
|---|---|---|
| CQ-01 | **Alta** | Gate de qualidade inoperante e divergente da documentação |
| CQ-02 | **Alta** | `ContentImporter` concentra parser, validação, SQL e relatório em uma classe monolítica |
| CQ-03 | **Média-alta** | `Validator` contém código morto e pode lançar `NullPointerException` ao validar questão inválida |
| CQ-04 | **Média** | Tratamento de erros no backend é local e a interpretação de gabarito engole falhas |
| CQ-05 | **Média** | Regras de progresso, agrupamentos e limiares de UI estão duplicados |
| CQ-06 | **Média** | Componentes grandes derivam estruturas no render, dificultando manutenção |
| CQ-07 | **Média** | Dados do `localStorage` são convertidos sem validação estrutural |
| CQ-08 | **Média-baixa** | Renderer próprio de Markdown/LaTeX concentra lógica sensível sem testes dedicados de parser |
| CQ-09 | **Baixa** | Imports `React` não utilizados e tipos gerados no escopo do typecheck |
| CQ-10 | **Baixa** | Higiene de código sem formatter ativo: imports curinga e logs por console no importador |

## 2. Cobertura e comandos executados

| Verificação | Comando | Resultado |
|---|---|---|
| Typecheck frontend | `npm --prefix frontend run typecheck` | **Aprovado** |
| Lint frontend declarado | `npm --prefix frontend run lint` | **Falhou**; Next 16 interpretou `lint` como diretório |
| ESLint direto | `npx eslint .` em `frontend/` | **Falhou**; não há `eslint.config.(js|mjs|cjs)` |
| Compilação backend | `mvn -f backend/pom.xml clean compile -DskipTests` | **Aprovado**; 35 fontes |
| Compilação importador | `mvn -f tools/content-importer/pom.xml clean compile -DskipTests` | **Aprovado**; 6 fontes, com avisos |
| Testes backend | `mvn -f backend/pom.xml test` | **Aprovado**; 8 testes |
| Testes importador | `mvn -f tools/content-importer/pom.xml test` | **Aprovado, porém sem nenhum teste** |
| Testes frontend | `npm --prefix frontend test` | **Aprovado**; 2 arquivos e 7 testes |
| Análise estática Java | Spotless/SpotBugs/Checkstyle/PMD | **Não configurada** nos POMs |
| Formatação frontend | Prettier | **Não configurada** |

### Métricas estáticas coletadas

As métricas de ramos são heurísticas para priorização, não medição formal de complexidade ciclomática.

| Arquivo | Linhas | Ramos heurísticos |
|---|---:|---:|
| `tools/content-importer/.../ContentImporter.java` | 499 | 49 |
| `tools/content-importer/.../Validator.java` | 165 | 37 |
| `frontend/src/components/MarkdownRenderer.tsx` | 266 | 36 |
| `frontend/src/components/practice/PracticeRunner.tsx` | 304 | 27 |
| `frontend/src/components/practice/PracticeLauncher.tsx` | 349 | 25 |
| `backend/.../service/QuestionService.java` | 199 | 23 |

A busca por linhas idênticas repetidas com 30+ caracteres encontrou 377 repetições extras em 178 padrões. A maior parte é código repetitivo de entidades e imports JPA, não sinônimo de problema grave; entretanto, reforça a utilidade de formatter, geração de contrato e modelos mais enxutos.

## 3. Pontos fortes

1. **TypeScript estrito.** `frontend/tsconfig.json:2-29` habilita `strict`, `isolatedModules` e paths estáveis. Não foram encontrados `@ts-ignore`, `@ts-expect-error` ou `as any` no código de produção.
2. **Injeção por construtor.** Controllers e services recebem dependências por construtor, facilitando testes e deixando o grafo explícito.
3. **Camadas pequenas no backend.** Controllers de skill e lição delegam ao service; `SkillController.java:9-28` e `LessonController.java:8-22` são exemplares de simplicidade.
4. **DTOs e projeções.** `QuestionDTO`, `SkillDTO` e projeções em `QuestionRepository` evitam devolver entidades diretamente na maioria dos endpoints.
5. **Constantes explícitas no progresso.** Limites de histórico e chaves de armazenamento estão nomeados (`frontend/src/lib/progress.ts:18-23`), em vez de espalhados por strings mágicas.
6. **Hooks com cleanup.** `useProgress` remove os listeners `PROGRESS_EVENT` e `storage` no desmonte (`frontend/src/lib/useProgress.ts:25-41`).
7. **Embaralhamento correto.** `PracticeLauncher.tsx:28-35` copia o array antes de aplicar Fisher–Yates, evitando mutação de props.
8. **Renderização de LaTeX isolada.** Todo uso de KaTeX está concentrado em `MarkdownRenderer`, com `trust: false` (`frontend/src/components/MarkdownRenderer.tsx:247-258`).
9. **Validação básica de entrada.** O controller valida comprimento e branco da resposta antes do service (`QuestionController.java:30-40`).
10. **UI em português e identificadores técnicos em inglês.** O padrão declarado em `AGENTS.md` é seguido de forma geral.

## 4. Achados detalhados

### CQ-01 — Gate de qualidade inoperante e divergente da documentação

**Severidade: alta. Tipo: processo de qualidade quebrado.**

#### Evidências

- `frontend/package.json:10` usa `next lint`, mas a documentação instalada do Next 16 afirma que `next lint` foi removido (`frontend/node_modules/next/dist/docs/app/api-reference/config/eslint.md:126-132`).
- A execução real de `npm --prefix frontend run lint` retornou `Invalid project directory ... frontend\lint`.
- Não existe `eslint.config.*` versionado; a lista de arquivos do frontend não contém configuração ESLint nem Prettier.
- `backend/pom.xml:71-78` e `tools/content-importer/pom.xml:55-75` não declaram Spotless, SpotBugs, Checkstyle ou PMD.
- `docs/ARCHITECTURE.md:99` e `docs/adr/0010-stack-tecnologica.md:15` citam Spotless/SpotBugs como parte do stack.
- `docs/ROADMAP.md:42` cita Spotless, ESLint, Prettier e `tsc`; apenas `tsc` está funcional.

#### Impacto

Problemas de estilo, hooks obsoletos, acessibilidade, código morto e más práticas React/Next não são detectados automaticamente. A divergência documental também transmite falsa segurança a contribuidores e revisores.

#### Recomendação

1. Substituir o script `lint` por `eslint .`.
2. Criar `frontend/eslint.config.mjs` com `eslint-config-next/core-web-vitals` e `eslint-config-next/typescript`, conforme documentação da versão instalada.
3. Adicionar Prettier ou formatter equivalente e um gate único de qualidade.
4. Adicionar Spotless e SpotBugs aos POMs com objetivos verificáveis no CI.
5. Atualizar ADR/documentação para descrever o gate realmente implementado.
6. Configurar CI antes de expandir o conteúdo; sem isso, a conformidade depende de memória local.

#### Critério de aceite

`npm run lint`, `npm run typecheck`, `mvn test` e os objetivos estáticos declarados passam em ambiente limpo e são executados por CI.

---

### CQ-02 — O importador é um monólito com responsabilidades misturadas

**Severidade: alta. Tipo: manutenibilidade e risco de regressão silenciosa.**

#### Evidências

- `ContentImporter.java` tem 499 linhas, 49 ramos heurísticos e mistura descoberta de pacotes, parsing YAML, parsing de front matter, SQL, logging e orquestração.
- Parsing de YAML usa casts não verificados e supressões em `ContentImporter.java:190-228` e `378-474`.
- O parser de front matter é próprio, baseado em regex e linhas, em `ContentImporter.java:22-22,295-329`, duplicando a função de um parser YAML.
- `Files.list(lessonsDir)` é consumido sem `try-with-resources` em `ContentImporter.java:119-124`; streams de diretório devem ser fechados explicitamente.
- `System.out`/`System.err` são usados como relatório em seis pontos (`ContentImporter.java:54,66,68,87,131,151`), sem níveis nem saída estruturada.
- O módulo inteiro tem apenas classes mutáveis com getters/setters e nenhum teste.

#### Impacto

Qualquer mudança no formato de conteúdo pode quebrar leitura, validação ou persistência sem ser percebida. O tamanho e a mistura de responsabilidades aumentam a chance de regressões silenciosas justamente no componente que protege a fonte de verdade.

#### Recomendação

1. Extrair `ContentParser`, `LessonParser`, `CatalogValidator`, `ContentWriter` e `ImportReport`.
2. Usar modelos imutáveis/records após parsing e validar antes de construir qualquer comando SQL.
3. Fechar `Stream<Path>` em `try-with-resources`.
4. Trocar casts manuais por leitura tipada com erros acionáveis, mantendo SnakeYAML ou migrando para uma biblioteca configurada de forma segura.
5. Usar logger com níveis ou uma estrutura de resultado de importação; CLI ainda pode imprimir resumo legível.
6. Compilar com `--release 21` em vez de `source`/`target`, eliminando o aviso observado.
7. Começar por testes de parser/validator antes de refactorar o fluxo JDBC.

#### Critério de aceite

Uma entrada YAML/Markdown inválida gera erro estruturado sem gravar nada; uma entrada válida gera relatório previsível; testes de parser cobrem front matter, listas, citações, LaTeX e gabaritos.

---

### CQ-03 — `Validator` tem código morto e pode falhar com `NullPointerException`

**Severidade: média-alta. Tipo: defeito local confirmado.**

#### Evidências

- Em `Validator.java:115-137`, o bloco `multiple_choice` calcula `long correct` filtrando `parseBoolean(o.getText() == null ? null : null)`. A expressão sempre é `null`, `correct` é sempre `0` e o valor não é usado.
- Quando `q.getType()` é `null`, o método adiciona o erro “sem tipo” em `Validator.java:95-97`, mas continua até `switch (q.getType())` em `Validator.java:115`. Um `switch` sobre `String` nula lança `NullPointerException`, impedindo que a lista de erros estruturada seja entregue.
- O mesmo método aceita `QuestionDef.answer` como `Object` (`QuestionDef.java:14,35-36`), o que obriga conversões frágeis.

#### Impacto

Uma questão inválida pode transformar uma falha de validação clara em exceção de runtime. O código morto sugere uma checagem de gabarito que não existe. Isso é especialmente relevante em um componente sem testes.

#### Recomendação

1. Remover o cálculo `correct` morto.
2. Fazer early return quando o tipo for nulo/desconhecido, ou usar `switch` com guarda prévia.
3. Modelar `answer` com tipos selados por tipo de questão, por exemplo `MultipleChoiceAnswer`, `BooleanAnswer` e `NumericAnswer`.
4. Adicionar casos de teste para tipo nulo, tipo desconhecido, gabarito nulo e gabarito incompatível.

#### Critério de aceite

Uma questão sem tipo produz `ValidationResult` com mensagem acionável e não lança exceção; nenhuma linha calculada e não usada permanece no validador.

---

### CQ-04 — Erros locais e interpretação de gabarito engolem falhas no backend

**Severidade: média. Tipo: robustez e semântica de falha.**

#### Evidências

- `QuestionService.extractBoolean` captura `Exception` e retorna `null` (`QuestionService.java:124-136`); para JSON bruto não reconhecido, `Boolean.parseBoolean(answerJson)` retorna `false`, transformando dado inválido em gabarito “false”.
- `extractNumeric` também captura `Exception` e retorna `null` (`QuestionService.java:138-146`).
- Com `correctAnswer == null`, a correção resulta em `correct == false` (`QuestionService.java:98-119`), e o frontend exibe uma explicação como se a resposta estivesse errada.
- Não há `@ControllerAdvice`; exceções de infraestrutura ou dado corrompido dependem do comportamento padrão do Spring, enquanto cada service lança erros localmente.
- O frontend repassa a mensagem bruta de erro ao usuário em `PracticeRunner.tsx:164-169`.

#### Impacto

Dado corrompido pode ser apresentado como questão errada em vez de erro interno. Isso degrada a confiança pedagógica e dificulta diagnóstico. A ausência de política central torna respostas HTTP inconsistentes conforme novos endpoints apareçam.

#### Recomendação

1. Separar parsing de validação: dado inválido deve produzir erro interno/HTTP 500 com log estruturado, não resposta “errada”.
2. Usar tipos de resposta para gabarito (`BooleanAnswer`, `NumericAnswer`) em vez de strings opcionais.
3. Adicionar `@RestControllerAdvice` com mensagens seguras e códigos de erro estáveis.
4. No frontend, mostrar mensagem amigável e registrar o erro técnico apenas no console/serviço de observabilidade.

#### Critério de aceite

Um gabarito JSON inválido gera erro identificável e não pontua o aluno como incorreto; erros 4xx/5xx têm formato consistente.

---

### CQ-05 — Regras de progresso e agrupamento de disciplinas estão duplicadas

**Severidade: média. Tipo: violação de DRY em regra de produto.**

#### Evidências

- Agrupamento por `discipline` é refeito em `frontend/src/components/roadmap/TrailIndex.tsx:16-36`, `Dashboard.tsx:27-57` e `PracticeLauncher.tsx:61-79`.
- Rótulos de disciplina ficam em `frontend/src/lib/content.ts:15-29`, mas os agrupamentos derivados não.
- Limiar 45/75 aparece em `TrailIndex.tsx:57-65`, `Dashboard.tsx:124-133`, `DisciplineTrail.tsx:36-38` e `TrailDetail.tsx:57-64`.
- `progress.ts:115-133` define domínio como pelo menos duas tentativas e 75% de acerto, enquanto `TrailDetail` marca “Dominado” apenas por acurácia >= 75 sem exigir duas tentativas (`TrailDetail.tsx:55-64`).
- O gráfico do Dashboard também recalcula listas por disciplina dentro do render (`Dashboard.tsx:22-88`).

#### Impacto

A mesma habilidade pode aparecer como “dominada” em uma tela e não em outra. Alterar metas pedagógicas exige editar vários componentes, aumentando risco de inconsistência visual e comportamental.

#### Recomendação

1. Extrair para `lib/learning.ts`: `groupByDiscipline`, `accuracyStatus`, `masteryStatus` e limiares nomeados.
2. Definir em um lugar a regra exata de domínio, incluindo número mínimo de tentativas.
3. Pré-calcular agregações fora do render quando os dados são conhecidos.
4. Adicionar testes unitários para as regras, não para o JSX.

#### Critério de aceite

Todos os componentes usam a mesma função de status e o mesmo limiar; um teste altera o limiar e todas as telas refletem a mesma decisão.

---

### CQ-06 — Componentes grandes derivam estruturas no render

**Severidade: média. Tipo: manutenibilidade e clareza de fluxo.**

#### Evidências

- `PracticeLauncher.tsx` tem 349 linhas e mistura agrupamento, filtros, sessão ativa e JSX.
- `PracticeRunner.tsx` tem 304 linhas e mistura estado de questão, chamada de API, gravação de progresso, resumo e JSX.
- `Dashboard.tsx` tem 247 linhas e calcula semana, disciplina mais estudada, desempenho, pontos fracos e gráfico.
- Em `Dashboard.tsx:27-57`, cada subject gera filtros de tentativas e mapas derivados a cada render; `TrailDetail.tsx:66-81` chama `attemptsForSkill` duas vezes para cada pré-requisito.
- Estado de sessão está distribuído entre `PracticeLauncher` e `PracticeRunner` com prop `key` para reinício (`PracticeLauncher.tsx:191-197`).

#### Impacto

Com catálogo grande, cada interação repete trabalho derivado e o JSX se torna difícil de testar em partes. O problema primário aqui é manutenção; os efeitos de tempo de execução serão tratados na auditoria de desempenho.

#### Recomendação

1. Extrair hooks/presenters: `usePracticeSession`, `useDashboardSummary` e `useSkillProgress`.
2. Extrair componentes puros para formulários, feedback e gráficos.
3. Memoizar apenas agregações comprovadamente caras, depois de medir; evitar `useMemo` preventivo.
4. Evitar múltiplas chamadas idênticas em expressões derivadas.

#### Critério de aceite

A lógica de sessão e agregação é testável sem montar JSX; nenhum componente principal precisa mudar quando o formato de `localStorage` ou o backend mudar.

---

### CQ-07 — Dados do `localStorage` são convertidos sem validação estrutural

**Severidade: média. Tipo: robustez contra estado corrompido.**

#### Evidências

- `readList<T>()` apenas confirma `Array.isArray(parsed)` e faz cast direto (`frontend/src/lib/progress.ts:33-44`).
- Não valida campos obrigatórios nem tipos de `Attempt`/`PracticeSession`.
- `readSessions` ordena com `new Date(b.at).getTime() - new Date(a.at).getTime()` (`progress.ts:68-72`); `at` inválido gera `NaN` e ordem imprevisível.
- `SessionHistory.tsx:81-86` chama `new Date(session.at).toLocaleString(...)`, que pode exibir “Invalid Date”.
- A chave é `projeto-aprender:attempts:v1`, mas não há migração nem descarte seguro de registros inválidos.

#### Impacto

Um valor manualmente alterado, parcial ou de versão antiga pode quebrar painel, histórico ou trilha. O usuário não recebe mensagem clara de dados corrompidos. Como o armazenamento é local, o risco é de experiência, não de exfiltração.

#### Recomendação

1. Criar guardas `isAttempt`/`isSession` e filtrar registros inválidos na leitura.
2. Versionar explicitamente o formato e migrar/descartar versões antigas de forma declarativa.
3. Normalizar datas inválidas e exibir estado “histórico local inválido” em vez de “carregando”.
4. Testar leitura com array vazio, registro sem campo, data inválida e array muito grande.

#### Critério de aceite

Nenhum JSON corrompido no `localStorage` gera erro de render; a interface degrada para um estado explícito.

---

### CQ-08 — Renderer próprio de Markdown/LaTeX concentra lógica sensível

**Severidade: média-baixa. Tipo: manutenibilidade e risco de parser.**

#### Evidências

- `MarkdownRenderer.tsx` tem 266 linhas e 36 ramos heurísticos para parser, renderizador e renderização de matemática.
- Reconhece apenas um subconjunto: títulos, listas, citação, código, negrito, `code`, LaTeX e linha horizontal (`MarkdownRenderer.tsx:13-16,38-168`).
- `renderInline` é recursiva para negrito e usa índices como chave (`MarkdownRenderer.tsx:210-245`).
- O parser de bloco `$$` aceita fechamento em qualquer posição da linha (`MarkdownRenderer.tsx:65-90`), o que pode divergir de comportamentos esperados de Markdown.

#### Impacto

O conteúdo pedagógico cresce para 434 lições; pequenas variações de sintaxe podem renderizar de forma inconsistente. A lógica complexa exige testes dedicados. O uso de `dangerouslySetInnerHTML` é restrito à saída do KaTeX, o reduz o risco, mas não elimina a necessidade de testes.

#### Recomendação

1. Extrair `parseBlocks` e `renderInline` para módulo puro.
2. Adicionar tabela de testes de snapshot/estrutura para Markdown + LaTeX.
3. Documentar explicitamente o subconjunto suportado em `docs/UI.md` ou `PEDAGOGY.md`.
4. Antes de adicionar nova sintaxe, decidir entre evoluir o parser ou adotar uma biblioteca estabelecida com sanitização compatível.

#### Critério de aceite

Casos com código dentro de lista, `$$` multilinha, `$` escapado, negrito aninhado e HTML bruto produzem resultados previsíveis e testados.

---

### CQ-09 — Imports não utilizados e tipos gerados no escopo do typecheck

**Severidade: baixa. Tipo: higiene de código.**

#### Evidências

A verificação adicional `npx tsc --noEmit --noUnusedLocals --noUnusedParameters` encontrou:

- sete imports `React` não usados em `Dashboard.tsx:4`, `SessionHistory.tsx:4`, `Sidebar.tsx:5`, `PracticeLauncher.tsx:3`, `PracticeLauncher.test.tsx:1`, `DisciplineTrail.tsx:4` e `TrailIndex.tsx:4`;
- dois símbolos não usados em tipos gerados pelo Next (`frontend/.next/dev/types/validator.ts:5,7`), incluídos pelo `tsconfig.json:31-37`.

O `typecheck` padrão passa porque `noUnusedLocals` e `noUnusedParameters` não estão habilitados.

#### Impacto

Ruído pequeno de leitura e possibilidade de confundir React importado com dependência de JSX clássica. Nenhum impacto funcional atual.

#### Recomendação

Remover imports `React` desnecessários com JSX automático, decidir se tipos gerados por dev devem entrar no typecheck e habilitar `noUnusedLocals` quando o custo de correção for aceitável.

---

### CQ-10 — Higiene de código sem formatter ativo

**Severidade: baixa. Tipo: consistência.**

#### Evidências

- Imports curinga: `ContentImporter.java:11-14`, `Validator.java:6` e quatro controllers (`SubjectController.java:5`, `SkillController.java:5`, `QuestionController.java:8`, `LessonController.java:5`).
- `@SuppressWarnings("unchecked")` em `ContentImporter.java:190,378`.
- Logs por console no importador, conforme CQ-02.
- Não há `.prettierrc`, `.editorconfig` ou plugin formatter nos POMs.

#### Impacto

O estilo pode variar entre contribuidores e revisões. Não é um defeito funcional, mas reduz previsibilidade do diff.

#### Recomendação

Adotar formatter com regras versionadas e aplicar em commit dedicado. Isso deve ser feito antes de grandes refactors para evitar ruído no histórico.

## 5. Verificação de regressão usada nesta auditoria

Os comandos abaixo foram executados na baseline e não alteraram código:

- backend: **8 testes**, 0 falhas, 0 erros;
- frontend: **7 testes** em 2 arquivos, 0 falhas;
- importador: **0 testes** — o sucesso do comando não indica proteção contra regressão;
- backend e importador: **compilação limpa aprovada**.

O aviso do importador menciona operações não verificadas e recomenda `--release 21`. O aviso do backend durante teste sobre agente Mockito dinâmico é do framework/JDK e não foi tratado como achado de código nesta auditoria.

## 6. Ordem recomendada de tratamento

1. **Restaurar o gate de qualidade** (CQ-01): ESLint, formatter, Spotless/SpotBugs e CI.
2. **Estabilizar o importador com testes de parser/validador** antes de refatorar (CQ-02 e CQ-03).
3. **Corrigir semântica de falha do backend** (CQ-04) e adicionar `@RestControllerAdvice`.
4. **Centralizar regras de domínio do frontend** (CQ-05) e validar `localStorage` (CQ-07).
5. Refatorar componentes grandes em unidades testáveis (CQ-06 e CQ-08).
6. Executar limpeza de imports e formatter (CQ-09 e CQ-10).

## 7. Limitações

- As métricas de ramos não são complexidade ciclomática oficial e servem apenas para priorizar revisão.
- A busca de duplicação por linha idêntica não detecta blocos semanticamente iguais com nomes diferentes.
- A auditoria não fez benchmark, cobertura, modelagem de ameaças, análise de dependências ou verificação de schema; esses pontos pertencem às auditorias próprias.
- Nenhum arquivo de produção foi alterado; apenas este relatório foi criado.

## 8. Conclusão

A base de código está acima da média para uma fatia vertical inicial: tipos estritos, camadas claras, hooks com cleanup e testes atuais passando. O risco real está na ausência de gates automatizados e no módulo mais crítico sem testes. Antes de crescer o conteúdo ou refatorar em larga escala, é necessário restaurar o pipeline de qualidade, corrigir o validador e proteger a interpretação do gabarito; a partir daí, refatorações maiores podem ser feitas com segurança.
