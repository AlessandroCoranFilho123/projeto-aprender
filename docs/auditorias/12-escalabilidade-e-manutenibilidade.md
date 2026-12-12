# Auditoria 12 — Escalabilidade e Manutenibilidade

## 1. Identificação e resultado executivo

| Campo | Valor |
|---|---|
| Data | 11/12/2026 |
| Baseline | branch `master`, commit `49eec5a` |
| Técnica | Revisão de módulos, contratos, conteúdo, dados, automação, documentação, operação e fluxo de contribuição |
| Resultado | **Boa base monolítica para começar, mas ainda não preparada para catálogo grande, muitos autores e evolução constante** |
| Achados | 3 altos, 4 médios, 2 baixos |
| Escopo | Escala de conteúdo, API, dados, frontend, testes, CI/CD, observabilidade, contribuição |
| Foco | Capacidade de crescer sem degradar qualidade ou exigir rewrite |

A base atual é boa para 34 subjects e 434 skills. Mas o produto tende a crescer para centenas de skills e milhares de questões, múltiplas disciplinas e múltiplos autores. Nesse cenário, os pontos críticos são: reconciliação de conteúdo, contratos API versionados, paginação/cache, índices/constraints, testes e CI. Não é necessário adotar microserviços: é necessário consolidar o monolito com fronteiras claras.

### Sumário priorizado

| ID | Severidade | Achado |
|---|---|---|
| ESC-01 | **Alta** | Importador sem reconciliação global impede catálogo confiável em escala |
| ESC-02 | **Alta** | API sem versionamento, OpenAPI, paginação e cache crescerá de forma frágil |
| ESC-03 | **Alta** | Catálogo com pouca prática: 28 questões para 434 skills não escala em valor |
| ESC-04 | **Média** | Schema/índices/constraints não estão desenhados para escala |
| ESC-05 | **Média** | Frontend com páginas dinâmicas e `no-store` não escala em latência/custo |
| ESC-06 | **Média** | Sem CI/CD e cobertura suficiente para refatorar em equipe |
| ESC-07 | **Média** | Acoplamento de código e repetição em frontend/backend dificulta evolução |
| ESC-08 | **Média** | Sem observabilidade e operação para detectar degradação |
| ESC-09 | **Baixa** | Sem modularização de disciplinas/futuros idiomas |
| ESC-10 | **Baixa** | Sem documentação e automação de atualização de dependências |

## 2. Baseline atual

| Dimensão | Valor |
|---|---:|
| Subjects de matemática | 34 |
| Skills | 434 |
| Lições | 434 |
| Arquivos de questões | 1 |
| Questões | 28 |
| Backend Java | 35 classes produção |
| Importador Java | 6 classes produção |
| Frontend TS/TSX | 28 arquivos |
| Testes backend | 8 |
| Testes frontend | 7 |
| Testes importador | 0 |
| Cobertura backend | 41,2% linhas |
| CI/CD | ausente |
| Observabilidade | ausente |

## 3. Pontos fortes para escala

1. **Monorepo simples.** `frontend`, `backend`, `content`, `tools`, `docs`, `database` separam bem as responsabilidades.
2. **Conteúdo versionado em Git.** Facilita revisão, rollback e contribuição.
3. **Banco apenas de conteúdo.** Sem login/dados pessoais, simplifica scale-out.
4. **Backend pequeno e organizado.** Controller/service/repository é suficiente para crescer.
5. **Identidade determinística de conteúdo.** IDs derivados de código estável.
6. **Importador com transação única.** Evita escrita parcial em caso de erro.
7. **Ferramenta de conteúdo separada.** Permite evolução sem acoplar backend.
8. **Sem dados pessoais.** Reduz risco e complexidade de compliance.
9. **Conteúdo teórico está amplamente coberto.** 434 lições mapeiam 434 skills.
10. **Frontend simples e sem lógica de backend.** Não há API routes duplicadas.

## 4. Achados detalhados

### ESC-01 — Importador não reconcilia catálogo global

**Severidade: alta. Tipo: integridade em escala.**

#### Evidências

- `ContentImporter` faz upsert por item, sem remoção global de conteúdo obsoleto.
- Sem validação global de IDs entre todos os subjects.
- Sem validação de IDs globais de questões.
- Sem validação de referências entre disciplinas.
- Sem decisão explícita de DAG global ou local.
- Sem teste de reconciliação.

#### Impacto

Em catálogo pequeno, upserts funcionam. Em catálogo grande com muitos autores, inconsistência e conteúdo órfão se acumulam e o banco deixa de ser projeção confiável de `content/`.

#### Recomendação

