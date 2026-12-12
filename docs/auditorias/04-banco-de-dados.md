# Auditoria 04 — Banco de Dados

## 1. Identificação e resultado executivo

| Campo | Valor |
|---|---|
| Data | 11/12/2026 |
| Baseline | branch `master`, commit `49eec5a` |
| Motor alvo | PostgreSQL |
| Técnica | Revisão de schema Flyway, mapeamento JPA, SQL do importador, documentação e execução das suítes de backend |
| Resultado | **Modelo simples e coerente para conteúdo, mas com invariantes ausentes, índices desalinhados às consultas e testes em H2 em vez de PostgreSQL real** |
| Achados | 3 altos, 4 médios, 2 baixos e 1 observação operacional |
| Estado atual | Banco contém apenas conteúdo; não há dados de usuário |

O modelo cobre as oito tabelas documentadas, tem FKs claras, `JSONB` para gabarito e UUID estável. Isso é adequado à v1. Porém, o banco não impõe sozinho alguns invariantes que o código pressupõe: **uma única versão corrente por questão**, unicidade de slug e regras de domínio. O maior problema de projeto futuro é o identificador de `question_option`, que colidiria se o versionamento de questões previsto realmente passasse a criar versões 2, 3, etc.

### Sumário priorizado

| ID | Severidade | Achado |
|---|---|---|
| DB-01 | **Alta** | Não há garantia de uma única `question_version.is_current = true` por questão |
| DB-02 | **Alta** | ID de `question_option` colidiria em versões futuras da mesma questão |
| DB-03 | **Alta** | Suítes de schema/API usam H2 em modo PostgreSQL, não PostgreSQL/Testcontainers |
| DB-04 | **Média** | Índices não acompanham a forma real das consultas e relacionamentos reversos |
| DB-05 | **Média** | Faltam constraints de domínio e unicidades lógicas no schema |
| DB-06 | **Média** | Importação concorrente não tem bloqueio lógico no banco |
| DB-07 | **Média** | `baseline-on-migrate=true` pode mascarar schema pré-existente |
| DB-08 | **Média** | Timestamp usa `TIMESTAMP` sem timezone |
| DB-09 | **Baixa** | Transação do importador não tem rollback explícito nem log estruturado |
| DB-10 | **Baixa** | Pequenas divergências entre tipos do schema e mapeamento JPA |

## 2. Escopo e volume estimado a partir da fonte

A estimativa abaixo vem dos arquivos versionados em `content/`, não de uma conexão live:

| Item | Volume |
|---|---:|
| Arquivos `skills.yml` | 34 |
| Skills declaradas | 434 |
| Arestas de pré-requisitos declaradas | 400 |
| Lições Markdown | 434 |
| Arquivos de questões | 1 |
| Questões em `content/mathematics/fundamentos/questions/questoes.yml` | 28 |
| Tipos de questão no arquivo | 10 `multiple_choice`, 7 `true_false`, 11 `numeric` |

A projeção seria aproximadamente: 34 nós de subject, 434 skills, 400 pré-requisitos, 434 lições, 28 questões, 28 versões atuais e as opções das 10 questões de múltipla escolha. Com esse volume, índices não são urgentes para desempenho, mas a forma do schema importa porque o catálogo tende a crescer.

## 3. Invariantes já garantidos

O schema tem uma base boa de integridade estrutural:

1. Toda tabela tem chave primária.
2. Toda relação relevante tem FK:
   - `content_node.parent_id` → `content_node.id`;
   - `skill.content_node_id` → `content_node.id`;
   - `skill_prerequisite.skill_id` e `.prerequisite_skill_id` → `skill.id`;
   - `lesson.skill_id` → `skill.id`;
   - `question.skill_id` → `skill.id`;
   - `question_version.question_id` → `question.id`;
   - `question_option.question_version_id` → `question_version.id`;
   - `question_skill.question_id` e `.skill_id` → `question`/`skill`.
3. Campos obrigatórios de conteúdo são `NOT NULL`.
4. `question_version.answer_json` é `JSONB`, adequado a gabarito estruturado.
5. `skill.code` é único.
6. `(question_id, version_number)` é único.
7. `(question_version_id, option_id)` é único.
8. `(question_id, skill_id)` e `(skill_id, prerequisite_skill_id)` são chaves compostas, prevenindo arestas duplicadas.
9. O importador grava em uma única transação com `autoCommit=false` (`ContentImporter.java:58-66`).
10. Não há dados pessoais no banco, compatível com ADR-0006.

