# Banco de dados — projeto-aprender (v1)

**Stack:** PostgreSQL (Neon, free tier 1 GB) + Flyway para migrações.  
**Princípio da v1:** o banco armazena **apenas o conteúdo do projeto**. Não há login, então não existem tabelas de usuário, tentativa, revisão ou domínio por usuário. Essas entidades podem ser adicionadas futuramente se um login for implementado.

---

## 1. DER (Mermaid)

```mermaid
erDiagram
    content_node ||--o{ skill : "possui"
    skill ||--|{ skill_prerequisite : "é pré-requisito de"
    skill ||--|{ skill_prerequisite : "depende de"
    skill ||--o{ lesson : "possui"
    skill ||--o{ question : "possui"
    question ||--|{ question_version : "tem versões"
    question_version ||--|{ question_option : "possui alternativas"
    question ||--|{ question_skill : "relaciona habilidades"
    skill ||--|{ question_skill : "relaciona questões"

    content_node {
        UUID id PK
        UUID parent_id FK
        VARCHAR(50) type        # subject, topic, module, subtopic
        VARCHAR(200) title
        VARCHAR(200) slug
        VARCHAR(50) discipline  # mathematics, portuguese, ...
        INT order_index
    }

    skill {
        UUID id PK
        UUID content_node_id FK
        VARCHAR(50) code        # ex.: nat-add-001
        VARCHAR(200) name
        TEXT description
        INT order_index
    }

    skill_prerequisite {
        UUID skill_id PK,FK
        UUID prerequisite_skill_id PK,FK
    }

    lesson {
        UUID id PK
        UUID skill_id FK
        VARCHAR(200) title
        TEXT content_markdown   # Markdown + LaTeX
        INT order_index
    }

    question {
        UUID id PK
        UUID skill_id FK
        VARCHAR(30) type        # multiple_choice, true_false, numeric
        VARCHAR(20) difficulty  # easy, medium, hard
        VARCHAR(200) slug
    }

    question_version {
        UUID id PK
        UUID question_id FK
        INT version_number
        TEXT statement_md       # Markdown + LaTeX
        JSONB answer_json       # gabarito estruturado
        TEXT explanation_md     # resolução passo a passo
        TIMESTAMP created_at
        BOOLEAN is_current
    }

    question_option {
        UUID id PK
        UUID question_version_id FK
        VARCHAR(10) option_id   # a, b, c, d
        TEXT text_md            # Markdown + LaTeX
        BOOLEAN is_correct
        TEXT common_error       # erro comum associado ao distrator
    }

    question_skill {
        UUID question_id PK,FK
        UUID skill_id PK,FK
    }
```

**Regras de integridade:**
- `skill_prerequisite` forma um grafo direcionado acíclico (DAG); o importador valida ausência de ciclos.
- `question_version.is_current` indica a versão vigente; tentativas futuras referenciarão a versão vista pelo aluno.
- `question_version.answer_json` armazena o gabarito de forma estruturada (alternativa correta, valor numérico esperado, regras de equivalência).
- Toda questão deve estar ligada a ao menos uma habilidade via `question_skill`.

---

## 2. Justificativa de cada tabela

| Tabela | Propósito | Por que existe |
|---|---|---|
| `content_node` | Árvore auto-referenciada de conteúdo (`subject` → `topic` → `module` → `subtopic`). | Evita criar uma tabela por nível da hierarquia; uma nova disciplina só cadastra nós nessa árvore. |
| `skill` | Habilidade de aprendizagem vinculada a um nó de conteúdo. | A progressão é por habilidade, não por subtópico; cada habilidade tem pré-requisitos e lições próprias. |
| `skill_prerequisite` | Arestas do grafo DAG de pré-requisitos entre habilidades. | Permite roadmap não linear e avisos ("este tema exige X"). Validação de ausência de ciclos na importação. |
| `lesson` | Teoria e exemplos resolvidos em Markdown + LaTeX. | Conteúdo de estudo separado da questão; renderizado com KaTeX no frontend. |
| `question` | Registro independente de uma questão (nunca no código do frontend). | Centraliza metadados: tipo, dificuldade, slug. |
| `question_version` | Versionamento da questão desde o início. | Edição de enunciado/gabarito cria nova versão; tentativas futuras referenciam a versão vista. |
| `question_option` | Alternativas de questões de múltipla escolha. | Inclui `common_error` para mapear distratores a erros comuns. |
| `question_skill` | Relacionamento N:N entre questão e habilidades. | Uma questão pode avaliar múltiplas habilidades. |

---

## 3. Tabelas previstas para o futuro (não implementadas na v1)

| Tabela | Quando entrar | Por que fica de fora da v1 |
|---|---|---|
| `user_account` | Se houver login/cadastro | v1 não tem login; evita dados sensíveis |
| `attempt` | Se houver registro de tentativas | Sem usuário, não há a quem atribuir tentativas |
| `review_state` | Fase 4 (revisão espaçada SM-2) | Depende de usuário + item |
| `skill_mastery` | Fase 4 | Derivado de tentativas por usuário |

---

## 4. Consideração do limite do Neon (1 GB free)

Como a v1 armazena apenas conteúdo (questões, lições, habilidades) e não dados de usuário, o consumo de banco é muito baixo. Centenas de simulados gerados cabem confortamente no plano gratuito. Se futuramente houver login e milhões de tentativas, será necessário arquivar ou particionar dados de tentativa fora do banco principal.