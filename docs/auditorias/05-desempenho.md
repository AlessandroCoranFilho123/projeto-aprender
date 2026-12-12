# Auditoria 05 — Desempenho

## 1. Identificação e resultado executivo

| Campo | Valor |
|---|---|
| Data | 11/12/2026 |
| Baseline | branch `master`, commit `49eec5a` |
| Técnica | Revisão estática, build de produção, log SQL de um teste de API e análise de artefatos `.next/static` |
| Escopo | Consultas, fan-out HTTP, caching, renderização, bundle frontend, KaTeX/fontes e custo das operações principais |
| Resultado | **Build aprovado e app pequeno hoje, mas a forma das consultas e do carregamento não escala com o catálogo** |
| Achados | 3 altos, 3 médios e 3 baixos |
| Verificação dinâmica | Build real executado; log SQL obtido em teste; sem benchmark HTTP ou profiling de browser |

O app compila rapidamente e o volume atual é pequeno (34 subjects, 434 skills, 434 lições, 28 questões). Nada indica lentidão imediata. O problema é estrutural: as páginas de conteúdo são todas dinâmicas, o cliente HTTP desativa cache e o backend faz consultas por item em vez de consultas agregadas. Com catálogo completo, a mesma tela pode gerar dezenas de chamadas HTTP e centenas de consultas SQL.

### Sumário priorizado

| ID | Severidade | Achado |
|---|---|---|
| PERF-01 | **Alta** | Fan-out HTTP e N+1 nas páginas de conteúdo e listagens |
| PERF-02 | **Alta** | Prática carrega todas as questões e só depois embaralha/corta no cliente |
| PERF-03 | **Alta** | Todas as páginas de conteúdo são dinâmicas e todas as chamadas usam `no-store` |
| PERF-04 | **Média** | Agregações de progresso são recalculadas no render com varreduras repetidas |
| PERF-05 | **Média** | KaTeX/fontes são carregados globalmente; Markdown/LaTeX é reprocessado sem memoização |
| PERF-06 | **Média** | Pool JDBC e timeouts não estão configurados |
| PERF-07 | **Baixa** | `findSkillContext` descobre contexto varrendo subjects sequencialmente |
| PERF-08 | **Baixa** | Importador faz um `PreparedStatement` por item |
| PERF-09 | **Baixa** | Não há bundle analyzer/profiling configurado para medir rota por rota |

## 2. Fontes, comandos e medidas coletadas

### 2.1 Build de produção

`npm --prefix frontend run build` foi executado com sucesso:

- Next.js 16.5.1 com Turbopack;
- compilação em 579 ms e TypeScript em 2,1 s;
- 5 páginas estáticas e 8 rotas dinâmicas.

Rotas dinâmicas observadas no build:

| Rota | Modo |
|---|---|
| `/` | dinâmica |
| `/disciplinas/[discipline]` | dinâmica |
| `/praticar` | dinâmica |
| `/skills/[skillId]/lesson` | dinâmica |
| `/skills/[skillId]/questions` | dinâmica |
| `/skills/[skillId]/questions/[questionId]` | dinâmica |
| `/subjects` | dinâmica |
| `/subjects/[subjectId]` | dinâmica |

Rotas estáticas: `/_not-found`, `/historico`, `/icon.svg` e `/revisao`.

### 2.2 Artefatos e recursos

Análise de `frontend/.next/static` após build:

| Medida | Valor |
|---|---:|
| Arquivos estáticos | 81 |
| Tamanho total | ~1.973 KiB |
| Maior chunk JS | ~267 KiB |
| Outros chunks grandes | ~224,2 KiB, ~166,9 KiB e ~110,0 KiB |
| `globals.css` | ~12,5 KiB, 732 linhas |
| `katex.min.css` | ~24,2 KiB |
| Fontes KaTeX no build | vários arquivos entre ~24 e ~62 KiB |

O total não é por rota e inclui todos os assets; os chunks não foram mapeados individualmente a rotas nesta auditoria. Ainda assim, o carregamento global de KaTeX/fontes é um alvo claro de otimização.

### 2.3 Log SQL

