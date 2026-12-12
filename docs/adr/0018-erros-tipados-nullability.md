# ADR 0018 — Erros tipados, nullability e contrato de falha

- **Data:** 12/12/2026
- **Status:** Aceita
- **Decisores:** Projeto Aprender — Fase 3 da remediação das auditorias
- **Achados relacionados:** `ARQ-06`, `CQ-04`, `SEC-07`, `UX-01`

## Contexto

O cliente REST captura qualquer erro e devolve `[]` para listas ou uma lição sintética para lições. O runner interpreta lista vazia como “conteúdo não importado”. Indisponibilidade, erro 500, JSON inválido, 404 e resposta 200 legitimamente vazia tornam-se indistinguíveis.

O backend também engole falhas de gabarito e não tem uma política central de erro. O frontend chega a exibir a mensagem técnica da API. O contrato TypeScript declara `correctAnswer` como não nulo, embora o backend possa devolver `null`.

## Decisão

### 1. Formato de erro

Todo erro HTTP usa `application/problem+json`, conforme RFC 9457, com:

- `type` — URI estável do problema (`urn:aprender:problem:<code>`);
- `title` — resumo curto em português;
- `status` — código HTTP;
- `detail` — explicação segura para o usuário, sem SQL, stack, classe ou credencial;
- `instance` — caminho da requisição;
- `code` — código estável em `SCREAMING_SNAKE_CASE`, independente da mensagem;
- `traceId` — opcional, para correlação com log;
- `errors` — opcional, lista de `{ field, code, message }` para validação de entrada.

`code` é o contrato; `title` e `detail` podem evoluir sem quebrar o cliente. O OpenAPI documenta os códigos e o schema de problema.

### 2. Catálogo inicial de códigos

| HTTP | `code` | Quando |
|---:|---|---|
| 400 | `INVALID_REQUEST` | Corpo ausente ou malformado |
| 400 | `INVALID_ANSWER` | Resposta nula, vazia, longa demais ou incompatível com o tipo |
| 400 | `QUESTION_VERSION_REQUIRED` | Tentativa sem `questionVersionId` |
| 400 | `QUESTION_VERSION_MISMATCH` | Versão inexistente ou de outra questão |
| 400 | `UNKNOWN_DIFFICULTY` | Dificuldade fora do enum |
| 400 | `INVALID_LIMIT` | Limite de sessão fora da faixa |
| 404 | `SUBJECT_NOT_FOUND` | Subject inexistente |
| 404 | `SKILL_NOT_FOUND` | Skill inexistente |
| 404 | `QUESTION_NOT_FOUND` | Questão inexistente ou não vinculada à skill |
| 404 | `LESSON_NOT_FOUND` | Skill sem lição |
| 500 | `INTERNAL_ERROR` | Falha não esperada, sem detalhe interno |

Códigos novos são aditivos e documentados. Um código existente não muda de significado.

### 3. Backend

- Um `@RestControllerAdvice` centraliza a conversão de exceções em `ProblemDetail`.
- Validação de entrada usa Bean Validation e responde 400 com `errors`, quando aplicável.
- `ResponseStatusException` deixa de ser usada diretamente nos controllers para erros de domínio; exceções tipadas carregam o `code`.
- Falha ao ler ou interpretar gabarito é erro interno controlado, nunca “resposta incorreta” silenciosa.
- O backend não devolve stack trace, SQL, nome de tabela ou mensagem de framework.
- Tentativas respondem `Cache-Control: no-store`.

### 4. Frontend

- `request()` lança um `ApiError` tipado com `status`, `code`, `title`, `detail` e `traceId`; não transforma falha em lista vazia.
- Lista vazia só significa vazio quando a resposta é 200 com `[]`.
- 404 é tratado como “não encontrado” apenas nas telas de detalhe; em uma listagem, 404 é erro de contrato.
- A lição sintética é removida. Falha de carregamento mostra estado de erro com ação de tentar novamente; o conteúdo ausente continua tendo estado próprio.
- A interface escolhe a mensagem amigável pelo `code`; o `detail` técnico não é exibido. Em desenvolvimento, o erro completo pode ir para o console.
- `correctAnswer` é `string | null`; a interface trata o nulo como “resposta correta indisponível”, sem quebrar a tela.

### 5. Observabilidade

- Todo erro 5xx é logado com `traceId`, rota e `code`, sem corpo sensível.
- O `traceId` devolvido ao cliente permite cruzar o relato do usuário com o log.
- Métricas de taxa de erro por `code` entram na Fase 5; a decisão de contrato não depende delas.

## Alternativas consideradas

| Alternativa | Prós | Contras | Por que não |
|---|---|---|---|
| Manter mensagens de texto livre | Simples | O cliente não distingue causas e a mensagem muda sem aviso | Não é contrato |
| Usar apenas o status HTTP | Menos campos | Vários 400/404 diferentes ficam indistinguíveis | Insuficiente para UI e suporte |
| Devolver stack trace em desenvolvimento e produção | Diagnóstico rápido | Risco de vazamento e hábito perigoso | Log é o lugar do detalhe técnico |
| Tratar falha como vazio para “não quebrar a tela” | Nunca mostra erro | Engana o usuário e mascara indisponibilidade | Contraria o objetivo |
| Fazer `correctAnswer` sempre não nulo | Tipo mais simples | O backend pode não ter resposta canônica para tipos futuros | O contrato precisa refletir a realidade |

## Consequências

- O frontend ganha estados explícitos de carregamento, erro, vazio e não encontrado.
- O backend precisa de exceções de domínio e de um handler central, mas ganha previsibilidade e observabilidade.
- O OpenAPI passa a documentar erros e nullability, e os tipos gerados refletem isso.
- A Fase 6 implementa backend e frontend; a Fase 5 adiciona logs/métricas com `traceId`.

## Critério de aceite

1. Respostas 400, 404 e 500 usam `application/problem+json` com `code` estável e sem detalhe interno.
2. Falha de rede ou 500 na listagem exibe erro com retry; não exibe lista vazia.
3. Skill sem lição exibe “não encontrado”, não uma lição sintética.
4. `correctAnswer: null` é aceito pelo TypeScript e tratado pela interface.
5. O OpenAPI documenta todos os códigos e o schema de problema.
6. Nenhum teste encontra stack trace, SQL ou mensagem de framework em resposta HTTP.