## 4. Achados detalhados

### DB-01 — Ausência de garantia de versão corrente única

**Severidade: alta. Tipo: invariante de integridade não imposto.**

#### Evidências

- `V1__initial_schema.sql:51-62` cria apenas `UNIQUE (question_id, version_number)`.
- O índice `idx_qv_question_current` em `(question_id, is_current)` é não único (`V1__initial_schema.sql:83-88`).
- O repository pressupõe uma única linha atual: `QuestionVersionRepository.findByQuestionIdAndIsCurrentTrue(...)` (`QuestionVersionRepository.java:8-11`).
- O importador marca a versão atual como `TRUE`, mas só desativa as demais no caminho de questões de múltipla escolha (`ContentImporter.java:417-447`).
- Não há trigger, constraint parcial ou rotina de reconciliação para restaurar a invariante.

#### Impacto

Uma falha de importação, update manual ou concorrência pode deixar duas versões com `is_current = true`. Nesse estado, a consulta que espera uma única versão pode falhar ou escolher linha inconsistente. O erro apareceria na API como 500 em vez de erro claro de dado inválido.

#### Recomendação

1. Criar migração aditiva com índice único parcial:

   ```sql
   CREATE UNIQUE INDEX uq_question_version_current
     ON question_version (question_id)
     WHERE is_current;
   ```

2. Adicionar `CHECK (version_number > 0)`.
3. Definir o algoritmo de troca de versão: inserir nova versão com `is_current = false`, desativar a atual anterior e ativar a nova em transação.
4. Adicionar teste de regressão tentando inserir duas versões ativas.

#### Critério de aceite

No PostgreSQL real, tentar persistir duas versões correntes da mesma questão é rejeitado pelo banco, e o serviço retorna erro controlado.

---

### DB-02 — ID de alternativa não pode ser reutilizado em versões futuras

**Severidade: alta. Tipo: impedimento estrutural ao versionamento previsto.**

#### Evidências

- `question_option.id` é chave primária UUID (`V1__initial_schema.sql:64-72`).
- A única unicidade lógica é `(question_version_id, option_id)`.
- O importador gera o ID apenas a partir de `"question_option::" + q.getId() + "::" + opt.getId()`, sem incluir a versão (`ContentImporter.java:449-462`).
- A mesma opção `a` da questão X produziria o mesmo UUID nas versões 1, 2 e 3.

#### Impacto

Quando existir versão 2 com opção `a`, o `INSERT` de `question_option` pode colidir com a chave primária da opção `a` da versão 1. Isso contradiz a regra documentada de manter versões anteriores (`docs/DATABASE.md:104-106`). Hoje o importador sempre usa versão 1, então o conflito ainda não ocorreu.

#### Recomendação

1. Incluir `question_id` + `version_number` + `option_id` na derivação do UUID, por exemplo `"question_option::" + questionCode + "::" + versionNumber + "::" + optionId`.
2. Garantir que a nova versão e suas opções sejam criadas na mesma transação.
3. Criar teste com duas versões contendo IDs de opções idênticos (`a`, `b`, `c`).
4. Se o histórico de versões crescer, considerar UUID v5 com namespace estável, mas sem alterar IDs já publicados sem plano de migração.

#### Critério de aceite

Duas versões da mesma questão podem coexistir com o mesmo `option_id` textual, mantendo registros distintos e opções independentes.

---

### DB-03 — Testes de schema/API usam H2, não PostgreSQL real

**Severidade: alta. Tipo: risco de validação de banco.**

#### Evidências

- `SchemaLoadTest.java:8-12`, `ContentApiIntegrationTest.java:25-29` e `QuestionApiIntegrationTest.java:25-29` usam H2 com `MODE=PostgreSQL`.
- `backend/src/test/resources/application.properties:1-8` desabilita Flyway por padrão; os testes individuais reabilitam Flyway.
- A documentação declara Testcontainers com PostgreSQL real (`docs/adr/0010-stack-tecnologica.md:14`), mas não há dependência/plugin de Testcontainers no `backend/pom.xml`.
- O módulo já tem a dependência `io.zonky.test:embedded-postgres` no escopo normal, usada para desenvolvimento local (`backend/pom.xml:51-56`).

#### Impacto