Foi executado:

```sh
mvn -f backend/pom.xml test -Dtest=QuestionApiIntegrationTest -Dlogging.level.org.hibernate.SQL=DEBUG
```

O teste passou. No log SQL foi possível observar o padrão de N+1: para cada chamada de listagem, o backend busca questões por `skill_id`/`difficulty`; depois, para cada questão, busca a skill associada, a versão corrente e as opções. Com duas questões por resposta, isso é aproximadamente `1 + 2 * 3` consultas por chamada, sem contar setup dos dados.

## 3. Pontos fortes

1. **Build simples e rápido.** Compilar o frontend levou menos de 600 ms na máquina local.
2. **Agregações parciais já existem.** `SkillService` usa contagens em lote para `questionCount` e `difficultyCounts` (`SkillService.java:35-54`).
3. **`open-in-view=false`.** Reduz sessão JPA aberta durante serialização (`application.properties:12`).
4. **Arrays derivados não mutam props.** `PracticeLauncher.tsx:28-35` copia antes de embaralhar.
5. **Progresso local tem limites.** Histórico limita a 1.000 tentativas e 50 sessões (`progress.ts:20-23`).
6. **`Promise.all` nas páginas de contexto.** Lição/prática iniciam descoberta de contexto e recurso principal em paralelo (`lesson/page.tsx:15-18`; `questions/page.tsx:13-16`).
7. **Sem imagens pesadas.** A identidade visual é SVG inline; não há imagens raster grandes no caminho crítico.

## 4. Achados detalhados

### PERF-01 — Fan-out HTTP e N+1 nas páginas de conteúdo

**Severidade: alta. Tipo: forma de consultas inadequada à escala.**

#### Evidências

- `loadSubjectOverviews()` faz `listSubjects()` e depois `listSkills()` para cada subject (`frontend/src/lib/content.ts:44-61`).
- Cada `listSkills` dispara três operações de base + consultas de pré-requisitos por skill (`SkillService.java:35-85`).
- `QuestionService.toDto()` busca versão e opções por questão (`QuestionService.java:58-79`).
- Lição e prática chamam `findSkillContext` além do recurso principal (`lesson/page.tsx:12-18`; `questions/page.tsx:11-16`).
- `api.ts:11-19` usa `cache: 'no-store'`.

#### Impacto estimado com catálogo atual

Usando 34 subjects, 434 skills e 400 pré-requisitos:

- `loadSubjectOverviews()` gera **35 chamadas HTTP** (`1 + 34`).
- Estimativa SQL do roadmap: `1 + 34 * 3 + 434 + 400` ≈ **937 consultas**, dependendo de skills sem pré-requisito e do cache de sessão.
- Como `Promise.all` é usado, as 34 chamadas podem chegar ao backend quase simultaneamente, aumentando pressão no pool.

Para listagem de `N` questões, a forma atual é aproximadamente `1 + 2N` consultas SQL. Com uma habilidade de 100 questões, seriam ~201 consultas só para uma resposta de API.

#### Recomendação

1. Criar endpoint agregado de roadmap: subjects + skills + contagens + pré-requisitos em uma ou poucas respostas.
2. Criar endpoint de contexto por `skillId` para lição/prática.
3. Resolver versões e opções com consultas em lote ou fetch join por conjunto de questões.
4. Aplicar paginação ou limite real nas listagens.
5. Medir no PostgreSQL com `EXPLAIN ANALYZE` e só então otimizar cache.

#### Critério de aceite

Painel, trilha e prática não ultrapassam um limite declarado de chamadas HTTP por tela e as consultas principais ficam em conjuntos, não em loop por item.

---

### PERF-02 — Sessão de prática carrega todo o banco da skill no cliente

**Severidade: alta. Tipo: custo de transferência e latência.**

#### Evidências

- `PracticeLauncher.tsx:126-152` chama `api.listQuestions(skillId, difficulty)`, recebe todas as questões, embaralha e corta em 5, 10 ou 20.
- Cada questão inclui enunciado completo e todas as opções (`QuestionDTO.java:8-13`).
- O backend não recebe parâmetro de quantidade nem amostragem (`QuestionController.java:23-28`).
- O runner então registra cada tentativa no navegador (`PracticeRunner.tsx:145-172`).

