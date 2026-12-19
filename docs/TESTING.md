# Testes e qualidade — projeto-aprender

Este guia descreve a estratégia de testes, os comandos oficiais e os gates executados localmente e no CI. Um comportamento só é considerado verificado quando existe evidência executável: teste, medição ou build.

---

## 1. Camadas e ferramentas

| Camada | Ferramenta | O que cobre |
|---|---|---|
| Backend unitário | JUnit 5/Jupiter + AssertJ + Mockito | Correção de respostas, serviços, cache, rate limit, configuração |
| Backend de integração | `@SpringBootTest`, MockMvc, Zonky `embedded-postgres` | Contrato REST, schema Flyway real, migração V2, repositórios |
| Backend de contexto | `ApplicationContextTest`, `SchemaLoadTest` | Aplicação sobe e o schema é válido |
| Importador | JUnit + Zonky `embedded-postgres` | Parser, validador, reconciliação, checksum, CLI, banco real |
| Frontend unitário | Vitest + Testing Library + jsdom | Componentes, progresso local, cliente de API, headers |
| Frontend a11y | `jest-axe` | Violações de acessibilidade em componentes-chave |
| Frontend E2E | Playwright (Chromium) | Fluxo real: trilha → lição → prática → correção → histórico |
| Estático | SpotBugs, ESLint, Prettier, `tsc`, `npm audit`, OSV-Scanner, Gitleaks | Defeitos, estilo, tipos, CVEs e segredos |

O backend usa H2 apenas nos testes de contexto (`@SpringBootTest`) e PostgreSQL real (Zonky) nos testes de integração que dependem de SQL/Flyway. O importador usa PostgreSQL real nos testes de reconciliação.

---

## 2. Comandos

### 2.1 Backend

```sh
mvn -f backend/pom.xml test          # testes
mvn -f backend/pom.xml verify        # testes + JaCoCo + SpotBugs + contrato OpenAPI
```

- `verify` é o gate oficial: falha se a cobertura de instruções do backend ficar abaixo de **60%** ou se o SpotBugs (esforço máximo, threshold High) encontrar problema.
- O teste `OpenApiContractTest` regenera `docs/api/openapi.yaml`; o CI falha se o arquivo versionado divergir.
- Relatório de cobertura: `backend/target/site/jacoco/index.html`.

### 2.2 Importador

```sh
mvn -f tools/content-importer/pom.xml test
mvn -f tools/content-importer/pom.xml verify
mvn -f tools/content-importer/pom.xml exec:java "-Dexec.args=--validate-only"
```

- `verify` roda os testes e empacota o jar sombreado.
- `--validate-only` valida o catálogo sem tocar no banco; é o gate de conteúdo do CI.
- `--plan` executa a reconciliação e desfaz (nada é gravado); `--max-delete-percent=NN` e `--allow-empty-snapshot` controlam o freio de remoção em massa (`DeleteGuardTest` cobre a regra).
- Os testes de banco sobem um PostgreSQL embutido próprio; não exigem Docker.

### 2.3 Frontend

```sh
npm --prefix frontend ci
npm --prefix frontend run format:check
npm --prefix frontend run check:api
npm --prefix frontend run lint
npm --prefix frontend run typecheck
npm --prefix frontend run test:coverage
npm --prefix frontend run test:mutation
npm --prefix frontend run build
npm --prefix frontend audit
```

- `test:coverage` exige **65% statements, 55% branches, 75% functions e 65% lines** (configuração em `frontend/vitest.config.mjs`).
- `check:api` regenera `src/types/api.generated.ts` a partir de `docs/api/openapi.yaml` e falha se houver diff. Como compara com o HEAD, rode antes de commitar ou depois de commitar a regeneração.
- `npm audit` deve permanecer em **0 vulnerabilidades**; o CI falha em `high`/`critical`.
- `npm run build` valida Server Components, rotas e o bundle de produção.

### 2.4 E2E

```sh
npm --prefix frontend run test:e2e
```

O comando:

1. roda `next build`;
2. o `globalSetup` sobe o backend com perfil `local` (PostgreSQL embutido + Flyway) se ele ainda não estiver saudável;
3. importa o catálogo de forma idempotente;
4. sobe o frontend de produção e executa o fluxo principal em Chromium;
5. o `globalTeardown` encerra apenas os processos que ele mesmo iniciou.

