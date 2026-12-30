# Banco de dados — projeto-aprender (v1)

**Stack:** PostgreSQL (Neon em produção; Zonky embutido no desenvolvimento) + Flyway.

**Princípio da v1:** o banco armazena **apenas o conteúdo do projeto**. Não existem tabelas de usuário, tentativa, revisão ou domínio por usuário. O progresso do aluno fica no `localStorage`.

Migrações: `backend/src/main/resources/db/migration/V1__initial_schema.sql`, `V2__phase4_invariants.sql`, `V3__subject_resources.sql`, `V4__skill_code_length.sql`, `V5__skill_resources.sql` e `V6__remove_external_resources.sql`. As migrações aplicadas são históricas e não devem ser editadas; mudanças novas entram em `V7__...sql`.

---

## 1. DER (Mermaid)

```mermaid
erDiagram
    content_node ||--o{ skill : "possui"
    skill ||--o{ skill_prerequisite : "depende de"
    skill ||--o{ lesson : "possui (0..1)"
    skill ||--o{ question : "skill primária"
    question ||--|{ question_version : "tem versões"
    question_version ||--o{ question_option : "possui alternativas"
    question ||--|{ question_skill : "relaciona habilidades"
    skill ||--|{ question_skill : "relaciona questões"

    content_node {
        UUID id PK
        UUID parent_id FK
        VARCHAR type "subject (uso atual)"
        VARCHAR title
        VARCHAR slug
        VARCHAR discipline
        INT order_index
    }

    skill {
        UUID id PK
        UUID content_node_id FK
        VARCHAR code UK
        VARCHAR name
        TEXT description
        INT order_index
    }

    skill_prerequisite {
        UUID skill_id PK,FK
        UUID prerequisite_skill_id PK,FK
    }

    lesson {
        UUID id PK
        UUID skill_id FK,UK
        VARCHAR title
        TEXT content_markdown
        INT order_index
    }

    question {
        UUID id PK
        UUID primary_skill_id FK
        VARCHAR type
        VARCHAR difficulty
        VARCHAR slug UK
    }

    question_version {
        UUID id PK
        UUID question_id FK
        INT version_number
        TEXT statement_md
        JSONB answer_json
        TEXT explanation_md
        TIMESTAMPTZ created_at
        BOOLEAN is_current
    }

    question_option {
        UUID id PK
        UUID question_version_id FK
        VARCHAR option_id
        TEXT text_md
        BOOLEAN is_correct
        TEXT common_error
    }

    question_skill {
        UUID question_id PK,FK
        UUID skill_id PK,FK
    }

    catalog_publication {
        UUID id PK
        VARCHAR status
        VARCHAR git_commit
        CHAR content_checksum
        JSONB counts
        TIMESTAMPTZ started_at
        TIMESTAMPTZ finished_at
        TEXT error_message
    }
```

> `content_node.parent_id` e os tipos `topic/module/subtopic` existem para evolução futura. O importador atual cria apenas nós `type='subject'`; as skills apontam diretamente para o subject.

---

## 2. Tabelas

| Tabela | Propósito | Regras principais |
|---|---|---|
| `content_node` | Nó de conteúdo; hoje representa o subject (tema) | Subject único por `(discipline, slug)` via índice parcial; `order_index >= 0` |
| `skill` | Habilidade vinculada a um subject | `code` único global; `order_index >= 0`; níveis derivam de 101/201/301 |
| `skill_prerequisite` | Arestas do DAG de pré-requisitos | PK composta; o importador valida ausência de ciclos |
| `lesson` | Teoria em Markdown/LaTeX | `UNIQUE(skill_id)`: no máximo uma lição por skill (ADR-0014); `order_index >= 0` |
| `question` | Metadados da questão | `type` e `difficulty` em domínio fechado; `slug` único; `primary_skill_id` aponta para a skill dona (ADR-0013) |
| `question_version` | Versão imutável de enunciado/gabarito/explicação | `version_number > 0`; **uma única** versão corrente por questão (índice único parcial); `created_at` com timezone |
| `question_option` | Alternativas de múltipla escolha | `option_id` único por versão; `is_correct`; `common_error` |
| `question_skill` | Relação N:N questão ↔ skill | PK composta; toda questão deve ter ao menos uma linha |
| `catalog_publication` | Log de releases de conteúdo | `status` `succeeded`/`failed`; checksum obrigatório; `finished_at >= started_at` |

