# Interface (v0.2)

A interface segue o layout do design de referência `projeto-aprender-ui` v3: sidebar escura, fundo quadriculado, tipografia `Bricolage Grotesque` + `Instrument Sans`, azul `#2B50E6` como cor primária e fichas em papel com caderno de margens vermelhas.

Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind e KaTeX. Páginas de catálogo usam Server Components; prática, progresso e histórico usam Client Components (ADR-0020).

## Rotas

| Rota | Conteúdo |
|---|---|
| `/` | Painel: desempenho dos últimos 7 dias, acerto, disciplina mais estudada, pontos fracos e gráfico de questões por dia |
| `/subjects` | Trilha: um card por disciplina |
| `/disciplinas/[discipline]` | Temas da disciplina, em ordem do básico ao avançado |
| `/subjects/[subjectId]` | Tema detalhado: recursos externos (vídeos e leituras), habilidades em níveis (Básico, Intermediário, Avançado), status e pré-requisitos fracos |
| `/praticar` | Sessão de prática: escolhe disciplina, tema, habilidade, dificuldade e número de questões; inclui busca por habilidade |
| `/simulados` | Catálogo de provas oficiais de ENEM, Fuvest, Unicamp e UFSC, organizado por ano |
| `/skills/[skillId]/lesson` | Lição em Markdown + LaTeX (KaTeX) |
| `/skills/[skillId]/questions` | Prática do tema, uma questão por vez, corrigida no servidor |
| `/historico` | Sessões concluídas, salvas neste navegador |


### Decisões visuais

- As telas não têm subtítulos `.lead`: a informação essencial virou chips (ex.: tema e skill na lição e nas questões). O título principal (`h1`) permanece.
- A barra verde representa **progresso (conclusão)**, não acerto: é o percentual de questões distintas já respondidas ao menos uma vez em relação ao total de questões disponível do escopo (skill, tema ou disciplina), lido de `localStorage` e dos `questionCount` do catálogo. Repetir a mesma questão não aumenta a barra; o valor satura em 100%. Os rótulos de desempenho continuam por acurácia.
- O selo “novo” saiu dos cards da trilha; a bolinha verde fica centralizada verticalmente no card.
- As lições mostram somente teoria e exemplos resolvidos — sem “Objetivo”, “Pré-requisitos”, “Exercícios”, “Autoexplicação” e sem o título “Teoria”.

## Recursos externos e simulados

- Cada tema lista vídeos do YouTube e/ou leituras externas vindos do catálogo (`resources` em `skills.yml`). Nada é embutido: os links abrem em outra aba com `rel="noopener noreferrer"` e podem ser marcados como vistos no navegador.
- `/simulados` é um catálogo de provas oficiais anteriores em subcards recolhíveis por ano. O ENEM tem links diretos para prova e gabarito dos dois dias; a Fuvest — vestibular em duas fases: 1ª fase objetiva (prova, com tipos/versões quando a edição tiver mais de uma, e gabarito único) e 2ª fase em dois dias de prova específica — também usa links diretos para os PDFs oficiais, com os nomes de arquivo explícitos por edição (o padrão de URL muda a cada ano); Unicamp e UFSC usam as páginas oficiais de acervo. Não há correção automática nem envio de respostas dessas provas.

## Tema claro e escuro

- A sidebar traz um alternador de tema (lua/sol). A escolha fica em `localStorage` (`aprender-theme`); sem escolha salva, o tema inicial segue `prefers-color-scheme` do sistema.
- O tema é aplicado pelo atributo `data-theme` no `<html>`: um script inline no layout (`THEME_INIT_SCRIPT`, estratégia `beforeInteractive`) aplica o tema antes da primeira pintura, evitando flash do tema errado; o `ThemeToggle` observa o atributo e o evento `storage` (sincroniza entre abas).
- A paleta escura vive em variáveis CSS (`[data-theme='dark']` em `globals.css`): nenhum componente conhece as duas paletas. A sidebar permanece escura nos dois temas.
- Contraste no fundo escuro usa variáveis dedicadas de texto (`--blue-ink`, `--green-ink`, `--coral-ink`) e `color-scheme: dark` para controles nativos e barras de rolagem.

## Progresso sem conta

Não há login na v1 (ADR-0003). O progresso fica **somente no navegador**, em `localStorage`:

| Chave | Conteúdo |
|---|---|
| `projeto-aprender:attempts:v2` | Até 1000 tentativas (`skillId`, `skillName`, `questionId`, `correct`, data, `questionVersionId`, `versionNumber`) |
| `projeto-aprender:sessions:v1` | Até 50 sessões concluídas |
| `projeto-aprender:resources:v1` | URLs de vídeos e leituras externas marcadas como vistas |
| `aprender-theme` | Preferência de tema (`light`/`dark`) do alternador da sidebar |

