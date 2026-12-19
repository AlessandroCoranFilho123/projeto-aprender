# ADR 0015 — Importação como snapshot reconciliado

- **Data:** 12/12/2026
- **Status:** Aceita
- **Decisores:** Projeto Aprender — Fase 3 da remediação das auditorias
- **Achados relacionados:** `ARQ-02`, `ARQ-08`, `ESC-01`, `DB-06`, `DB-09`

## Contexto

O importador faz upserts idempotentes, mas não sincroniza o banco com o snapshot do Git. Pré-requisitos removidos do YAML continuam existindo, vínculos de `question_skill` e alternativas removidas permanecem e questões/skills/subjects excluídos não são apagados. A validação é feita por pacote, sem catálogo global: IDs de questão podem colidir entre arquivos, pré-requisitos entre subjects são rejeitados e o grafo é validado apenas localmente.

Upsert idempotente não é o mesmo que publicação de snapshot. O PostgreSQL precisa ser uma projeção reproduzível do conteúdo versionado, e uma importação concorrente precisa ser impedida ou serializada.

## Decisão

### 1. Escopo do snapshot

A importação lê o catálogo inteiro antes de escrever. O snapshot é composto por:

- subjects descobertos em `content/<discipline>/<subject>`;
- skills, pré-requisitos e metadados declarados em `skills.yml`;
- lições em Markdown com front matter;
- questões, versões correntes e alternativas em YAML.

O banco, ao final de uma importação bem-sucedida, contém exatamente os subjects, skills, pré-requisitos, lições, questões, vínculos e alternativas presentes no snapshot, com uma exceção deliberada: **versões históricas de questões que continuam existindo são preservadas** (ADR-0012). Elas não fazem parte do snapshot do Git, que descreve apenas a versão corrente.

### 2. Validação global antes de qualquer escrita

A importação falha antes de abrir a transação de escrita se encontrar:

- ID de subject repetido ou `slug` repetido dentro da disciplina;
- código de skill repetido no catálogo global;
- ID de questão repetido no catálogo global;
- pré-requisito, lição ou vínculo de questão apontando para skill inexistente;
- ciclo no grafo global de pré-requisitos, inclusive entre subjects;
- questão sem skill, skill duplicada na lista ou `primary_skill` inválida (ADR-0013);
- mais de uma lição para a mesma skill (ADR-0014);
- gabarito incoerente com o tipo da questão;
- `type` ou `difficulty` fora dos valores fechados;
- questão sem `primary_skill` explícita quando tem mais de uma skill;
- limite de segurança do catálogo excedido: 400 subjects (ampliado de 100 em dezembro de 2026, com a expansão do catálogo), 5.000 skills ou 50.000 questões.

Os erros são agregados, não interrompidos no primeiro, e incluem caminho de arquivo e identificador. Nenhuma linha é gravada se a validação falhar.

### 3. Reconciliação em uma transação

- Um `pg_advisory_xact_lock` com chave fixa derivada de `hashtext('projeto-aprender:content-import')` serializa importações; o importador define `lock_timeout` e falha com diagnóstico se outra execução estiver em andamento.
- Inserts e updates usam IDs determinísticos já existentes, mantendo `content_node`, `skill`, `lesson` e `question` estáveis entre execuções.
- O importer calcula o diff contra o banco e aplica somente o necessário.
- Relações são substituídas pelo conjunto do snapshot: pré-requisitos por skill, `question_skill` por questão e alternativas da versão corrente.
- Registros ausentes do snapshot são removidos na ordem inversa das FKs: alternativas, versões, `question_skill`, questões, lições, pré-requisitos, skills e, por último, `content_node`.
- A remoção de uma questão apaga todas as suas versões e alternativas. A remoção de uma alternativa ou mudança de gabarito de questão existente cria uma nova versão; não altera versões históricas.
- Tudo acontece em uma única transação. Leitores veem o catálogo antigo até o commit e o catálogo novo depois dele; não existe estado parcial visível.
- Falha em qualquer etapa faz rollback e o processo termina com código não zero.

Não será criada tabela de staging nesta fase. O catálogo atual cabe com folga em memória e a transação única é mais simples. Se o volume ou o tempo de importação tornarem isso inviável, uma nova ADR avalia staging/diff persistido.