#### Impacto

Uma sessão de 10 questões pode baixar 50, 100 ou todas as questões da habilidade, inclusive enunciados LaTeX e opções. Isso aumenta latência, payload e trabalho de JSON parsing no cliente. Também expõe mais conteúdo do que o necessário para a sessão.

#### Recomendação

1. Criar endpoint de sessão que receba `skillId`, `difficulty`, `count` e critério de embaralhamento/ordenação.
2. Embaralhar e limitar no backend, com seed se for necessário reproduzir sessão.
3. Carregar questões por página/chunk durante a sessão, se for importante impedir antecipação.
4. Manter a correção no servidor.

#### Critério de aceite

Uma sessão de 10 questões transfere aproximadamente 10 questões, não todas as questões da skill.

---

### PERF-03 — Páginas dinâmicas + `no-store` eliminam as oportunidades óbvias de cache

**Severidade: alta condicional. Tipo: estratégia de cache ausente.**

#### Evidências

- Todas as páginas de conteúdo declaram `export const dynamic = 'force-dynamic'`.
- `request()` em `api.ts:11-19` usa `cache: 'no-store'` para todas as chamadas.
- O conteúdo é derivado de `content/` e muda somente quando o importador roda; não muda por requisição de usuário.
- Não há revalidação por tag, ISR nem cache HTTP documentado.

#### Impacto

Cada acesso repete todo o fan-out e todas as consultas, mesmo sem mudança de conteúdo. Com deploy em plataforma gratuita, isso aumenta custo, cold start percebido e chance de limites de uso.

#### Recomendação

1. Classificar dados: conteúdo estável vs resultado de tentativa.
2. Para conteúdo, usar cache por rota/`revalidate` ou cache HTTP curto, invalidando via tag/rebuild após importação.
3. Não cachear correção nem dados sensíveis; hoje progresso é local.
4. Considerar pré-renderização com `generateStaticParams` para subjects/skills quando o catálogo for estável.
5. Registrar invalidação no release job do importador.

#### Critério de aceite

Requisições repetidas ao mesmo conteúdo em curto período não geram o mesmo fan-out completo, e a invalidação após importação é comprovada.

---

### PERF-04 — Progresso local é recalculado repetidamente no render

**Severidade: média. Tipo: custo frontend e clareza de fluxo.**

#### Evidências

- `Dashboard.tsx:22-88` calcula semana, disciplina mais estudada, desempenho por disciplina e pontos fracos a cada render.
- `attemptsForSkills()` faz `filter` sobre todas as tentativas por disciplina/subject (`progress.ts:110-113`).
- `weakSkills` percorre todas as skills de todos os subjects e chama `attemptsForSkill` para cada uma (`Dashboard.tsx:71-88`).
- `TrailDetail.tsx:55-81` chama `attemptsForSkill` para a skill e novamente para cada pré-requisito dentro do render.
- Não há memoização das agregações nem pré-processamento por `skillId`.

#### Impacto

Com 1.000 tentativas e 434 skills, cada varredura ingênua pode examinar centenas de milhares de itens por render. Ainda é tolerável, mas cresce com o histórico e o catálogo. Mais importante, a lógica duplicada torna difícil prever o custo de mudanças de UI.

#### Recomendação

1. Indexar tentativas por `skillId` uma vez por mudança de histórico.
2. Extrair um hook/presenter que calcula todos os resumos em uma passagem.
3. Usar `useMemo` somente se o custo for demonstrado, preferindo pré-indexar dados.
4. Evitar múltiplas chamadas idênticas para a mesma skill no mesmo render.

#### Critério de aceite

Agregações por skill/disciplina são derivadas de um índice ou estrutura pré-calculada, não de `filter` repetido sobre o array completo.

---

### PERF-05 — KaTeX/fontes globais e Markdown sem memoização

**Severidade: média. Tipo: peso inicial e trabalho redundante.**

#### Evidências

