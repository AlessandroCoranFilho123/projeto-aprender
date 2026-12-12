# ADR 0017 — API v1 e contrato OpenAPI como fonte de verdade

- **Data:** 12/12/2026
- **Status:** Aceita
- **Decisores:** Projeto Aprender — Fase 3 da remediação das auditorias
- **Achados relacionados:** `ARQ-07`, `ESC-02`, `DOC-02`, `CQ-09`

## Contexto

Os contratos TypeScript e Java são duplicados e já divergem: `Skill.difficulty` é obrigatório no frontend e ausente no DTO; `AttemptResponse.correctAnswer` é não nulo no TypeScript, mas o backend pode devolver `null`; `SubjectDTO` vive dentro do controller e acessa o repository diretamente. O `typecheck` valida uma forma que não necessariamente corresponde ao JSON em runtime.

A API não tem prefixo de versão, não publica OpenAPI e não tem política de evolução. Cada mudança de DTO pode quebrar o frontend sem que o build perceba.

## Decisão

### 1. Prefixo e versionamento

- Todos os endpoints públicos passam para `/api/v1`.
- A v1 é a única versão publicada. Mudanças incompatíveis exigem `/api/v2` e uma nova ADR; não se altera o significado de um campo existente na v1.
- Mudanças compatíveis (campo novo opcional, endpoint novo, código de erro novo documentado) são permitidas na v1.
- A remoção de um campo ou endpoint da v1 exige migração do frontend e prazo de depreciação registrado no OpenAPI.

### 2. Fonte de verdade

- Os DTOs Java anotados são a fonte de verdade do contrato.
- O backend gera OpenAPI 3.1 com `springdoc-openapi` 3.x, compatível com Spring Boot 4 e Jackson 3. A versão é fixada no `pom.xml` e a geração usa `springdoc.api-docs.version=OPENAPI_3_1`.
- O artefato gerado é versionado em `docs/api/openapi.yaml`.
- Os tipos TypeScript de transporte são gerados a partir desse OpenAPI com `openapi-typescript` e versionados em `frontend/src/types/api.generated.ts`.
- Tipos de domínio do frontend podem envolver os gerados, mas não podem redeclarar a forma do JSON à mão.
- `SubjectDTO` sai do controller e passa a seguir o mesmo padrão de DTO/service dos demais recursos.

### 3. Gate de drift na CI

- Um teste de build do backend gera o OpenAPI a partir da aplicação.
- A CI regenera `docs/api/openapi.yaml` e falha se o arquivo versionado divergir (`git diff --exit-code`).
- A CI regenera os tipos TypeScript e falha se `frontend/src/types/api.generated.ts` divergir.
- `npm run typecheck` passa a consumir os tipos gerados; uma mudança de DTO que quebre o frontend falha o build.
- O OpenAPI inclui o schema de erro de ADR-0018, os enums fechados de `type` e `difficulty` e a nullability explícita.

### 4. Enums e nullability

- `type` é um enum fechado: `multiple_choice`, `true_false`, `numeric`.
- `difficulty` é um enum fechado: `easy`, `medium`, `hard`.
- Campos que podem ser nulos no JSON são marcados como `nullable`/não obrigatórios no OpenAPI e geram `| null` no TypeScript.
- `correctAnswer` é anulável no contrato; a interface trata o nulo explicitamente.
- Campos obrigatórios na resposta são validados por teste de contrato, não apenas por anotação.

### 5. Documentação e segurança

- Swagger UI fica habilitada apenas em desenvolvimento/local; em produção, apenas o artefato versionado e, se necessário, o endpoint de especificação protegido.
- O OpenAPI não expõe endpoints do Actuator nem detalhes internos.
- A documentação de API da Fase 8 usa o artefato gerado como referência, sem reescrever o contrato à mão.

## Alternativas consideradas

| Alternativa | Prós | Contras | Por que não |
|---|---|---|---|
| Manter tipos duplicados e testes de contrato manuais | Menos ferramentas | A divergência já existe e voltaria a acontecer | Não cria fonte única |
| Gerar Java a partir de um OpenAPI escrito à mão | Contrato independente da implementação | Exige disciplina e ferramental pesado; o backend é a implementação real | Custo maior para o tamanho do projeto |
| Usar apenas `openapi-typescript` sem versionar o artefato | Menos arquivos | Sem histórico de contrato nem diff revisável | Dificulta auditoria |
| Adiar a versão `/api/v1` | Nenhuma mudança agora | A primeira quebra já nasce sem fronteira | O custo cresce depois |
| Usar OpenAPI 3.0 | Ferramental mais maduro | Perde recursos de 3.1 | `springdoc` 3.x suporta 3.1 explicitamente |

## Consequências

- O contrato passa a ter um artefato revisável e um gate automático.
- O frontend deixa de manter tipos de transporte manuais.
- A mudança para `/api/v1` é feita em conjunto no backend e no frontend na Fase 6; não há período de convivência com `/api`.
- A geração de OpenAPI adiciona uma dependência de runtime e um passo de build; a CI fica mais lenta, mas detecta quebras antes do deploy.
- A Fase 6 implementa DTOs, anotações, geração e cliente; a Fase 8 documenta a API.

## Critério de aceite

1. Todos os endpoints públicos respondem em `/api/v1` e a documentação lista apenas essa versão.
2. `docs/api/openapi.yaml` é gerado do backend e a CI falha se estiver desatualizado.
3. `frontend/src/types/api.generated.ts` é gerado do OpenAPI e a CI falha se estiver desatualizado.
4. Uma mudança de DTO que quebre o frontend falha o `typecheck` ou o gate de tipos gerados.
5. `type` e `difficulty` aparecem como enums fechados no OpenAPI e no TypeScript.
6. `correctAnswer` é anulável no contrato e a interface trata o nulo.
7. Swagger UI não fica exposta em produção.
