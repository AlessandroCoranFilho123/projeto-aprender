# ADR-0006 — Banco de dados armazena apenas conteúdo do projeto

## Contexto

O usuário planeja expandir para praticamente todas as matérias (Português, História, Física, etc.) com centenas de simulados gerados. O Neon (free tier) tem limite de 1 GB por projeto. Além disso, não há login na v1 (ADR-0003), então não há dados de usuário para armazenar.

## Decisão

- Banco PostgreSQL (Neon) armazena **apenas conteúdo do projeto**: `content_node`, `skill`, `skill_prerequisite`, `lesson`, `question`, `question_version`, `question_option`, `question_skill`.
- Não há tabelas de usuário, tentativa, revisão ou domínio na v1.
- O conteúdo é fonte de verdade em `content/` (Git); o banco é derivado via importador idempotente (`tools/content-importer`).

## Consequências

- Consumo de banco muito baixo; cabe em 1 GB para centenas de simulados de conteúdo.
- Sem dados pessoais sensíveis no banco na v1.
- Se futuramente houver login e milhões de tentativas, será necessário avaliar arquivamento/particionamento de dados de tentativa, possivelmente fora desse banco.