### 2.1 Versionamento de questão

- O importador calcula um hash canônico de enunciado, gabarito, explicação e alternativas.
- Se o hash mudou, cria uma nova `question_version`, marca a anterior como `is_current = false` e a nova como `true`.
- Se o hash é o mesmo, não cria versão nova (reimportar é idempotente).
- A tentativa do aluno envia o `questionVersionId` exibido; a correção usa **essa** versão, não a corrente.
- O índice `uq_question_version_current` garante no banco que não existem duas versões correntes para a mesma questão.

### 2.2 Skill primária e N:N

- `question.primary_skill_id` é a skill dona da questão (navegação e contagens principais).
- `question_skill` contém todas as skills avaliadas, incluindo a primária.
- A FK composta `question(id, primary_skill_id)` → `question_skill(question_id, skill_id)` é **deferida** e garante que a skill primária esteja sempre na relação N:N.
- A sessão de prática pode servir a mesma questão em qualquer skill relacionada.

### 2.3 Publicação

`catalog_publication` registra cada tentativa de importação:

| Coluna | Conteúdo |
|---|---|
| `id` | UUID determinístico da publicação |
| `status` | `succeeded` ou `failed` |
| `git_commit` | Commit de origem, quando disponível |
| `content_checksum` | SHA-256 canônico do catálogo |
| `counts` | JSONB com contagens de subjects, skills, lições, questões, versões e remoções |
| `started_at` / `finished_at` | Timestamps com timezone |
| `error_message` | Diagnóstico em caso de falha |

O backend usa o checksum da última publicação bem-sucedida para o ETag de conteúdo (ADR-0019). Uma importação que falha **não** altera o ETag. Importações com conteúdo inalterado (mesmo checksum da última publicação bem-sucedida, catálogo não vazio) registram uma publicação **no-op** com o mesmo checksum — o ETag também não muda.

---

## 3. Índices

| Índice | Tabela | Motivo |
|---|---|---|
| `uq_question_version_current` (parcial) | `question_version(question_id) WHERE is_current` | Uma versão corrente por questão |
| `uq_content_node_subject_slug` (parcial) | `content_node(discipline, slug) WHERE type='subject'` | Subject único |
| `uq_lesson_skill` | `lesson(skill_id)` | Uma lição por skill |
| `uq_question_slug` | `question(slug)` | Slug global de questão |
| `idx_skill_content_node_order` | `skill(content_node_id, order_index)` | Listagem de skills por tema |
| `idx_content_node_discipline_type_order` | `content_node(discipline, type, order_index)` | Trilha por disciplina |
| `idx_question_primary_skill` | `question(primary_skill_id)` | Sessão por skill primária |
| `idx_question_skill_skill` | `question_skill(skill_id, question_id)` | Sessão por qualquer skill relacionada |
| `idx_catalog_publication_status` | `catalog_publication(status, finished_at DESC)` | Última publicação bem-sucedida |

Índices são derivados do modelo e das consultas reais. Não adicione índice por palpite: meça com `EXPLAIN ANALYZE` e registre a decisão.

---

## 4. Migrações e invariantes

### V1 — esquema inicial

Cria `content_node`, `skill`, `skill_prerequisite`, `lesson`, `question`, `question_version`, `question_option` e `question_skill`, com FKs e unicidades básicas.

### V2 — invariantes da Fase 4

