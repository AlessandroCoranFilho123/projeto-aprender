# ADR 0011 — Esquema inicial do banco de dados

## Contexto

A Fase 1 entregou apenas o esqueleto (hello world) do backend e frontend. Para avançar para a Fase 2 (conteúdo do tema inicial) é necessário persistir o conteúdo versionado em `content/` no PostgreSQL, conforme o DER documentado em `docs/DATABASE.md`.

O banco armazena **apenas conteúdo do projeto** (habilidades, lições, questões, opções, grafo de pré-requisitos). Não há tabelas de usuário, tentativa ou revisão na v1 (sem login).

## Decisão

Criar migration Flyway `V1__initial_schema.sql` com as 8 tabelas do DER:

- `content_node` — árvore auto-referenciada de conteúdo (subject → topic → module → subtopic)
- `skill` — habilidade de aprendizagem vinculada a um nó de conteúdo
- `skill_prerequisite` — arestas do grafo DAG de pré-requisitos entre habilidades
- `lesson` — teoria e exemplos resolvidos em Markdown + LaTeX
- `question` — registro de uma questão (tipo, dificuldade, slug)
- `question_version` — versionamento da questão (statement, answer_json, explanation, is_current)
- `question_option` — alternativas de múltipla escolha (inclui common_error)
- `question_skill` — relacionamento N:N entre questão e habilidades

Entidades JPA e repositories Spring Data criados para cada tabela, usando `UUID` como PK e `columnDefinition = "UUID"` para compatibilidade com PostgreSQL.

## Alternativas consideradas

| Alternativa | Prós | Contras | Por que não |
|---|---|---|---|
| Criar tabelas manualmente via SQL no Docker Compose | Simples, sem código Java | Não versionado, não idempotente, não rastreado pelo Flyway | Não atende ao requisito de migrações versionadas |
| Usar Hibernate `ddl-auto=create` | Automático, sem migrations | Perde dados a cada reinício, não adequado a produção | Inaceitável para conteúdo persistente |
| Flyway + entidades JPA (escolhido) | Versionado, idempotente, rastreável no Git, compatível com CI | Requer manter migrations e entidades sincronizados | Melhor equilíbrio para v1 |

## Consequências

- O backend inicia com o schema criado automaticamente pelo Flyway ao subir.
- O content-importer (próximo passo) lê `content/`, valida e popula estas tabelas de forma idempotente.
- A API REST (Fase 2/3) lerá estas tabelas via JPA para servir habilidades, lições e questões.
- O gabarito (`answer_json`) nunca é exposto pelo frontend antes da tentativa do aluno.