### 4. Publicação e checksum

- O importador calcula um `content_checksum` canônico do snapshot (SHA-256 sobre o catálogo normalizado e ordenado).
- Ao final, grava uma linha em `catalog_publication` (criada na Fase 4) com: `id`, `status` (`succeeded` ou `failed`), `git_commit` quando disponível, `content_checksum`, contagens por entidade em JSONB, `started_at`, `finished_at` e `error_message` sanitizada.
- Sucesso é gravado na mesma transação do conteúdo. Falha é registrada em uma transação separada, depois do rollback, para não perder o diagnóstico.
- Reimportar o mesmo checksum não cria novas versões nem altera conteúdo; ainda assim registra a execução para auditoria.
- O checksum é a base do `ETag` de conteúdo (ADR-0019), não o ID da publicação, para que reimportações idênticas não invalidem caches.

### 5. Remoção em massa (freio de segurança)

Antes de qualquer `DELETE`, o importador calcula o impacto da reconciliação e recusa a execução quando:

- o snapshot está completamente vazio (nenhum subject/skill/questão) e o banco não está; ou
- uma categoria (subjects, skills, questões ou lições) perderia pelo menos 10 linhas **e** mais de 20% do total existente.

A recusa acontece antes de escrever, aborta a transação e não registra publicação. Para remoções legítimas há `--max-delete-percent=NN` (0–100) e `--allow-empty-snapshot`; `--plan` executa a reconciliação e desfaz, mostrando o que mudaria sem gravar nada.

### 6. Saída e observabilidade

- A execução emite um resumo estruturado: publicação, checksum, commit, duração e contagens.
- Erros de validação são listados de forma acionável; erros de banco não expõem SQL ou credenciais no relatório público.
- O código de saída é `0` apenas em sucesso completo; a recusa do freio de remoção usa o código `2`.

## Alternativas consideradas

| Alternativa | Prós | Contras | Por que não |
|---|---|---|---|
| Manter upserts sem deletes | Nenhuma mudança | O banco deixa de refletir o Git; conteúdo removido continua público | Não corrige `ARQ-02` |
| Truncar e recarregar tudo | Sempre consistente, com os mesmos IDs determinísticos | Apaga versões históricas e cria uma janela vazia para os leitores | Contraria ADR-0012 e o requisito de disponibilidade |
| Staging + diff persistido | Escala e auditoria detalhada | Complexidade operacional e schema extra sem necessidade atual | Adiado; reavaliar por volume |
| Validar por pacote e confiar na soma | Menos memória | Não detecta colisões e referências cruzadas | Rejeitado |
| Deletar versões antigas a cada importação | Banco “limpo” | Perde a versão que corrigiu tentativas anteriores | Contraria ADR-0012 |

## Consequências

- O importador cresce em responsabilidade: parser, validação global, cálculo de diff, reconciliação e publicação.
- O banco passa a ser reproduzível a partir do Git e deixa de acumular lixo lógico.
- A transação única fornece atomicidade, mas exige cuidado com locks e ordem de exclusão.
- O `content_checksum` habilita cache, readiness e auditoria de release.
- A Fase 4 cria `catalog_publication`, a constraint de skill primária, a unicidade de lição e o índice de `is_current`; a Fase 6 refatora o importador e aplica a reconciliação.

## Critério de aceite

1. `importar → remover vínculo, alternativa, questão, skill e subject → reimportar` não deixa registros órfãos nem relações obsoletas.
2. IDs duplicados no catálogo global falham antes de qualquer escrita.
3. Pré-requisito entre subjects é aceito quando o grafo global é acíclico e rejeitado quando forma ciclo.
4. Duas importações concorrentes não publicam simultaneamente; a segunda falha com mensagem clara ou aguarda dentro do `lock_timeout`.
5. Uma importação inválida faz rollback e deixa o catálogo anterior intacto.
6. Reimportar o mesmo snapshot não cria versões novas e produz o mesmo `content_checksum`.
7. A execução bem-sucedida registra publicação com contagens e checksum; a falha registra diagnóstico.