Quando o próprio setup sobe o backend, ele usa um banco isolado do desenvolvimento (`backend/.pgdata/e2e`, porta `5435`), para nunca reconciliar o banco de dev. Se um backend já estiver em `http://127.0.0.1:8080`, ele é reutilizado **sem** reimportar — pare-o antes se quiser o E2E com banco limpo.

Requisitos: Maven no PATH, Chromium do Playwright instalado (`npx playwright install chromium`). Logs ficam em `frontend/e2e/.logs/` (ignorados pelo Git).

Variáveis úteis:

| Variável | Padrão | Uso |
|---|---|---|
| `E2E_BASE_URL` | `http://localhost:3000` | URL do frontend |
| `E2E_API_URL` | `http://127.0.0.1:8080` | URL do backend |
| `E2E_PG_PORT` | `5435` | Porta do PostgreSQL embutido exclusivo do E2E |
| `CI` | — | Ativa retry, reporter e desativa reutilização de servidor |

### 2.5 Teste de mutação (Stryker)

Cobertura mede se o código foi executado; **mutação mede se os testes falham quando o código quebra**. O Stryker injeta mutantes (troca `>` por `>=`, string por `""`, condição por `true` etc.) na lógica central e roda a suíte contra cada um. Mutante **morto** = algum teste pegou a mudança; **sobrevivente** = nenhum teste percebeu (lacuna real ou mutante equivalente).

```sh
npm --prefix frontend run test:mutation
```

- **Escopo**: módulos de lógica pura com teste dedicado — `src/lib/progress.ts`, `src/lib/simulations.ts`, `src/lib/resourceSeen.ts` e `src/services/api-error.ts`. UI e E2E ficam cobertos por Vitest/Testing Library/Playwright; a mutação foca onde regra de negócio e integridade de dados moram.
- **Análise por teste** (`coverageAnalysis: perTest`): cada mutante roda apenas os testes relacionados, mantendo o gate viável no CI.
- **Gate**: `frontend/stryker.config.json` define `thresholds.break`. Abaixo do limite o Stryker sai com código de falha e o job `mutation` do CI quebra.
- **Mutantes sobreviventes legítimos**: ramos defensivos inalcançáveis em jsdom (`canUseStorage`, fallback de `crypto.randomUUID`, `catch` de storage cheio) e mutantes equivalentes (a mudança não altera o comportamento observável). Fortalecer os testes é sempre preferível a enfraquecer asserts ou elevar o limiar só para passar.
- Relatório HTML em `frontend/reports/mutation/` (gerado localmente e ignorado pelo Git); o CI publica o diretório como artefato quando o job falha.

---

## 3. O que é testado

### Backend

| Arquivo | Foco |
|---|---|
| `QuestionServiceTest` | Múltipla escolha, verdadeiro/falso, numérica, frações, vírgula, versão |
| `QuestionApiIntegrationTest` | POST de tentativa, erros tipados, versão obrigatória/divergente |
| `ContentApiIntegrationTest` | Subjects, skills, lição e cache/ETag |
| `RoadmapApiIntegrationTest` | Agregação do roadmap e limite de consultas |
| `PostgresIntegrationTest` | Schema real, invariantes e migração |
| `SchemaV2MigrationTest` | Reparos e constraints da V2 |
| `OpenApiContractTest` | Geração e integridade do OpenAPI 3.1 |
| `ContentCacheTest`, `RateLimitFilterTest`, `WebConfigTest` | Cache, 429/headers e CORS |
| `ApiRequestLoggingFilterTest` | Log sem corpo/segredo e com `traceId` |

### Importador

| Arquivo | Foco |
|---|---|
| `ContentImporterTest` | Parser, validação global, reconciliação, checksum e publicação |
| `ValidatorTest` | Regras de skill, lição, questão, gabarito e ciclos |
| `YamlLoaderTest` | Limites de YAML e rejeição de entradas perigosas |
| `DatabaseSettingsTest` | Normalização de `postgresql://` e variáveis `APP_DB_*` |

### Frontend

| Arquivo | Foco |
|---|---|
| `PracticeRunner.test.tsx` | Sessão, resposta, correção e próxima questão |
| `PracticeLauncher.test.tsx` | Filtros, contagens e início de sessão |
| `SessionHistory.test.tsx` | Histórico e estatísticas |
| `SessionHistory.a11y.test.tsx` | Violações de acessibilidade (`jest-axe`) |
| `progress.test.ts` | Persistência, migração `attempts:v1` → `v2` e limites |
| `api-error.test.ts` | Mapeamento de `ApiProblem` e mensagens |
| `security-headers.test.js` | CSP/HSTS por ambiente |
| `MarkdownRenderer.test.tsx` | Markdown + KaTeX e ausência de HTML inseguro |

