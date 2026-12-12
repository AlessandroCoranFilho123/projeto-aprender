# Auditoria 08 — Dependências

## 1. Identificação e resultado executivo

| Campo | Valor |
|---|---|
| Data | 11/12/2026 |
| Baseline | branch `master`, commit `49eec5a` |
| Técnica | Revisão de POMs/`package.json`, `npm audit`, `npm outdated`, árvores Maven e verificação de atualizações |
| Resultado | **Nenhuma vulnerabilidade conhecida no frontend, mas versões desatualizadas e inconsistências entre módulos Maven** |
| Achados | 3 altos, 2 médios, 2 baixos |
| Dependências frontend | 20 produção, 506 desenvolvimento |
| Dependências Maven backend | ~120+ transitivas, com destaque para Spring Boot 4.2.0 e Hibernate 7.4.15.Final |
| Dependências importador | 6 diretas e testes JUnit 5.10.0 |

Nenhuma vulnerabilidade crítica foi encontrada. Contudo, o backend usa PostgreSQL 42.7.14 enquanto o importador usa 42.7.15, H2 difere entre módulos (2.5.252 vs 2.2.224) e Jackson/SnakeYAML também divergem entre backend/importador. No frontend, 7 pacotes têm versões mais novas disponíveis, mas não há CVEs.

### Sumário priorizado

| ID | Severidade | Achado |
|---|---|---|
| DEP-01 | **Alta** | Sem escaneamento contínuo de vulnerabilidades no backend/importador |
| DEP-02 | **Alta** | Versionamento Maven inconsistente entre backend e importador |
| DEP-03 | **Alta** | Sem enforcer de versão mínima/compatibilidade Maven-Java |
| DEP-04 | **Média** | 7 pacotes frontend desatualizados sem CVE |
| DEP-05 | **Média** | Dependências de teste divergem entre módulos |
| DEP-06 | **Baixa** | Não há BOM/parent comum para tooling Maven |
| DEP-07 | **Baixa** | Sem lockfile de dependências Java |

## 2. Comandos executados

| Comando | Resultado |
|---|---|
| `npm --prefix frontend audit` | 0 vulnerabilidades |
| `npm --prefix frontend audit --json` | 0 CVEs; 574 deps |
| `npm --prefix frontend outdated` | 7 pacotes desatualizados |
| `mvn -f backend/pom.xml dependency:tree` | árvore obtida |
| `mvn -f tools/content-importer/pom.xml dependency:tree` | árvore obtida |
| `mvn -f backend/pom.xml versions:display-dependency-updates` | atualizações listadas |
| `mvn -f tools/content-importer/pom.xml versions:display-dependency-updates` | atualizações listadas |

## 3. Dependências frontend

### 3.1 Pacotes diretos instalados

| Pacote | Versão |
|---|---|
| `next` | 16.5.1 |
| `react` | 19.3.1 |
| `react-dom` | 19.3.1 |
| `katex` | 0.19.1 |
| `vite` | 8.4.2 |
| `vitest` | 5.1.2 |
| `typescript` | 5.9.3 |
| `tailwindcss` | 3.4.19 |
| `eslint` | 9.39.5 |
| `eslint-config-next` | 16.5.1 |
| `@testing-library/react` | 16.3.3 |
| `@testing-library/jest-dom` | 6.9.1 |
| `jsdom` | 24.1.3 |

### 3.2 Atualizações disponíveis sem CVE

| Pacote | Atual | Latest |
|---|---|---|
| `@testing-library/jest-dom` | 6.9.1 | 8.0.0 |
| `@types/node` | 24.19.5 | 26.6.12 |
| `eslint` | 9.39.5 | 10.17.0 |
| `jsdom` | 24.1.3 | 31.2.0 |
| `postcss` | 8.5.34 | 8.5.35 |
| `tailwindcss` | 3.4.19 | 4.3.5 |
| `typescript` | 5.9.3 | 7.0.2 |

### 3.3 Observações

- `npm audit` está limpo; não há CVE reportado.
- Atualizações estão disponíveis, mas algumas são major (ESLint 10, Tailwind 4, TypeScript 7, jsdom 31).
- Não há política de atualização/upgrade nem checklist de compatibilidade no repositório.
- `eslint-config-next` está na mesma major do Next, o que é bom.

## 4. Dependências backend

### 4.1 Diretas principais

| Grupo | Versão |
|---|---|
| Spring Boot parent | 4.2.0 |
| Spring Boot starters web/actuator/data-jpa/flyway/test | 4.2.0 |
| Hibernate ORM | 7.4.15.Final |
| Flyway | 12.11.0 |
| PostgreSQL driver | 42.7.14 |
| H2 | 2.5.252 |
| Embedded PostgreSQL Zonky | 2.2.3 |
| Jackson (via Flyway) | 3.1.8 |

### 4.2 Observações

- Spring Boot 4.2.0 com Hibernate 7.4.15.Final.
- PostgreSQL driver está uma versão atrás do importador.
- Nenhuma vulnerabilidade conhecida relatada pela árvore Maven.
- `dependency:tree` não substitui scanning de CVE.

## 5. Dependências do importador

### 5.1 Diretas

| Pacote | Versão |
|---|---|
| SnakeYAML | 2.2 |
| Jackson Databind (FasterXML) | 2.21.9 |
| PostgreSQL driver | 42.7.15 |
| H2 | 2.2.224 |
| JUnit Jupiter | 5.10.0 |

### 5.2 Observações

- Jackson usa linha `com.fasterxml.jackson.core` com versão 2.21.9.
- Backend usa `tools.jackson.core` 3.1.8, linha Jackson 3.
- Isso é aceitável tecnicamente, mas cria dois runtimes de JSON com semântica potencialmente diferente.
- H2 no importador é 2.2.224, no backend 2.5.252.

