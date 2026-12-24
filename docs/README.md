# Documentação — projeto-aprender

Este diretório concentra a documentação de produto, arquitetura, operação e qualidade do projeto. O código, os testes e o conteúdo versionado são a fonte de verdade; os documentos descrevem o estado real do repositório, não um estado planejado.

**Última revisão:** 24/12/2026 (inclusão de `CONTENT-REVIEW.md`, rastreio da revisão de qualidade do catálogo).

---

## 1. Por onde começar

| Objetivo | Documento |
|---|---|
| Entender o produto e rodar localmente | [`../README.md`](../README.md) |
| Preparar o ambiente em Windows, macOS ou Linux | [`DEVELOPMENT.md`](DEVELOPMENT.md) |
| Entender a arquitetura e o fluxo de conteúdo | [`ARCHITECTURE.md`](ARCHITECTURE.md) |
| Consumir ou evoluir a API | [`API.md`](API.md) e [`api/openapi.yaml`](api/openapi.yaml) |
| Entender o banco e as migrações | [`DATABASE.md`](DATABASE.md) |
| Criar ou revisar conteúdo | [`CONTENT.md`](CONTENT.md) |
| Rodar testes e interpretar cobertura | [`TESTING.md`](TESTING.md) |
| Revisar segurança, headers e resposta a incidentes | [`SECURITY.md`](SECURITY.md) e [`../SECURITY.md`](../SECURITY.md) |
| Fazer deploy, importar conteúdo e recuperar o banco | [`DEPLOY.md`](DEPLOY.md) |
| Conhecer decisões arquiteturais | [`adr/README.md`](adr/README.md) |
| Acompanhar a remediação das auditorias | [`auditorias/README.md`](auditorias/README.md) |

---

## 2. Mapa da documentação

| Documento | Conteúdo | Público |
|---|---|---|
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Contexto, containers, camadas, fluxo de publicação, stack real e limites | Engenharia |
| [`API.md`](API.md) | Endpoints `/api/v1`, contratos, erros, cache, limites e CORS | Frontend, integrações |
| [`DATABASE.md`](DATABASE.md) | DER, tabelas, invariantes, índices e política de migração | Engenharia, dados |
| [`CONTENT.md`](CONTENT.md) | Formato de `content/`, IDs, validação, importação e reconciliação | Conteúdo, engenharia |
| [`TESTING.md`](TESTING.md) | Estratégia, comandos, cobertura, fixtures e lacunas conhecidas | Engenharia, QA |
| [`SECURITY.md`](SECURITY.md) | Modelo de ameaça, controles, observabilidade e resposta a incidentes | Engenharia, operação |
| [`DEVELOPMENT.md`](DEVELOPMENT.md) | Pré-requisitos, setup por sistema, Docker e troubleshooting | Contribuidores |
| [`DEPLOY.md`](DEPLOY.md) | Neon, Render, Vercel, importação, deploy contínuo, backup e runbook | Operação |
| [`UI.md`](UI.md) | Rotas, progresso local, correção, CORS e acessibilidade | Produto, frontend |
| [`PEDAGOGY.md`](PEDAGOGY.md) | Métodos de aprendizagem e o que está implementado | Produto, conteúdo |
| [`ROADMAP.md`](ROADMAP.md) | Fases entregues, próximos passos e fora de escopo | Produto |
| [`CONTENT-OBJECTIVES.md`](CONTENT-OBJECTIVES.md) | Disciplinas-alvo (ENEM, vestibulares, concursos) e checagem de repetição de temas | Produto, conteúdo |
| [`CONTENT-REVIEW.md`](CONTENT-REVIEW.md) | Processo e rastreio da revisão de qualidade de todo o catálogo (critérios, lotes, status, progresso) | Conteúdo, QA |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Fluxo de contribuição, commits e regras | Contribuidores |
| [`adr/README.md`](adr/README.md) | Índice das decisões de arquitetura (ADR-0001 a ADR-0021) | Engenharia |
| [`auditorias/README.md`](auditorias/README.md) | Mapa das 12 auditorias, fases e evidências de encerramento | Engenharia, produto |

---

## 3. Regras de manutenção

1. **Estado real, não aspiracional.** Se uma ferramenta, fluxo ou ambiente não existe, ele deve aparecer como planejado, adiado ou fora de escopo, com a decisão registrada.
2. **ADRs são históricas.** Uma decisão aceita não é reescrita; quando muda, recebe uma ADR substituta ou uma nota de implementação datada.
3. **Auditorias são instantâneos.** Os arquivos `auditorias/01` a `12` preservam o baseline `49eec5a`; o status atual fica no `auditorias/README.md` e nos relatórios de reexecução.
4. **Contrato primeiro.** Mudanças de API começam por `docs/api/openapi.yaml`; o frontend gera `src/types/api.generated.ts` e o CI bloqueia drift.
5. **Sem segredos.** Exemplos usam placeholders. Senhas, URLs privadas e tokens ficam no `.env` local ou nas variáveis do Render/Vercel/Neon.
6. **Links verificáveis.** Ao mover um arquivo, atualize o índice, o README e as referências nos demais documentos.

---

## 4. Documentos históricos e artefatos de controle

- [`auditorias/00-consolidacao.md`](auditorias/00-consolidacao.md): lista única dos 89 achados da Fase 0, severidades, causas-raiz e caminho crítico.
- [`auditorias/03-handoff-fases-4-e-6.md`](auditorias/03-handoff-fases-4-e-6.md): decisões da Fase 3 e handoff para as fases seguintes.
- [`auditorias/13-reexecucao-fase-8.md`](auditorias/13-reexecucao-fase-8.md): reexecução das 12 auditorias contra a tag `baseline-auditorias`, com status por achado.
- [`PROMPT_OPENCODE_APRENDER_MAIS.md`](../PROMPT_OPENCODE_APRENDER_MAIS.md): escopo original do produto.
- [`../AGENTS.md`](../AGENTS.md): instruções permanentes para agentes que trabalham no repositório.

---

## 5. Comandos rápidos

```sh
# Backend + importador + frontend (gates completos)
mvn -f backend/pom.xml verify
mvn -f tools/content-importer/pom.xml verify
npm --prefix frontend run format:check
npm --prefix frontend run check:api
npm --prefix frontend run lint
npm --prefix frontend run typecheck
npm --prefix frontend run test:coverage
npm --prefix frontend run build
npm --prefix frontend audit
```

O detalhamento de cada comando, incluindo E2E e validação do catálogo, está em [`TESTING.md`](TESTING.md).
