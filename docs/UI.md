# Interface (v0.1)

A interface segue o layout do design de referência `projeto-aprender-ui` v3: sidebar escura, fundo quadriculado, tipografia `Bricolage Grotesque` + `Instrument Sans`, azul `#2B50E6` como cor primária e fichas em papel com caderno de margens vermelhas.

## Rotas

| Rota | Conteúdo |
|---|---|
| `/` | Painel: desempenho dos últimos 7 dias, acerto, disciplina mais estudada, pontos fracos e gráfico de questões por dia |
| `/subjects` | Trilha: um card por disciplina |
| `/disciplinas/[discipline]` | Temas da disciplina, em ordem do básico ao avançado |
| `/subjects/[subjectId]` | Tema detalhado: habilidades em níveis (Básico, Intermediário, Avançado), status e pré-requisitos fracos |
| `/praticar` | Sessão de prática: escolhe disciplina, tema, habilidade, dificuldade e número de questões |
| `/skills/[skillId]/lesson` | Lição em Markdown + LaTeX (KaTeX) |
| `/skills/[skillId]/questions` | Prática do tema, uma questão por vez, corrigida no servidor |
| `/historico` | Sessões concluídas, salvas neste navegador |
| `/revisao` | Placeholder da revisão espaçada (Fase 4, depende de login/ADR) |

## Progresso sem conta

Não há login na v1 (ver ADR-0003). O progresso fica **somente no navegador**, em `localStorage`:

| Chave | Conteúdo |
|---|---|
| `projeto-aprender:attempts:v1` | Até 1000 tentativas (`skillId`, `questionId`, `correct`, data) |
| `projeto-aprender:sessions:v1` | Até 50 sessões concluídas |

O servidor nunca recebe uma lista de tentativas; ele só corrige a resposta enviada. Limpar os dados do site apaga o progresso. Por isso as páginas não prometem sincronização entre dispositivos.

O painel e a trilha derivam tudo a partir das tentativas locais:

- **Dominado**: pelo menos 2 tentativas e 75% de acerto.
- **Em andamento**: ao menos 45% de acerto.
- **Revisar**: abaixo de 45%.
- **Base fraca**: pré-requisito com tentativas e acerto abaixo de 50%.

## Correção

A API nunca devolve o gabarito antes da tentativa. `POST /api/v1/skills/{skillId}/questions/{questionId}/attempt` recebe `answer` e o `questionVersionId` exibido na sessão, e devolve `correct`, `explanation`, `correctAnswer` e a versão corrigida. A UI só revela a resposta correta nesse momento.

`GET /api/v1/skills/{skillId}/practice-session?limit=10&difficulty=easy|medium|hard` devolve uma amostra limitada pelo servidor (1 a 50). A tela de prática mostra quantas questões existem em cada nível e não inicia uma sessão vazia.

## CORS

O backend expõe `APP_CORS_ORIGINS` (padrão `http://localhost:3000,http://127.0.0.1:3000`), separado por vírgula e sem barra final. Em produção, preencha com o domínio do frontend. `APP_CORS_ALLOWED_ORIGINS` continua aceito por compatibilidade.

## Acessibilidade

- Navegação principal com `aria-current`.
- Foco visível em todos os controles.
- Questões usam botões com `aria-pressed`; o resultado usa `role="status"`.
- `prefers-reduced-motion` desativa animações/rolagem suave do sistema.
