# Auditoria 11 — Documentação

## 1. Identificação e resultado executivo

| Campo | Valor |
|---|---|
| Data | 11/12/2026 |
| Baseline | branch `master`, commit `49eec5a` |
| Técnica | Revisão de README, docs, ADRs, scripts e consistência com código real |
| Resultado | **Documentação bem organizada e clara, mas mistura estado real e aspiracional; faltam guias operacionais, API e decisões recentes** |
| Achados | 3 altos, 3 médios, 2 baixos |
| Escopo | README, docs, ADRs, conteúdo, CONTRIBUTING, UI, DATABASE, ROADMAP, arquitetura |

A documentação é boa em visão de produto e decisões. O problema é que vários pontos descrevem ferramentas/fluxos ainda não implementados como se estivessem prontos, e faltam guias para operação e contribuição técnica. Não é documentação ruim: precisa ser atualizada e complementada.

### Sumário priorizado

| ID | Severidade | Achado |
|---|---|---|
| DOC-01 | **Alta** | Documentação aspiracional sobre ferramentas não implementadas |
| DOC-02 | **Alta** | Sem documentação de API/contrato |
| DOC-03 | **Alta** | Sem guia de operação/deploy/runbook |
| DOC-04 | **Média** | Sem documentação do importador e formato de conteúdo |
| DOC-05 | **Média** | Sem documentação de testes e cobertura |
| DOC-06 | **Média** | Sem documentação de segurança/observabilidade |
| DOC-07 | **Baixa** | Sem índice de documentação central |
| DOC-08 | **Baixa** | Sem guia multiplataforma de desenvolvimento local |

## 2. Documentação existente

| Arquivo | Papel atual |
|---|---|
| `README.md` | Visão geral, decisões, estrutura, começo, roadmap, segurança, licença |
| `docs/ARCHITECTURE.md` | Visão geral, diagramas, camadas, hospedagem, stack |
| `docs/DATABASE.md` | DER, justificativa de tabelas, integridade, limite Neon |
| `docs/PEDAGOGY.md` | Métodos de aprendizagem, evidência, questões e gabarito |
| `docs/ROADMAP.md` | Fases e escopo |
| `docs/UI.md` | Rotas, progresso local, correção, CORS, acessibilidade |
| `docs/CONTRIBUTING.md` | Fluxo de contribuição, testes, regras |
| `docs/adr/0001`–`0011` | Decisões arquiteturais |
| `PROMPT_OPENCODE_APRENDER_MAIS.md` | Escopo inicial e requisitos |

Há 17 arquivos em `docs`, incluindo 11 ADRs. A documentação é em pt-BR e segue regra de código em inglês.

## 3. Pontos fortes

1. **Documentação em pt-BR coerente** e código em inglês, conforme regra declarada.
2. **ADRs existem e têm contexto/decisão/consequência.**
3. **Aviso de ausência de login e limitações de v1 está claro.**
4. **`docs/DATABASE.md` tem DER e justificativa de cada tabela.**
5. **`docs/PEDAGOGY.md` separa método implementado vs futuro.**
6. **`docs/UI.md` documenta rotas, progresso local, correção e acessibilidade.**
7. **`README.md` cobre começo rápido e segurança.**
8. **`CONTRIBUTING.md` define fluxo de PR, Conventional Commits e testes locais.**
9. **`docs/ROADMAP.md` está organizado por fases e fora de escopo.**
10. **Regras de gabarito/correção são explícitas em vários documentos.**

## 4. Achados detalhados

### DOC-01 — Documentação aspiracional aparece como estado real

**Severidade: alta. Tipo: precisão e confiabilidade.**

#### Evidências

- `docs/ARCHITECTURE.md:99-100` diz backend com JUnit 5, Mockito, Testcontainers, Spotless/SpotBugs; frontend com Vitest, Playwright.
- `docs/adr/0010-stack-tecnologica.md:14-18` diz Testcontainers, Spotless/SpotBugs, Vitest/Playwright.
- Auditoria 2 mostrou Spotless/SpotBugs ausentes nos POMs, lint frontend quebrado, sem config ESLint.
- Auditoria 4 mostrou testes em H2, não PostgreSQL real.
- Auditoria 6 mostrou 0 testes no importador, cobertura backend 41,2%, sem Playwright.
- `docs/ARCHITECTURE.md:101` diz GitHub Actions planejado.
- `docs/CONTRIBUTING.md:48` confirma que CI ainda não está configurado.
- `docs/ROADMAP.md:42` cita Spotless, ESLint, Prettier; apenas `tsc` está funcional.

