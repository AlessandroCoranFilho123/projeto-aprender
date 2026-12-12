# ADR 0013 — Semântica de `question_skill` e skill primária explícita

- **Data:** 12/12/2026
- **Status:** Aceita
- **Decisores:** Projeto Aprender — Fase 3 da remediação das auditorias
- **Achados relacionados:** `ARQ-03`, `DB-05`

## Contexto

O DER documenta `question_skill` como relação N:N, e uma questão pode avaliar mais de uma habilidade. O importador grava todas as skills nessa tabela, mas escolhe a primeira posição do YAML como skill primária de `question.skill_id`. A API ignora `question_skill`: listagem, filtro, contagens e tentativa usam apenas `question.skill_id`.

Com isso, uma questão vinculada a duas skills não aparece na segunda, não entra nas contagens dela e uma tentativa pela rota da skill secundária retorna 404. A regra também depende da ordem da lista no YAML, que é um detalhe de formatação, não uma decisão de domínio.

## Decisão

### 1. Fonte autoritativa

- `question_skill` é a fonte autoritativa para listagem, filtro, contagem, sessão de prática e autorização de tentativa.
- `question.primary_skill_id` é a skill primária explícita da questão. Ela organiza o catálogo e define a “skill dona” da questão, mas não restringe em quais skills a questão pode ser praticada.
- A skill primária precisa estar presente em `question_skill`.
- Consultas por skill usam `JOIN question_skill` e contam questões distintas; não usam mais `question.skill_id` como filtro exclusivo.

### 2. Formato do conteúdo

- `skills:` lista todas as skills avaliadas, com pelo menos um item e sem duplicidade.
- `primary_skill:` é obrigatório quando `skills:` tem mais de um item e deve ser um dos itens listados.
- Quando `skills:` tem exatamente um item, `primary_skill` pode ser omitido; a única skill é a primária.
- Não há inferência por posição. Lista vazia, skill duplicada, skill inexistente ou `primary_skill` fora de `skills` são erros de validação.
- As questões multi-skill já existentes recebem `primary_skill` explícito na migração de conteúdo da Fase 6, com o mesmo valor hoje gravado em `question.skill_id`. Nenhum ID ou vínculo é alterado por essa regularização.

### 3. Banco e API

- A Fase 4 renomeia `question.skill_id` para `question.primary_skill_id`, mantém `NOT NULL` e adiciona uma FK composta deferida `(id, primary_skill_id) → question_skill(question_id, skill_id)`. A constraint é `DEFERRABLE INITIALLY DEFERRED` para permitir inserir questão e vínculo na mesma transação.
- A Fase 4 adiciona índice reverso em `question_skill(skill_id, question_id)` para listagem e contagem por skill.
- A Fase 6 altera as consultas de questões, contagens por dificuldade, sessão de prática e tentativa para usar `question_skill`.
- A rota de tentativa aceita a questão quando a skill da URL está em `question_skill`, seja primária ou secundária; skill não vinculada continua retornando 404.
- O progresso local continua registrando a skill da rota em que a tentativa ocorreu; a mesma questão pode gerar tentativas em skills diferentes, e isso é intencional.

### 4. Documentação

`docs/DATABASE.md` e o DER passam a distinguir “skill primária” de “skills avaliadas”. A expressão “skill da questão” sem qualificador deixa de ser usada.

## Alternativas consideradas

| Alternativa | Prós | Contras | Por que não |
|---|---|---|---|
| N:N real sem skill primária | Modelo mais simples | Perde a noção de dona da questão usada para organização e navegação | A primária é útil e barata de manter explícita |
| Uma skill por questão, removendo `question_skill` | Cardinalidade simples | Perde questões que avaliam mais de uma habilidade e contraria o conteúdo existente | Reduz o valor pedagógico e o modelo já é N:N |
| Manter a primeira skill da lista como primária | Nenhuma mudança de conteúdo | A ordem do YAML vira regra de domínio e falha silenciosamente | Rejeitado |
| Validar a primária apenas no importador | Menos mudança de schema | O banco aceitaria estado inválido | A constraint fecha o invariante |

## Consequências

- Uma questão com duas skills aparece, conta e pode ser respondida nas duas.
- O conteúdo multi-skill precisa declarar `primary_skill`; a migração é explícita e preserva os IDs atuais.
- Consultas passam a fazer join com `question_skill`, o que exige o índice reverso da Fase 4.
- A FK composta circular entre `question` e `question_skill` exige constraints deferidas e ordem de exclusão cuidadosa no importador.

## Critério de aceite

1. Uma questão vinculada a duas skills aparece na listagem das duas, entra nas contagens das duas e aceita tentativa pelas duas rotas.
2. Uma tentativa por skill não vinculada retorna 404.
3. `primary_skill` ausente em questão multi-skill, duplicada ou fora de `skills` falha a validação com mensagem que identifica a questão.
4. O banco rejeita uma questão cuja `primary_skill_id` não exista em `question_skill`.
5. O progresso da skill secundária registra a tentativa sem alterar a skill primária da questão.