- `layout.tsx:4` importa `katex/dist/katex.min.css` no root layout, afetando todas as rotas.
- `globals.css:1` usa `@import url(...)` para fontes externas Google, criando dependência de rede no caminho crítico.
- `MarkdownRenderer.tsx:24-30` chama `parseBlocks(markdown)` a cada render.
- `MarkdownRenderer.tsx:247-258` chama `katex.renderToString` para cada bloco/fragmento matemático.
- `PracticeRunner` re-renderiza statement e opções conforme estado de seleção/submissão muda (`PracticeRunner.tsx:210-256`).

#### Impacto

O CSS/JS do KaTeX e as fontes entram no caminho de páginas que talvez não tenham matemática. Em páginas com matemática, o mesmo Markdown pode ser reparseado a cada mudança de estado. Isso aumenta TTFB/LCP no primeiro caso e trabalho de render no segundo.

#### Recomendação

1. Usar `next/font` com fallback local em vez de `@import` externo.
2. Escopar CSS de KaTeX ou garantir que o bundle por rota precise dele apenas onde há conteúdo matemático.
3. Memoizar `parseBlocks(markdown)` e, se necessário, o HTML gerado por LaTeX após medir.
4. Avaliar `React.memo` para o componente de enunciado quando props não mudarem.
5. Medir LCP e mudança de layout antes/depois.

#### Critério de aceite

Páginas sem matemática não carregam desnecessariamente os assets de KaTeX/fontes, e páginas com matemática não reprocessam o mesmo Markdown em cada render.

---

### PERF-06 — Pool JDBC e timeouts não estão configurados

**Severidade: média. Tipo: estabilidade sob concorrência.**

#### Evidências

- `application.properties:15-20` define datasource, mas não configura HikariCP.
- Não há `maximum-pool-size`, `connection-timeout`, `validation-timeout`, `max-lifetime` nem statement timeout.
- `PERF-01` pode gerar dezenas de chamadas paralelas por tela, cada uma com múltiplas consultas.

#### Impacto

Sob concorrência, o pool padrão pode não acompanhar o fan-out do frontend, gerando espera, aquisição lenta de conexão ou falhas. Sem timeout explícito, requisições podem ficar presas por tempo indefinido.

#### Recomendação

1. Definir pool compatível com o plano de banco e concorrência esperada.
2. Configurar timeout de conexão e validação.
3. Configurar statement/idle-in-transaction timeout no PostgreSQL.
4. Monitorar pool e consultas lentas antes de aumentar tamanho.
5. Não usar pool maior como substituto para eliminar N+1.

#### Critério de aceite

Carga moderada simulada não exaure pool nem mantém requisições pendentes sem timeout.

---

### PERF-07 — Descoberta de contexto por skill varre subjects

**Severidade: baixa. Tipo: latência adicional.**

#### Evidências

- `findSkillContext()` percorre `subjects` e chama `api.listSkills` até encontrar a skill (`content.ts:64-76`).
- É usado em lição e prática, além do recurso principal (`lesson/page.tsx:15-18`; `questions/page.tsx:13-16`).

#### Impacto

No pior caso, a skill está no último subject e a página espera ~34 chamadas sequenciais antes de mostrar título/disciplina. Como a chamada principal é paralela, o conteúdo pode aparecer antes, mas o breadcrumb volta depois.

#### Recomendação

1. Criar endpoint `/api/skills/{skillId}/context` retornando subject e skill diretamente.
2. Ou incluir contexto na resposta de lição/questões.
3. Evitar varredura no cliente/servidor Next.

---

### PERF-08 — Importador grava item por item

**Severidade: baixa. Tipo: tempo de release/importação.**

#### Evidências

- Para cada skill, o importador executa upsert e depois um upsert por pré-requisito (`ContentImporter.java:104-116`).
- Para cada questão, executa upsert, um upsert por skill vinculada, upsert de versão e um upsert por opção (`ContentImporter.java:379-473`).
- Não há batch JDBC.

#### Impacto

Com catálogo pequeno, o tempo é aceitável. Com milhares de questões e múltiplos subjects, a importação em rede para Neon pode se tornar lenta e ocupar transação por mais tempo.