#### Impacto

Contribuidor pode pensar que ferramentas estão ativas. Auditoria/CI se tornam mais difíceis e a documentação perde confiança.

#### Recomendação

1. Separar claramente **implementado**, **parcialmente implementado** e **planejado**.
2. Atualizar stack para refletir apenas o que existe.
3. Onde algo é intencionalmente desativado, registrar motivo em ADR.
4. Adicionar badge/checkbox “em construção” nos itens futuros.

---

### DOC-02 — Sem documentação de API/contrato

**Severidade: alta. Tipo: contribuição e manutenção.**

#### Evidências

- Não há `docs/API.md`, OpenAPI/Swagger ou contrato de erro.
- Endpoints existem, mas documentação só cita parcialmente em `UI.md`.
- Auditoria 7 identificou divergência TypeScript/Java, falta de fonte de verdade.
- Sem spec, mudanças no DTO podem quebrar frontend invisívelmente.

#### Impacto

Difícil evoluir API, testar contratos ou adicionar cliente alternativo. Difícil garantir compatibilidade.

#### Recomendação

1. Criar `docs/API.md` ou OpenAPI.
2. Documentar endpoints, métodos, parâmetros, payload, resposta, status, erros.
3. Gerar tipos frontend a partir do OpenAPI ou adicionar contract test.
4. Definir padrão de erro e código HTTP.
5. Documentar limites de payload/entrada e possíveis códigos.

---

### DOC-03 — Sem guia de operação/deploy/runbook

**Severidade: alta. Tipo: operação.**

#### Evidências

- `docs/ARCHITECTURE.md` menciona Vercel/Render/Neon, mas sem passos.
- Não há `DEPLOY.md`, `RUNBOOK.md`, `OPERATIONS.md`, `SECURITY.md` ou `BACKUP.md`.
- Sem procedimento de migração, rollback, healthcheck, backup/restore, monitoramento, incidente, limites e custo.
- Sem `docs/DEPLOY.md` específico para frontend/backend/database.

#### Impacto

Operação é manual e não auditável. Recuperação de desastre depende de conhecimento não documentado.

#### Recomendação

1. Criar `docs/DEPLOY.md` com passos por ambiente.
2. Criar `docs/OPERATIONS.md` com runbook: health, migração, rollback, importação, backup, restore.
3. Criar `docs/INCIDENT_RESPONSE.md` para erros, indisponibilidade, abuso e vazamento.
4. Documentar variáveis de ambiente por ambiente.
5. Documentar política de log/monitoramento e retenção.
6. Criar checklist de go-live.

---

### DOC-04 — Sem documentação do importador e formato de conteúdo

**Severidade: média. Tipo: contribuição de conteúdo.**

#### Evidências

- `CONTRIBUTING.md` mostra apenas exemplo de questão.
- Não há especificação completa de `skills.yml`, front matter de lição e `questoes.yml`.
- Não há doc sobre IDs, slug, front matter, LaTeX, regras de gabarito, validações, erros e reconciliação.
- Sem doc para adicionar novo subject, skill, lesson ou question.

#### Impacto

Contribuidores podem criar conteúdo inválido, IDs inconsistentes ou recursos ambíguos.

#### Recomendação

1. Criar `docs/CONTENT_SCHEMA.md` com contratos de `skills.yml`, lição e `questoes.yml`.
2. Documentar IDs determinísticos e UUID.
3. Definir formato de front matter e campos obrigatórios.
4. Documentar gabarito por tipo de questão e resposta numérica.
5. Documentar validações, erros comuns e limites.
6. Adicionar exemplos completos e casos de teste.

---

### DOC-05 — Sem documentação de testes e cobertura

**Severidade: média. Tipo: qualidade.**

#### Evidências

- Não há `docs/TESTING.md`.
- Não há política de cobertura mínima nem mapa de testes por camada.
- Sem explicação de quando usar unit/integration/E2E.
- Sem doc para rodar testes backend/importador/frontend separadamente.
- Sem explicação de fixtures/mocks padrão.

#### Impacto

Testes crescem inconsistentemente e cobertura de regra crítica pode ficar insuficiente.

#### Recomendação