1. Definir importação como snapshot completo: staging + upsert + delete/soft-delete.
2. Validar todo o catálogo antes de qualquer escrita.
3. Validar IDs globais e referências entre disciplinas.
4. Definir se pré-requisitos são globais ou por disciplina.
5. Publicar resultado como transação única.
6. Testar importação/reimportação e remoção de conteúdo.

---

### ESC-02 — API sem versionamento/contrato/paginação/cache

**Severidade: alta. Tipo: evolução de produto.**

#### Evidências

- Sem OpenAPI/Swagger/contrato versionado.
- Sem `/api/v1/`.
- Sem paginação em listagens de skills/subjects.
- Sem cache HTTP ou revalidação.
- Sem schema de resposta padronizado.
- Frontend duplica tipos TypeScript.

#### Impacto

Cada mudança de DTO pode quebrar frontend invisívelmente. Em catálogo grande, listagens sem paginação/caching ficam lentas e caras.

#### Recomendação

1. Definir contrato OpenAPI ou equivalente.
2. Adicionar versionamento `/api/v1/`.
3. Adicionar paginação em endpoints de listagem.
4. Definir cache HTTP/revalidation para conteúdo estável.
5. Gerar tipos frontend ou usar contract tests.
6. Padronizar erros/códigos HTTP.

---

### ESC-03 — Catálogo com pouco conteúdo prático

**Severidade: alta. Tipo: produto e escala de valor.**

#### Evidências

- 434 skills, apenas 8 com questões.
- 28 questões no total.
- 426 skills sem nenhuma questão.

#### Impacto

Escalar quantidade de lições não aumenta valor pedagógico se a prática não acompanha. O produto deixa de cumprir objetivo central de recuperação ativa.

#### Recomendação

1. Definir meta mínima de questões por skill.
2. Priorizar questões antes de criar novos subjects.
3. Impedir publicar subject sem questões em skills, se essa for regra.
4. Adicionar pipeline de revisão de conteúdo.
5. Usar content coverage como métrica operacional.

---

### ESC-04 — Schema/índices/constraints não estão desenhados para escala

**Severidade: média. Tipo: dados.**

#### Evidências

- Índices não refletem consultas de listagem/contagem.
- Sem índice parcial/unique em `question_version.is_current`.
- Sem check constraints para `type`, `difficulty`, `order_index`.
- Sem índice em `question_skill(skill_id)` para consulta reversa.
- Sem índice em `content_node(type, discipline, order_index)`.

#### Impacto

Com catálogo pequeno funciona, mas com centenas/milhares de questões e múltiplas disciplinas, consultas e integridade degradam.

#### Recomendação

1. Adicionar índices compostos para consultas reais.
2. Adicionar índice único parcial para versão corrente.
3. Adicionar check constraints para campos fechados.
4. Definir política de remoção/atualização de conteúdo.
5. Medir no PostgreSQL com `EXPLAIN ANALYZE`.

---

### ESC-05 — Frontend dinâmico + `no-store` não escala

**Severidade: média. Tipo: performance e custo.**

#### Evidências

- Páginas de conteúdo usam `force-dynamic`.
- `api.ts` usa `cache: 'no-store'`.
- `loadSubjectOverviews()` faz fan-out para cada subject.
- `findSkillContext()` varre subjects sequencialmente.
- `PracticeLauncher` carrega todas as questões de skill e corta no cliente.
- Sem cache HTTP/revalidation/ISR.

#### Impacto

Cada acesso pode gerar fan-out HTTP e múltiplas consultas, mesmo sem mudança de conteúdo. Em catálogo grande e tráfego maior, latência e custo degradam.

#### Recomendação

1. Criar endpoint agregado de roadmap.
2. Usar cache/revalidation/ISR para conteúdo estável.
3. Adicionar endpoint de sessão que embaralha/corta no backend.
4. Adicionar contexto por skill, sem varredura de subjects.
5. Reduzir assets globais de KaTeX/fontes.

---

### ESC-06 — Sem CI/CD e cobertura suficiente para refatorar em equipe

**Severidade: média. Tipo: manutenção.**

#### Evidências

- Nenhum `.github/workflows`.
- Cobertura backend 41,2%, importador sem teste, frontend sem cobertura.
- Lint/formatador/SpotBugs ausentes.
- Docs aspiracionais sobre ferramentas não implementadas.

#### Impacto

Contribuidores podem introduzir regressões silenciosas. Refatoração maior fica arriscada.

#### Recomendação

1. Criar CI com build/testes/lint/cobertura/scan.
2. Definir metas de cobertura por área.
3. Rodar validação de conteúdo e dependências.
4. Tornar PR obrigatório.
5. Tornar build/testes determinísticos.

---

### ESC-07 — Acoplamento e repetição em frontend/backend

**Severidade: média. Tipo: manutenibilidade.**

#### Evidências