### E2E

`fluxo-principal.spec.ts` percorre: abrir a trilha → abrir a lição → iniciar a prática da skill `nat-add-single-digit` → responder as 5 questões → conferir correção/explicação → concluir a sessão → ver o histórico. A ordem das questões é aleatória; o teste identifica cada uma pelo enunciado.

---

## 4. Fixtures e dados

- **Conteúdo real:** os testes de integração e o E2E importam `content/` (136 subjects, 1.767 skills, 1.767 lições, 17.670 questões). Não há seed SQL separado.
- **LaTeX estrito:** `src/lib/content-math.test.ts` valida todos os blocos `$…$`/`$$…$$` de `content/**/*.md` no KaTeX com `strict: 'error'`; LaTeX inválido quebra o `npm test` do frontend.
- **Banco embutido:** o perfil `local` usa Zonky na porta `5434` e persiste em `backend/.pgdata/dev`; os testes usam instâncias efêmeras; o E2E usa um terceiro banco em `.pgdata/e2e` na porta `5435`.
- **Frontend:** o `localStorage` é limpo entre testes; os testes de progresso usam chaves e formatos reais (`projeto-aprender:attempts:v2`).
- **Determinismo:** ids e checksum são determinísticos; a amostragem de questões é aleatória por design e testada pela quantidade/pertinência, não pela ordem.

---

## 5. Gates do CI

O workflow `.github/workflows/ci.yml` executa em push e pull request:

| Job | Passos |
|---|---|
| `backend` | `mvn verify` + drift do OpenAPI |
| `importer` | `mvn verify` + `--validate-only` |
| `frontend` | `format:check`, `check:api`, `lint`, `typecheck`, `test:coverage`, `analyze-questions`, `depth-build --check`, `check-depth`, `build`, `audit --audit-level=high` |
| `mutation` | `test:mutation` (Stryker, gate de score sobre a lógica central); artefato do relatório HTML em falha |
| `e2e` | build + Playwright/Chromium; artefatos de falha por 7 dias |
| `docker` | build das 3 imagens + `docker compose config` |
| `secrets` | Gitleaks com histórico completo |

O workflow separado `osv-scan.yml` verifica CVEs em backend, importador e frontend. O deploy do backend no Render só é disparado após o workflow `CI` concluir com sucesso em `master` (`deploy-backend.yml`).

---

## 6. Lacunas conhecidas

- **Docker local:** as imagens são construídas apenas no CI; este ambiente de desenvolvimento pode não ter Docker. A validação local do Compose fica limitada a `docker compose config`.
- **Cobertura:** o gate é global, não por pacote. Áreas novas devem trazer testes próprios, mesmo que o total já esteja acima do mínimo.
- **E2E:** cobre o fluxo principal de Fundamentos; não cobre todas as rotas nem todos os tipos de questão do catálogo.
- **Acessibilidade:** `jest-axe` cobre componentes, não páginas completas em navegador real.
- **Performance:** não há teste de carga automatizado; o orçamento atual é verificado por revisão e pelo endpoint agregado `/roadmap`.
- **Banco gerenciado:** a migração e a importação no Neon não são testadas no CI; são validadas no deploy e no smoke test descritos em [`DEPLOY.md`](DEPLOY.md).

---

## 7. Antes de abrir um PR

```sh
mvn -f backend/pom.xml verify
mvn -f tools/content-importer/pom.xml verify
mvn -f tools/content-importer/pom.xml exec:java "-Dexec.args=--validate-only"
npm --prefix frontend run format:check
npm --prefix frontend run check:api
npm --prefix frontend run lint
npm --prefix frontend run typecheck
npm --prefix frontend run test:coverage
node tools/quality/analyze-questions.mjs
node tools/content-generator/depth-build.mjs --check
node tools/quality/check-depth.mjs
npm --prefix frontend run build
npm --prefix frontend audit
git diff --check
```

Se o diff incluir `docs/api/openapi.yaml` ou `src/types/api.generated.ts`, confirme que os dois foram regenerados juntos. Não declare um teste como executado sem colar a saída ou registrar o resultado.