#### Recomendação

1. Usar `addBatch()`/`executeBatch()` para pré-requisitos, `question_skill` e opções.
2. Medir tempo total e por operação.
3. Manter transação única apenas se o volume não gerar transação longa demais; caso contrário, usar staging e troca atômica de catálogo.

---

### PERF-09 — Sem análise de bundle/profiling configurada

**Severidade: baixa. Tipo: observabilidade de performance.**

#### Evidências

- O build atual não expõe tamanho por rota na saída usada.
- Não há bundle analyzer configurado no projeto.
- Não há script de profiling de LCP/INP/CLS nem performance budget.

#### Impacto

Otimizações de bundle e render seriam guiadas por estimativa em vez de medida. Isso aumenta risco de `useMemo`/`React.memo` preventivos.

#### Recomendação

1. Habilitar a ferramenta de análise de bundle compatível com a versão do Next.
2. Definir performance budget por rota (JS inicial, CSS e assets).
3. Adicionar testes de Lighthouse/Web Vitals em ambiente controlado, não como única referência.
4. Registrar medições antes/depois de otimizações.

## 5. Matriz de caminhos críticos

| Caminho | Chamadas HTTP | Consultas SQL estimadas | Custo frontend | Prioridade |
|---|---:|---:|---|---|
| Painel `/` | 1 + S | ~1 + S * (3 + K + P) | agregações repetidas | alta |
| Trilha `/subjects` | 1 + S | mesma base | agrupamento por disciplina | alta |
| Detalhe de subject | 1 + S | mesma base | agregações por skill | alta |
| Prática `/praticar` | 1 + S | mesma base | listas derivadas | alta |
| Lição por skill | 2 + descoberta | lição + descoberta | parse Markdown | média |
| Listar questões | 1 | ~1 + 2N | parse JSON/options | alta |
| Iniciar sessão | 1 | ~1 + 2N | embaralhar/cortar tudo | alta |
| Corrigir questão | 1 | consulta questão + versão + opção | registro local | baixa |

`S` = número de subjects; `K` = skills do subject; `P` = pré-requisitos retornados; `N` = questões retornadas.

## 6. Relação com outras auditorias

- `ARQ-05` em `01-arquitetura.md` identifica a mesma forma de consulta sob o ângulo de fronteiras e contratos.
- `DB-04` em `04-banco-de-dados.md` trata índices e constraints.
- `CQ-05`/`CQ-06` em `02-codigo.md` tratam duplicação e componentes grandes que também dificultam otimização.

Esta auditoria não repete o diagnóstico de arquitetura: o foco aqui é custo de execução e medidas.

## 7. Ordem recomendada de tratamento

1. **Eliminar N+1 e fan-out** (PERF-01) com endpoints agregados e consultas em lote.
2. **Mover seleção de sessão para o backend** (PERF-02).
3. **Definir política de cache/ISR** (PERF-03) com invalidação após importação.
4. **Indexar e pré-calcular progresso local** (PERF-04).
5. **Reduzir peso inicial de KaTeX/fontes** (PERF-05).
6. **Configurar pool/timeouts** (PERF-06).
7. Melhorar descoberta de contexto, batch do importador e observabilidade (PERF-07 a PERF-09).

## 8. Limitações

- Não houve benchmark HTTP, Lighthouse, Core Web Vitals em produção-like, profiling de CPU/memória ou carga no banco.
- O log SQL cobre um teste específico com duas questões; não mede o painel com 34 subjects.
- O tamanho de `.next/static` inclui todos os assets e não foi mapeado por rota.
- As fórmulas são derivadas do código e do catálogo versionado, não de medição em produção.
- Nenhum arquivo de produção foi alterado; apenas este relatório foi criado.

## 9. Conclusão

O app é rápido o suficiente hoje, mas a escalabilidade depende de mudanças de forma, não de tunar parâmetros. As prioridades claras são: **consultar em conjuntos, selecionar sessão no backend, cachear conteúdo estável e reduzir assets globais**. Isso reduz latência, payload e custo antes de o catálogo crescer.