- Agrupamento por disciplina é repetido em múltiplos componentes.
- Limiares de status duplicados em tela/trilha.
- `ContentImporter` concentra parser, validador, SQL e report.
- `QuestionService` mistura correção e parsing de JSON.
- Renderer Markdown/LaTeX complexo e sem testes dedicados.
- DTOs duplicados em frontend/backend.

#### Impacto

Mudanças podem exigir tocar vários arquivos e ainda gerar inconsistência.

#### Recomendação

1. Extrair domínio de progresso/status para módulo único.
2. Extrair parser/validador do importador.
3. Criar modelo/DTOs compartilhados ou contrato OpenAPI.
4. Definir regra de correção central.
5. Adicionar testes para regras críticas.

---

### ESC-08 — Sem observabilidade/operação

**Severidade: média. Tipo: detecção de degradação.**

#### Evidências

- Sem logging estruturado, métricas, tracing, alertas.
- Sem runbook, health/monitoramento de importador.
- Sem métricas de cobertura de conteúdo.
- Sem monitoramento de tempo de resposta/erros.

#### Impacto

Degradação só é percebida pelo usuário, não pelo time.

#### Recomendação

1. Adicionar logging estruturado sem PII.
2. Expor métricas via Micrometer em ambiente controlado.
3. Adicionar tracing por request.
4. Monitorar taxa de erro, latência, uso de pool, importação, conteúdo.
5. Criar runbook para incidentes.

---

### ESC-09 — Sem modularização para disciplinas/idiomas futuros

**Severidade: baixa. Tipo: extensibilidade.**

#### Evidências

- Model assumes mathematics/current structure.
- Sem decisão para multi-idioma/idioma.
- Sem seleção de UI locale.
- Sem ADR para extensão de disciplina.

#### Impacto

Cada disciplina futura pode exigir mudanças estruturais além de conteúdo.

#### Recomendação

1. Definir ADR para extensão de disciplina.
2. Modelar subject/diciplina como dados, não código.
3. Definir camada de extensão de tipos de questão e habilidades.
4. Preparar i18n só quando necessário, não agora.

---

### ESC-10 — Sem automação de dependências/documentação

**Severidade: baixa. Tipo: manutenção.**

#### Evidências

- Sem Dependabot/CI de updates.
- Sem política de atualização/upgrade.
- Sem changelog automático.
- Sem releaser automatizado.

#### Impacto

Dependências acumulam desatualização e mudanças ficam frágeis.

#### Recomendação

1. Ativar Dependabot.
2. Definir política de upgrade e changelog.
3. Automatizar release/versionação.
4. Documentar política de compatibilidade.

## 5. Cenário de crescimento

| Cenário | Risco atual | Ação prioritária |
|---|---|---|
| 100 skills | Gerenciável | CI + testes |
| 1.000 skills | Moderado | reconciliação + contrato API + paginação |
| 10.000 questões | Alto | índices/constraints + cache + agregações |
| Múltiplas disciplinas | Alto | modularização + ADR extensão |
| Múltiplos autores | Alto | docs conteúdo + CI + revisão |
| Deploy público | Alto | rate limit + observabilidade + ops |
| Multi-idioma | Alto | decisão/ADR antes de implementar |

## 6. Arquitetura-alvo recomendada

- Manter monolito, sem microserviços.
- Definir camada de conteúdo (importador) com validação e reconciliação.
- Definir API versionada e contrato OpenAPI.
- Definir cache/ISR/paginação no frontend/backend.
- Definir índices/constraints para conteúdo.
- Definir testes de regra central, importador e UI.
- Definir CI/CD com build/testes/scan/observabilidade.
- Definir ADR para extensão de disciplinas/idiomas.
- Manter dados locais apenas no navegador enquanto não houver login.

## 7. Plano de evolução

| Fase | Objetivo |
|---:|---|
| 1 | CI, testes e contrato API |
| 2 | Reconciliação global de conteúdo |
| 3 | Cobertura de questões por skill |
| 4 | Cache/ISR/paginação |
| 5 | Observabilidade |
| 6 | Extensão multi-disciplina |
| 7 | Multi-idioma e novos tipos de questão |

## 8. Limitações

- Não houve simulação de carga, Lighthouse, profiling ou PostgreSQL real.
- Sem escala multi-usuário ou multi-idioma.
- Estimativas dependem de catálogo atual e comportamento atual do código.
- Apenas este relatório foi criado.

## 9. Conclusão

O monorepo é um bom começo, mas precisa consolidar contrato, reconciliação de conteúdo, testes e observabilidade antes de escalar. Prioridade: transformar o produto em sistema sustentável por múltiplos autores, com conteúdo confiável, API versionada e frontend/cache ajustados.