A V2 é **aditiva e reparadora**:

1. Repara versões correntes duplicadas/ausentes mantendo a maior `version_number`; aborta se não for possível determinar.
2. Renomeia `question.skill_id` → `primary_skill_id` e adiciona a FK composta deferida com `question_skill`.
3. Impõe `UNIQUE(skill_id)` em `lesson`, `UNIQUE(slug)` em `question` e subject único em `content_node`.
4. Converte `question_version.created_at` para `TIMESTAMPTZ`.
5. Adiciona checks de `type`, `difficulty`, `order_index >= 0` e `version_number > 0`.
6. Cria `catalog_publication` e os índices estruturais.

Quando um reparo automático não é determinável, a migração **aborta com amostra dos registros** em vez de apagar conteúdo. O baseline automático do Flyway está desligado (`baseline-on-migrate=false`): banco vazio aplica V1→V2; schema não vazio sem histórico falha em vez de ser marcado como versionado.

### V3 — recursos externos por tema

Cria `subject_resource` para os vídeos e leituras externas do tema, com FK para `content_node`, `kind` restrito a `video`/`article`, URL única por subject e índice de leitura por `(content_node_id, order_index)`. O importador é a única fonte de escrita; a API apenas lê. **Removida na V6.**

### V4 — comprimento do código da skill

Amplia `skill.code` para `VARCHAR(200)`, alinhando com `content_node.slug` e `question.slug`: os IDs descritivos das trilhas passavam dos 50 caracteres do esquema inicial.

### V5 — recursos externos por habilidade

Cria `skill_resource` (vídeos/leituras por skill, mesmo padrão da V3). **Removida na V6.**

### V6 — remove recursos externos

A plataforma é um catálogo de questões: a curadoria de materiais de estudo foi descontinuada. A V6 derruba `skill_resource` e `subject_resource` (`DROP TABLE IF EXISTS`). Em bancos novos as tabelas chegam a ser criadas por V3/V5 e removidas na sequência; em bancos existentes, somem definitivamente. O conteúdo (`skills.yml`) também deixou de declarar `resources`.

### Política para novas migrações

- Nunca editar migrações aplicadas.
- Criar `V7__descricao.sql` (ou superior) com SQL idempotente quando possível.
- Validar dados antes de adicionar constraint; se houver reparo, torná-lo determinístico e registrar no comentário.
- Testar migração do zero e de banco existente (`SchemaV2MigrationTest` é o modelo).
- Alinhar entidades JPA e o schema espelho dos testes do importador.

---

## 5. Acesso e operação

- O backend lê o banco via JPA; o importador escreve via JDBC transacional.
- `spring.jpa.hibernate.ddl-auto=validate`: o Hibernate não altera o schema.
- Pool Hikari pequeno (5 por padrão) com timeouts explícitos para Neon/Render.
- A conexão com o Neon usa TLS (`sslmode=require`) e credenciais separadas; a URL não é logada.
- O importador adquire `pg_advisory_xact_lock` antes de reconciliar, evitando duas importações simultâneas.

Backup, restore e recuperação estão em [`DEPLOY.md`](DEPLOY.md). O plano gratuito do Neon é suficiente para o catálogo atual (conteúdo textual); o crescimento de questões/versões deve ser monitorado.

---

## 6. Tabelas fora da v1

| Tabela | Quando entraria | Por que fica de fora |
|---|---|---|
| `user_account` | Se houver login/cadastro | v1 não coleta dados pessoais |
| `attempt` | Se o histórico for sincronizado | Sem usuário, não há a quem atribuir |
| `review_state` | Revisão espaçada | Depende de usuário e de uma decisão de dados (ADR-0004) |
| `skill_mastery` | Domínio por usuário | Derivado de tentativas; hoje calculado no navegador |

Qualquer uma dessas tabelas exige ADR de dados/consentimento, autenticação e revisão de segurança antes de ser criada.