O formato v1 (`projeto-aprender:attempts:v1`) é migrado automaticamente na primeira leitura; tentativas antigas ficam com versão marcada como não registrada. A migração é idempotente e não perde dados válidos.

O servidor nunca recebe uma lista de tentativas; ele só corrige a resposta enviada. Limpar os dados do site apaga o progresso. Por isso as páginas não prometem sincronização entre dispositivos.

O painel e a trilha derivam tudo a partir das tentativas locais. Uma habilidade só recebe rótulo de desempenho depois de pelo menos 2 tentativas:

- **Dominado**: pelo menos 2 questões distintas acertadas na janela dos últimos 30 dias, com 75% de acerto.
- **Em andamento**: ao menos 45% de acerto.
- **Revisar**: abaixo de 45%.
- **Base fraca**: pré-requisito com ao menos 2 tentativas e acerto abaixo de 45%.

> Nota sobre a mudança de 14/12/2026: "Dominado" passou a exigir 2 **questões distintas** na janela de 30 dias com ≥75% de acerto; antes, bastavam 2 tentativas (a mesma questão repetida contava duas vezes). Quem já tinha progresso salvo pode ver uma habilidade "dominada" voltar para "em andamento" — não é perda de dados, é a regra nova sendo aplicada sobre o mesmo histórico. Tentativas migradas de `attempts:v1` não têm `questionVersionId`, mas contam normalmente pela `questionId` na contagem de questões distintas.

> Nota sobre a mudança de 18/12/2026: os rótulos de desempenho da trilha ("Dominado/Em andamento/Revisar X%") e os "Pontos fracos agora" do painel passaram a exibir a **acurácia atual** — a tentativa mais recente de cada questão distinta (`currentAccuracyBySkill`) — em vez do histórico completo. Refazer uma questão com acerto passa a contar para a porcentagem exibida: quem erra uma e refaz acertando tudo vê "Dominado 100%", e não um histórico que nunca chegaria a 100% de novo. O histórico completo continua salvo em `localStorage` e segue como gate de volume no aviso de "base fraca" (mínimo de tentativas registradas).

## Correção

A API nunca devolve o gabarito antes da tentativa. `POST /api/v1/skills/{skillId}/questions/{questionId}/attempt` recebe `answer` e o `questionVersionId` exibido na sessão, e devolve `correct`, `explanation`, `correctAnswer` e a versão corrigida. A UI só revela a resposta correta nesse momento; `correctAnswer` nulo é tratado sem quebrar a tela.

`GET /api/v1/skills/{skillId}/practice-session?limit=10&difficulty=easy|medium|hard` devolve uma amostra limitada pelo servidor (1 a 50). A tela de prática mostra quantas questões existem em cada nível e não inicia uma sessão vazia. A mesma questão pode aparecer em mais de uma skill quando o conteúdo usa `question_skill`.

### Estados de erro e vazio

- Falha de API é distinta de catálogo vazio: a primeira mostra uma mensagem amigável e ação de tentar novamente; a segunda mostra “Prática em breve” ou lista vazia. O `traceId` de erros 5xx fica somente no log do servidor; a interface não o exibe.
- A sessão é registrada automaticamente na última resposta; o botão “Encerrar sessão” apenas antecipa o encerramento.
- A busca por habilidade na prática filtra as opções e auto-seleciona o primeiro resultado.

## CORS

O backend expõe `APP_CORS_ORIGINS` (padrão `http://localhost:3000,http://127.0.0.1:3000`), separado por vírgula e sem barra final. Em produção, preencha com o domínio do frontend. `APP_CORS_ALLOWED_ORIGINS` continua aceito por compatibilidade.

## Acessibilidade

- Navegação principal com `aria-current`.
- Foco visível em todos os controles.
- Alternador de tema com rótulo descritivo (`Ativar tema claro/escuro`).
- Questões usam botões com `aria-pressed`; o resultado usa `role="status"`.
- Tabelas do histórico com `<caption>` e `scope="col"`.
- Gráfico semanal com alternativa textual (`ul.sr-only`) e `aria-describedby`.
- `prefers-reduced-motion` desativa animações e rolagem suave.
- Componentes-chave têm testes com `jest-axe` sem violações (painel e histórico).

## Cabeçalhos e conteúdo

O frontend aplica CSP, HSTS (produção), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` e `Permissions-Policy` via `next.config.mjs`. Markdown é renderizado por um parser próprio, sem HTML bruto, e KaTeX usa `trust: false`. Detalhes em [`SECURITY.md`](SECURITY.md).

## Limitações conhecidas

- Prática disponível em Fundamentos (160 questões, 16 habilidades), Frações (110, 11) e Porcentagem (100, 10); os demais temas ainda não têm questões (meta de 10 questões por habilidade).
- Sem login, sem sincronização e sem revisão espaçada.
- Sem PWA/app mobile.
- O histórico é local ao navegador e pode ser apagado pelo usuário.