## 6. Achados detalhados

### DEP-01 — Sem escaneamento contínuo de vulnerabilidades no backend/importador

**Severidade: alta. Tipo: processo de segurança.**

#### Evidências

- Nenhum plugin OWASP dependency-check, Trivy, Snyk ou equivalente nos POMs.
- Não há CI, logo não há execução automática.
- `npm audit` é manual e local, não gate no repositório.

#### Impacto

Uma CVE em Spring Boot, Hibernate, Flyway, PostgreSQL driver, SnakeYAML ou Jackson pode permanecer sem detecção por tempo indefinido.

#### Recomendação

1. Adicionar `org.owasp:dependency-check-maven` ou alternativa equivalente.
2. Rodar em CI com política de severidade e baseline de exceções.
3. Ativar Dependabot para Maven/npm.
4. Documentar processo de triagem e prazo para CVEs high/critical.

---

### DEP-02 — Versionamento Maven inconsistente entre módulos

**Severidade: alta. Tipo: consistência e risco de divergência.**

#### Evidências

| Dependência | Backend | Importador |
|---|---|---|
| PostgreSQL driver | 42.7.14 | 42.7.15 |
| H2 | 2.5.252 | 2.2.224 |
| Jackson | `tools.jackson` 3.1.8 | `com.fasterxml.jackson` 2.21.9 |
| JUnit Jupiter | 6.1.3 | 5.10.0 |
| SnakeYAML | 2.7 | 2.2 |

#### Impacto

O mesmo projeto usa duas versões do driver do banco e duas versões do H2. Se um comportamento de SQL, driver ou parser mudar entre versões, o comportamento pode divergir entre backend e importador.

#### Recomendação

1. Criar parent/BOM ou arquivo de propriedades compartilhado para versões.
2. Alinhar PostgreSQL driver.
3. Alinhar H2 ou justificar diferença.
4. Migrar importador para Jackson 3 ou documentar intencionalmente.
5. Alinhar JUnit ou migrar importador para JUnit 6 se compatível.

---

### DEP-03 — Sem enforcer de versão mínima/compatibilidade

**Severidade: alta. Tipo: reprodutibilidade de build.**

#### Evidências

- Nenhum `maven-enforcer-plugin` com `requireMavenVersion`/`requireJavaVersion`.
- O plugin `versions` apontou explicitamente falta de enforcer.

#### Impacto

Builds podem falhar ou se comportar diferente em JDKs/Maven distintos. A execução atual usou JDK 25, mas o projeto declara Java 21.

#### Recomendação

1. Adicionar enforcer com `requireMavenVersion` e `requireJavaVersion`.
2. Fixar JDK 21 no CI.
3. Usar `maven.compiler.release=21` em vez de `source/target`.

---

### DEP-04 — 7 pacotes frontend desatualizados

**Severidade: média. Tipo: manutenção preventiva.**

#### Evidências

- Atualizações disponíveis conforme seção 3.2.
- Nenhum CVE reportado.

#### Impacto

Risco de acumular tech debt e de não aproveitar correções de bugs/performance. Atualizações major podem exigir refactor.

#### Recomendação

1. Priorizar updates patch/minor sem breaking change.
2. Planejar major updates separadamente com testes.
3. Registrar política de upgrade no `CONTRIBUTING.md`.

---

### DEP-05 — Dependências de teste divergem entre módulos

**Severidade: média. Tipo: consistência de qualidade.**

#### Evidências

- Backend usa JUnit 6.1.3 e H2 2.5.252.
- Importador usa JUnit 5.10.0 e H2 2.2.224.
- Isso dificulta comparar resultados e reutilizar testes/infraestrutura.

#### Recomendação

Alinhar JUnit/H2 ou documentar explicitamente a divergência. Preferir mesma versão.

---

### DEP-06 — Sem BOM/parent comum

**Severidade: baixa. Tipo: manutenibilidade.**

#### Evidências

- Dois POMs independentes, sem parent comum para versões.

#### Impacto

Vulnerabilidades/updates precisam ser corrigidos em dois lugares.

#### Recomendação

Criar parent/BOM de tooling para versões compartilhadas (JUnit, H2, PostgreSQL driver, enforcer).

---

### DEP-07 — Sem lockfile Maven

**Severidade: baixa. Tipo: reprodutibilidade.**

#### Evidências

- Não há lockfile Maven/Gradle.
- Maven usa versões derivadas de POMs e pluginManagement.

#### Impacto

Builds podem usar versões transitive diferentes após novo release em repositórios. `npm` tem `package-lock.json`, Maven não tem equivalente nativo.

#### Recomendação

- Considerar lockfile via Gradle se migração for aceitável, ou manter dependências com versões explícitas.
- Usar CI com cache determinístico e checar reproducibilidade.

## 7. Plano recomendado

1. Ativar Dependabot + scanning Maven.
2. Adicionar enforcer Maven/JDK.
3. Alinhar PostgreSQL/H2/JUnit entre módulos.
4. Avaliar update do frontend por risco/compatibilidade.
5. Criar BOM/parent comum.
6. Documentar política de upgrades.

## 8. Limitações

- Não houve execução de scanner de CVE Maven nesta auditoria.
- A lista de updates Maven pode não ser exaustiva para todas as dependências transitivas.
- `npm audit` reflete o banco de dados no momento da execução.
- Nenhum arquivo foi alterado.

## 9. Conclusão

O risco imediato de CVE é baixo no frontend, mas a postura de dependências ainda é reativa. Prioridade deve ser escaneamento contínuo + enforcer + alinhamento de versões entre módulos.