Comportamentos específicos de PostgreSQL podem passar em H2 e falhar em produção, ou vice-versa. Exemplos relevantes para este schema: JSONB, índice parcial, regras de colação, precisão de timestamp e semântica de `ON CONFLICT`. O teste atual valida a compatibilidade mínima com H2, não o banco alvo.

#### Recomendação

1. Adicionar Testcontainers PostgreSQL ou mover a dependência Zonky para escopo de teste.
2. Manter um teste mínimo de schema e um teste de integração de API no PostgreSQL real.
3. Manter H2 apenas para smoke rápido se for útil, mas não como única verificação.
4. Testar explicitamente índices/unique parcial, JSONB e `ON CONFLICT`.
5. Alinhar documentação para refletir o que realmente é executado.

#### Critério de aceite

CI executa pelo menos uma suíte no PostgreSQL real e a documentação cita esse teste com nome e objetivo.

---

### DB-04 — Índices desalinhados às consultas e aos relacionamentos reversos

**Severidade: média. Tipo: design de acesso, não urgência atual.**

#### Evidências de consultas

- `/api/subjects`: `ContentNodeRepository.findByType("subject")` (`ContentNodeRepository.java:10-12`), mas não há índice em `type`.
- Lista de skills: `findByContentNodeIdOrderByOrderIndexAsc` (`SkillRepository.java:10-12`); há índice apenas em `content_node_id`, sem incluir `order_index`.
- Lista/filtro de questões: `findBySkillId` e `findBySkillIdAndDifficulty` (`QuestionRepository.java:13-15`); o índice atual é só `question(skill_id)` (`V1__initial_schema.sql:86`).
- Lições: `findBySkillIdOrderByOrderIndexAsc` (`LessonRepository.java:10-12`); índice só `lesson(skill_id)`.
- Pré-requisitos: consulta por `skill_id` usa o início da PK, mas não há índice reverso para `prerequisite_skill_id`.
- `question_skill`: consulta reversa por `skill_id` não é coberta pelo índice composto que começa em `question_id`.
- Versão corrente: índice em `(question_id, is_current)` é adequado, mas deve tornar-se único parcial.
- Alternativas: índice só em `question_version_id`, mas há consulta adicional por `is_correct`.

#### Impacto

Com 434 skills e 28 questões, o efeito é pequeno. Com catálogo completo de questões por todas as skills, as consultas de listagem e contagem podem degradar, especialmente combinadas ao N+1 já identificado na auditoria de arquitetura.

#### Recomendação

1. Criar índices compostos para as consultas atuais:
   - `content_node (type, discipline, order_index)`, se a listagem continuar por subject;
   - `skill (content_node_id, order_index)`;
   - `question (skill_id, difficulty)`;
   - `lesson (skill_id, order_index)`;
   - `question_option (question_version_id, is_correct)` se a consulta por correta for mantida.
2. Criar índice reverso apenas se `question_skill` for realmente adotado como N:N: `question_skill (skill_id, question_id)`.
3. Criar índice em `skill_prerequisite (prerequisite_skill_id)` se houver consulta “required by”.
4. Medir com `EXPLAIN ANALYZE` no PostgreSQL antes/depois; não adicionar índices especulativos.

#### Critério de aceite

As consultas principais da API usam índice no plano no PostgreSQL com volume sintético representativo.

---

### DB-05 — Faltam constraints de domínio e unicidades lógicas

**Severidade: média. Tipo: integridade lógica.**

#### Evidências

- `question.type` não tem `CHECK` para `multiple_choice`, `true_false` ou `numeric` (`V1__initial_schema.sql:42-49`).
- `question.difficulty` não tem `CHECK` para `easy`, `medium` ou `hard`.
- `content_node.type` não tem `CHECK`, embora a documentação liste `subject`, `topic`, `module` e `subtopic`.
- `order_index` não tem `CHECK (order_index >= 0)`.
- `question.slug` não é único (`V1__initial_schema.sql:42-49`).
- `content_node.slug` não tem unicidade lógica por disciplina/tipo; a unicidade depende do UUID determinístico derivado em `ContentImporter.java:232-257`.
- Não há check estrutural mínimo para `answer_json` (por exemplo, exigir objeto para `numeric`), embora isso dependa do tipo na tabela `question`.

#### Impacto

O importador valida boa parte disso, mas o banco é a última barreira contra dado inválido inserido por script, correção manual ou bug futuro. Sem constraints, valores inesperados podem propagar silenciosamente até a API.

#### Recomendação

