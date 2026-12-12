# ADR 0012 — Versionamento de questão de ponta a ponta

- **Data:** 12/12/2026
- **Status:** Aceita
- **Decisores:** Projeto Aprender — Fase 3 da remediação das auditorias
- **Achados relacionados:** `ARQ-01`, `DB-01`, `DB-02`, `CQ-07`

## Contexto

O importador grava sempre `version_number = 1` e sobrescreve enunciado, gabarito, explicação e alternativas dessa versão. O `GET` não devolve a identidade da versão, o `POST` de tentativa contém apenas a resposta e o serviço busca novamente a versão corrente. Se uma importação acontecer entre o `GET` e o `POST`, o estudante pode responder ao enunciado antigo e ser corrigido pelo gabarito novo. O histórico local também não registra qual versão sustentou o resultado.

Além disso, o índice de `is_current` não é único e o ID das alternativas é derivado apenas da questão e do `option_id`, o que colide quando existir uma segunda versão. A decisão precisa cobrir importador, banco, API e `localStorage` ao mesmo tempo; corrigir apenas uma camada mantém a corrida.

## Decisão

### 1. Identidade e conteúdo versionado

- `question` é a identidade estável da questão: `id`, `slug`, `type` e `primary_skill_id` (ADR-0013).
- O conteúdo que pode afetar a correção ou a experiência da tentativa é versionado em `question_version`: `statement_md`, `answer_json`, `explanation_md` e o conjunto completo de alternativas.
- `question.type` é **imutável** para uma mesma questão. Mudar de `multiple_choice` para `numeric`, por exemplo, exige um novo ID de questão e é erro de validação no importador. Isso evita que uma versão histórica seja corrigida com a regra de outro tipo.
- `difficulty`, `slug` e metadados de ordenação são mutáveis e não criam versão; eles não alteram a correção.
- Cada questão tem no máximo uma versão corrente (`is_current = TRUE`). A Fase 4 cria um índice único parcial `(question_id) WHERE is_current` e a migração corrige eventuais duplicidades antes de criá-lo (`DB-01`).
- A troca de `is_current`, a inserção da nova versão e a inserção das novas alternativas acontecem na mesma transação.

### 2. Regra de criação de versão

O importador calcula um `content_hash` canônico (SHA-256) sobre:

- `type`;
- `statement_md`;
- `answer_json` canonicalizado (chaves ordenadas, sem espaços insignificantes);
- `explanation_md`;
- lista ordenada de alternativas com `option_id`, `text_md`, `is_correct` e `common_error`.

Regras:

- hash igual ao da versão corrente: nenhuma versão é criada; apenas metadados mutáveis são atualizados;
- hash diferente: cria `version_number = max(version_number) + 1`, copia o conjunto de alternativas e passa `is_current` para a nova versão;
- versões históricas nunca são atualizadas nem têm alternativas alteradas;
- o UUID da nova versão é determinístico no mesmo esquema já usado (`question_version::<id-da-questão>::<numero>`), preservando os IDs existentes;
- alternativas de versões novas derivam o UUID de `question_version::<versionId>::<optionId>`; os IDs já gravados da versão 1 não mudam. Isso elimina a colisão de `DB-02` sem reescrever o histórico;
- questão removida do Git é removida com todas as versões e alternativas (hard delete), porque a v1 não persiste tentativas no servidor. Se tentativas passarem a ser persistidas, a política vira tombstone/soft delete por nova ADR.

### 3. Contrato HTTP

`QuestionDTO` passa a devolver:

- `questionVersionId` — UUID da versão exibida;
- `versionNumber` — número inteiro da versão exibida.

`QuestionAttemptRequest` passa a exigir:

- `answer` — resposta do estudante;
- `questionVersionId` — versão exibida no `GET`.

Regras de correção:

- a versão informada precisa pertencer à questão da rota; caso contrário, `400` com código `QUESTION_VERSION_MISMATCH`;
- a ausência de `questionVersionId` é `400` com código `QUESTION_VERSION_REQUIRED`;
- a correção usa exatamente a versão informada, mesmo que ela não seja mais a corrente;
- não existe fallback para a versão corrente;
- a resposta da tentativa devolve o `questionVersionId` efetivamente corrigido.

A mudança é incompatível com o contrato atual e será aplicada de uma vez no backend e no frontend na Fase 6. Não haverá modo duplo nem campo opcional.

### 4. Progresso local

- As tentativas passam para `projeto-aprender:attempts:v2`, com `questionVersionId` e `versionNumber`.
- Na primeira leitura, os dados de `projeto-aprender:attempts:v1` são migrados sem perda: tentativas antigas recebem `questionVersionId: null` e `versionNumber: null`. A interface as trata como “versão não registrada”, sem inventar uma versão.
- Novas tentativas só são gravadas com a versão devolvida pelo `GET`; se ela faltar, a prática falha com erro visível em vez de gravar um registro incompleto.
- A leitura valida a estrutura de cada item e descarta apenas entradas inválidas, não o histórico inteiro (`CQ-07`).
- O histórico continua agrupado por questão, mas passa a conseguir exibir a versão quando ela existir.

## Alternativas consideradas

| Alternativa | Prós | Contras | Por que não |
|---|---|---|---|
| Manter a sobrescrita da versão 1 | Nenhuma migração de schema | Perde o histórico, mantém a corrida entre `GET` e `POST` e impede auditar qual gabarito corrigiu | Não corrige o defeito |
| Criar versão só quando o gabarito muda | Menos versões | Enunciado, explicação e alternativas antigas deixam de corresponder ao que o estudante viu | O histórico ficaria enganoso |
| Versionar também `type` e `difficulty` | Flexibilidade total | Aumenta a migração e o contrato sem necessidade atual | `type` fica imutável e `difficulty` não afeta correção; reavaliar se surgir requisito |
| Não enviar a versão e confiar na corrente | Nenhuma mudança no cliente | A corrida continua e o histórico não registra a versão | Rejeitado |

## Consequências

- O banco cresce de forma append-only para versões de questões existentes; isso é intencional e cabe no modelo de conteúdo.
- O importador fica responsável por diferenciar mudança semântica de metadados e por manter a troca de `is_current` atômica.
- O frontend passa a carregar a versão em toda tentativa e a migrar o histórico local.
- A Fase 4 implementa o índice único parcial e os demais invariantes de schema; a Fase 6 altera importador, DTOs, serviço, controller, cliente e `localStorage`.

## Critério de aceite

1. Um teste obtém a versão N, importa uma versão N+1 com outro gabarito e comprova que a tentativa da versão N continua sendo corrigida pela versão N.
2. Novas listagens retornam N+1 como corrente.
3. Uma tentativa com `questionVersionId` de outra questão retorna `400 QUESTION_VERSION_MISMATCH`.
4. Reimportar conteúdo idêntico não cria versão; alterar enunciado, gabarito, explicação ou alternativa cria exatamente uma versão nova.
5. O banco rejeita duas versões correntes para a mesma questão.
6. O histórico local anterior à mudança é preservado após a migração.