1. Criar `docs/TESTING.md` com tipos de teste, cobertura e prioridades.
2. Definir meta de cobertura por área.
3. Documentar comandos locais e CI.
4. Definir padrão de testes de backend, frontend e importador.
5. Documentar fixtures e dados de teste.

---

### DOC-06 — Sem documentação de segurança/observabilidade

**Severidade: média. Tipo: segurança e operação.**

#### Evidências

- README menciona segurança geral, mas não há `SECURITY.md`.
- Sem política de vulnerabilidades, secret scanning, reporting, rate limit, headers, CSP/HSTS.
- Sem `docs/OBSERVABILITY.md`, logging/metrics/tracing.
- Sem política de incidente, backup, restore, PII/LGPD.
- Sem limites de execução e custo.

#### Impacto

Time não tem processo claro para detectar e responder incidentes ou proteger secrets.

#### Recomendação

1. Criar `SECURITY.md` com política de divulgação e processo.
2. Criar `docs/SECURITY.md` com modelo de ameaça e controles.
3. Criar `docs/OBSERVABILITY.md` com log, métricas e alertas.
4. Criar `docs/BACKUP_RECOVERY.md` com RPO/RTO.
5. Documentar rate limiting e plano de abuso.
6. Documentar dados locais e LGPD.

---

### DOC-07 — Sem índice central de documentação

**Severidade: baixa. Tipo: descoberta.**

#### Evidências

- Sem `docs/INDEX.md` ou `docs/README.md` com mapa de documentação.
- README aponta para docs, mas sem índice estruturado.

#### Impacto

Difícil encontrar documento certo rapidamente.

#### Recomendação

Criar `docs/README.md` com lista por tema, status e data.

---

### DOC-08 — Sem guia multiplataforma de desenvolvimento local

**Severidade: baixa. Tipo: acessibilidade para contribuidores.**

#### Evidências

- README enfatiza `start-dev.bat` no Windows e Docker Compose como alternativa.
- Sem instruções dedicadas para Linux/macOS fora do Compose.
- Sem pré-requisitos de JDK/Node/Maven com versões exatas.
- Sem troubleshooting de porta, permissão, .pgdata, Docker, CORS.

#### Impacto

Contribuidor em Linux/macOS precisa inferir passos.

#### Recomendação

1. Criar `docs/DEVELOPMENT.md` com pré-requisitos e passos por SO.
2. Documentar resolução de problemas comuns.
3. Documentar como resetar ambiente local.

## 5. Matriz de cobertura

| Tema | Cobertura atual | Qualidade |
|---|---|---|
| Visão de produto | Boa | Clara |
| Arquitetura | Boa | Clara, mas aspiracional em stack |
| Banco de dados | Boa | DER e regras |
| Pedagogia | Boa | Método e evidência |
| UI/UX | Boa | Rotas, progresso, acessibilidade |
| Roadmap | Boa | Fases e fora de escopo |
| Contribuição | Média | Fluxo e regras, sem schema |
| API/contrato | Fraca | Não existe |
| Importador/formato | Fraca | Apenas exemplo |
| Testes/cobertura | Fraca | Sem política |
| Infra/deploy | Fraca | Só visão geral |
| Operação/runbook | Fraca | Não existe |
| Segurança/observabilidade | Fraca | Menções gerais |
| Acessibilidade | Média | Documenta alguns controles |
| Licença | Boa | MIT código e conteúdo |

## 6. Ordem recomendada

1. Atualizar stack real em ARCHITECTURE/ADR.
2. Criar `docs/API.md` ou OpenAPI.
3. Criar `docs/CONTENT_SCHEMA.md`.
4. Criar `docs/TESTING.md` e política de cobertura.
5. Criar `docs/DEPLOY.md` + `docs/OPERATIONS.md`.
6. Criar `SECURITY.md` + `docs/OBSERVABILITY.md`.
7. Criar `docs/README.md` índice.
8. Criar `docs/DEVELOPMENT.md` multiplataforma.

## 7. Limitações

- Não houve renderização de Mermaid ou verificação automática de links nesta auditoria.
- Não houve revisão de ortografia/gramática automática.
- A qualidade de ADRs foi avaliada por existência/estrutura, não por revisão do conteúdo de cada ADR.
- Apenas este relatório foi criado.

## 8. Conclusão

Documentação é boa em visão e decisões, mas precisa ser atualizada para refletir o estado real e complementada com guias técnicos. Prioridade: API, importador, testes, deploy e operação.