1. Adicionar `CHECK` para campos fechados e valores não negativos.
2. Adicionar `UNIQUE` para `question.slug` se o slug for identificador público.
3. Avaliar `UNIQUE (discipline, type, slug)` para `content_node`, considerando hierarquia atualmente plana.
4. Validar `answer_json` no importador, não necessariamente via trigger, e documentar esse limite.
5. Criar migração aditiva; nunca alterar a migração V1 já aplicada.

#### Critério de aceite

Tentativas de inserir tipo/dificuldade inválidos, slug duplicado ou ordem negativa são rejeitadas pelo PostgreSQL.

---

### DB-06 — Importação concorrente não tem bloqueio lógico

**Severidade: média. Tipo: integridade durante operação.**

#### Evidências

- O importador abre conexão, faz upserts e confirma ao final (`ContentImporter.java:58-66`), mas não obtém lock de importação.
- Operações como desativar versões antigas (`ContentImporter.java:441-447`) e reimportar alternativas não são protegidas contra outra execução simultânea.
- O script local pode executar o importador após subir backend/frontend, mas não há coordenação com outro processo (`start-dev.bat:62-70`).

#### Impacto

Duas execuções simultâneas podem intercalar upserts, produzir ordem imprevisível de `is_current`, duplicar processamento e dificultar diagnóstico. A transação evita escrita parcial, mas não serializa autores.

#### Recomendação

1. Obter lock transacional antes de iniciar, por exemplo `SELECT pg_advisory_xact_lock(...)`.
2. Permitir apenas um importador por ambiente.
3. Em deploy multi-réplica, executar importação como release job único, não como parte de cada instância.
4. Registrar início/fim e duração da importação em log estruturado.

#### Critério de aceite

Duas execuções simultâneas com mesmo conteúdo não produzem estado inválido; uma aguarda ou falha com mensagem clara.

---

### DB-07 — `baseline-on-migrate=true` pode mascarar schema pré-existente

**Severidade: média. Tipo: risco de migração.**

#### Evidências

- `application.properties:7` ativa `spring.flyway.baseline-on-migrate=true`.
- `docs/adr/0011-esquema-inicial-banco-dados.md:11-30` define que o schema deve ser gerenciado por Flyway, não criado manualmente.

#### Impacto

Em um banco novo, não há problema. Em um banco pré-existente sem histórico Flyway, o baseline pode marcar a versão atual sem aplicar V1, criando uma base “versionada” que não corresponde ao schema real.

#### Recomendação

1. Desabilitar baseline automático em produção ou exigir flag/documentação explícita.
2. Em banco novo, permitir apenas aplicação normal de migrações.
3. Em banco legado, usar baseline controlado com versão e auditoria registradas em ADR.
4. Adicionar verificação de schema após migração, antes de readiness.

#### Critério de aceite

Um banco vazio recebe V1; um banco com schema inconsistente não é marcado como válido silenciosamente.

---

### DB-08 — Timestamp sem timezone

**Severidade: média. Tipo: correção de dado temporal.**

#### Evidências

- `question_version.created_at` é `TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP` (`V1__initial_schema.sql:51-62`).
- A entidade usa `LocalDateTime` (`QuestionVersion.java:37-38`).
- O importador grava `CURRENT_TIMESTAMP` no servidor de banco (`ContentImporter.java:420-429`).

#### Impacto

Sem timezone, a interpretação depende do timezone do banco/sessão. Ao migrar de ambiente local para Neon ou alterar região, a mesma representação pode significar horários diferentes. Para auditoria de publicação de conteúdo, isso dificulta comparação.

#### Recomendação

1. Em nova migração aditiva, usar `TIMESTAMPTZ` para novos campos.
2. Para campo existente, planejar migração segura: adicionar coluna nova, converter assumindo timezone de origem, validar, trocar e remover antiga.
3. Usar `Instant`/`OffsetDateTime` no JPA para representação com zona.
4. Padronizar UTC no banco e serializar timezone na camada de apresentação.

#### Critério de aceite

Horários de publicação são estáveis entre ambientes com timezones diferentes.

---

### DB-09 — Transação do importador não tem rollback explícito nem log estruturado

**Severidade: baixa. Tipo: operação e diagnóstico.**

#### Evidências

- `ContentImporter.java:58-70` captura `SQLException`, imprime mensagem e lança, mas não chama `conn.rollback()`.
- O fechamento da conexão pelo `try-with-resources` provavelmente faz rollback, mas isso é comportamento implícito.
- Logs usam `System.out`/`System.err`, sem níveis nem duração/contagem por operação.

#### Impacto

Em exceções não-SQL, a semântica depende do driver/fechamento. O diagnóstico também é menos claro em erro de validação, falha de rede ou SQL parcial.

#### Recomendação

1. Usar `conn.rollback()` no `catch` ou abstração de transação.
2. Registrar início, fim, duração, número de subjects/skills/lições/questões e erro sem credenciais.
3. Diferenciar falha de validação, falha de conexão e falha de SQL.
4. Retornar código de saída distinto por classe de erro, se útil no CI.

---

### DB-10 — Pequenas divergências entre schema e mapeamento JPA

**Severidade: baixa. Tipo: manutenibilidade do modelo.**

#### Evidências

- `skill.description` é `TEXT` no schema (`V1__initial_schema.sql:15-23`) e `length = 1000` na entidade (`Skill.java:30-31`).
- `content_node.parent_id` é FK no schema, mas a entidade também expõe `UUID parentId` e relação `ManyToOne` com `insertable=false`/`updatable=false` (`ContentNode.java:21-41`); isso é válido, mas cria duas formas de representar o mesmo vínculo.
- Entidades usam classes mutáveis com getters/setters, enquanto os DTOs usam construtores; não é erro, mas aumenta repetição.

#### Impacto

Não há falha atual. Em escritas futuras, porém, divergência entre `UUID parentId` e relação `parent` pode causar estados inconsistentes se ambas forem alteradas.

#### Recomendação

1. Alinhar documentação de tamanho ou definir `TEXT` explicitamente na entidade, se o campo não tiver limite real.
2. Definir regra: escrita usa apenas a FK escalar ou apenas a relação, nunca as duas.
3. Após Hibernate validate em PostgreSQL real, documentar os mapeamentos aceitos.

## 5. Observação operacional: recuperação e seeds

- `database/seeds/README.md:1-19` documenta corretamente que não há seed SQL e que o banco é derivado de `content/`.
- Isso é positivo: como a fonte é Git e o banco é derivado, a recuperação do catálogo é reexecutar migrações + importador.
- Recomendação operacional: antes de migrações destrutivas ou reimportação com reconciliação de deletions, criar snapshot pontual do banco ou executar em staging. Como não há dado de usuário, o risco é limitado ao tempo de rebuild, não a perda de dado pessoal.

## 6. Verificação executada

- `mvn -f backend/pom.xml test`: **aprovado**, 8 testes.
- Os testes relevantes aplicam `V1__initial_schema.sql` em H2 `MODE=PostgreSQL` e validam contexto, CRUD básico e correção (`SchemaLoadTest.java:7-18`, `ContentApiIntegrationTest.java:24-142`, `QuestionApiIntegrationTest.java:24-106`).
- Não foi possível validar comportamentos específicos do PostgreSQL real nesta auditoria, porque não há teste com PostgreSQL/Testcontainers.
- Não foram alterados schema, migração, entidades ou importador; apenas este relatório foi criado.

## 7. Ordem recomendada de tratamento

1. **Adicionar teste no PostgreSQL real** (DB-03) para validar as correções seguintes.
2. **Impor versão corrente única** (DB-01).
3. **Corrigir ID de opção para versionamento futuro** (DB-02).
4. **Adicionar constraints e unicidades lógicas** (DB-05).
5. **Ajustar índices conforme consultas medidas** (DB-04).
6. **Serializar importação** (DB-06) e revisar baseline (DB-07).
7. Planejar conversão de timestamps (DB-08) e limpeza operacional (DB-09, DB-10).

## 8. Limitações

- Não houve conexão ao PostgreSQL de produção/Neon nem inspeção de estatísticas reais.
- Não foi executado `EXPLAIN ANALYZE`; recomendações de índice derivam do SQL e das consultas, não de plano de execução.
- O volume estimado vem de parsing dos arquivos de conteúdo; o banco live pode diferir se importação estiver desatualizada.
- Nenhum dado foi modificado e nenhuma migração nova foi criada.

## 9. Conclusão

O design é adequado para a v1 e evita complexidade desnecessária. As correções prioritárias são pequenas e aditivas: índice único parcial de versão corrente, identificação de alternativa por versão, constraints fechadas e teste no PostgreSQL real. Com isso, o banco passa a ser a última barreira de integridade em vez de confiar apenas no importador.
