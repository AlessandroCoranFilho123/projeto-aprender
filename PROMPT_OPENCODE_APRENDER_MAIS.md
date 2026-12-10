# Aprender+ — Prompt inicial do projeto

Você é um engenheiro de software sênior me ajudando a construir o **Aprender+**, uma plataforma pública (GitHub) de estudos orientada por métodos de aprendizagem baseados em evidência, começando por **Matemática**, com frontend e backend separados.

Leia tudo antes de agir. **Não escreva código de aplicação ainda.** A primeira entrega é descrita na seção 15.

---

## 1. Objetivo do produto

Transformar estudo em um processo organizado: o aluno segue um roadmap por temas, estuda a teoria, vê exemplos resolvidos, pratica com exercícios de um banco de questões, demonstra domínio e recebe revisões automáticas do que errou ou está esquecendo.

Diferencial pretendido (não é um clone de vídeo-aula): **roadmap como grafo de pré-requisitos + banco de questões ligado a habilidades + revisão espaçada baseada nos erros reais**.

Requisito estrutural: adicionar uma nova disciplina no futuro deve ser **cadastrar conteúdo**, não reescrever a aplicação.

## 2. Regras de trabalho (obrigatórias)

1. Trabalhe em passos pequenos e verificáveis. Antes de qualquer decisão arquitetural relevante, **pergunte** ou proponha 2–3 opções com trade-offs e espere minha escolha.
2. Registre decisões em `docs/adr/NNNN-titulo.md` (formato ADR curto: contexto, decisão, consequências).
3. Nada de segredos no repositório. Use `.env` ignorado pelo Git e `.env.example` / `application-example.yml` commitados.
4. Todo código novo vem com testes. Rode testes e linters antes de dizer que terminou, e informe o resultado real.
5. Se eu pedir algo que contradiz este documento ou é um risco (segurança, dados, escopo), diga e explique antes de fazer.
6. Commits pequenos, mensagens no padrão Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).
7. Documentação em português (pt-BR); código, nomes de classes/tabelas e comentários técnicos em inglês.
8. Não invente conteúdo matemático. Todo gabarito e explicação precisa ser verificável; quando gerar questões, mostre a resolução para eu revisar.

## 3. Escopo da v1 (fatia vertical)

A v1 entrega **um único tema completo, de ponta a ponta**, antes de qualquer outro:

- Tema inicial sugerido: **Frações** (alternativa: equações de 1º grau). Confirmar comigo.
- Fluxo: listar temas → ver roadmap do tema (habilidades e pré-requisitos) → estudar teoria e exemplos → responder questões → ver correção e explicação → registrar tentativa → ver progresso por habilidade → fila de revisão de erradas/vencidas.
- Um usuário (eu) no início; arquitetura pronta para múltiplos usuários.
- Tipos de questão na v1: **múltipla escolha, verdadeiro/falso, resposta numérica**.
- ~20 a 30 questões reais no tema inicial, com explicação e distratores baseados em erros comuns.

### Fora de escopo da v1 (não implementar, não modelar além do necessário)

Contribuições públicas de conteúdo, simulados, associação de elementos, preenchimento de lacunas, resposta textual aberta, resolução passo a passo corrigida automaticamente, gamificação, notificações, app mobile, outras disciplinas além de Matemática, bloqueio rígido de progressão.

## 4. Roadmap de Matemática (dado, não estrutura de código)

Temas candidatos, em ordem sugerida **apenas como visão geral** (a ordem real vem do grafo de pré-requisitos entre habilidades):

1. Fundamentos (naturais, inteiros, operações, propriedades, expressões numéricas)
2. Frações e decimais
3. Divisibilidade e primos (múltiplos, divisores, MMC, MDC, fatoração)
4. Razão, proporção e porcentagem
5. Potenciação e radiciação
6. Álgebra básica
7. Equações e inequações
8. Funções
9. Geometria plana
10. Geometria espacial
11. Trigonometria
12. Sequências e progressões
13. Probabilidade e estatística
14. Matemática avançada (logaritmos, exponenciais, limites, derivadas, integrais)

Somente o tema da v1 é detalhado agora. Os demais entram como entradas "planejado" no roadmap, sem conteúdo.

## 5. Modelo de ensino (hierarquia e etapas)

- Hierarquia de conteúdo: **árvore auto-referenciada** (`content_node` com `parent_id` e `type`: subject, topic, module, subtopic). Não criar uma tabela por nível.
- Etapas de um subtópico: Objetivos → Pré-requisitos → Teoria → Exemplos resolvidos → Exercícios → Avaliação → Revisão.
- "Atividades" **fora da v1** até eu definir o que é (a proposta original não distinguia de exercícios).
- Progressão por **habilidade (skill)**, não por subtópico. Um subtópico agrupa várias habilidades (ex.: Multiplicação → tabuada, com reserva, decimais, estimativa).
- **Pré-requisitos formam um grafo dirigido acíclico** entre habilidades (`skill_prerequisite`). Validar ausência de ciclos ao importar conteúdo.
- Avanço **livre com avisos** ("este tema exige X; seu domínio em X é 40%"). Bloqueio rígido é opcional e fica para depois. Prever um teste diagnóstico futuro, sem implementar na v1.

## 6. Métodos de aprendizagem (como entram no produto)

Implementar como comportamento do sistema, não só como texto:

| Método | Papel no produto | Observação de evidência |
|---|---|---|
| Prática de recuperação (active recall) | Exercícios antes de reler teoria; revisão sem consulta | Evidência forte |
| Repetição espaçada | Fila de revisão com `review_state` por usuário e item | Evidência forte. Começar com **SM-2**; avaliar FSRS depois |
| Exemplos resolvidos | Exemplos antes de exercícios, com retirada gradual de apoio | Evidência boa; efeito de reversão de expertise para quem já domina |
| Intercalação | Listas de revisão mistas entre habilidades relacionadas | Evidência razoável; iniciante precisa de blocos antes |
| Autoexplicação / Feynman | Campo opcional "explique com suas palavras" (não corrigido automaticamente) | Pouca pesquisa específica do "Feynman"; autoexplicação tem apoio |
| Prática deliberada | Recomendar questões na habilidade mais fraca | Origem em desempenho de especialistas; aplicação escolar é interpretação |

Na documentação pública **não afirmar "comprovado cientificamente"** sem citar fonte. Criar `docs/PEDAGOGY.md` com referências (ponto de partida: Dunlosky et al., 2013, "Improving Students' Learning With Effective Learning Techniques").

## 7. Banco de questões

- Cada questão é um registro independente; **nunca** no código do frontend.
- Separar **questão**, **versão da questão**, **tentativa**.
- **Versionamento desde o início**: editar enunciado/gabarito cria nova versão; tentativas referenciam a versão que o aluno viu.
- Campos principais: enunciado (Markdown + LaTeX), tipo, dificuldade, habilidades relacionadas (N:N), alternativas (quando houver), gabarito, explicação passo a passo, erros comuns associados a distratores, tags.
- **Tentativa** guarda: usuário, versão da questão, **resposta dada (JSONB)**, correto, tempo gasto, contexto (exercício, revisão, simulado futuro), data.
- **Correção sempre no servidor.** A API nunca envia o gabarito antes da tentativa.
- Resposta numérica: definir regras explícitas de equivalência (`1/2`, `0,5`, `0.5`, `2/4`), vírgula decimal brasileira, tolerância e se fração não simplificada é aceita. Documentar em ADR.
- Previsão futura (não implementar agora, só não bloquear): **questões paramétricas** com template, faixas de valores e gerador de distratores.

## 8. Matemática no texto

Todo texto matemático (teoria, enunciados, alternativas, explicações) é **Markdown com LaTeX**, renderizado com **KaTeX** no frontend. Definir isso antes de escrever qualquer conteúdo.

## 9. Modelo de dados mínimo (rascunho a refinar com Flyway)

- `content_node` (árvore)
- `skill`, `skill_prerequisite` (grafo)
- `lesson` (teoria/exemplos em Markdown + LaTeX)
- `question`, `question_version`, `question_option`, `question_skill`
- `user_account`
- `attempt`
- `review_state` (usuário, item, intervalo, facilidade, próxima revisão, acertos seguidos)
- `skill_mastery` (derivado das tentativas; view ou cache)

Propor o DER completo e esperar minha aprovação **antes** de criar migrações. Migrações sempre via **Flyway**, nunca alterar migração já aplicada.

## 10. Arquitetura e stack

- **Backend**: Java 21+, Spring Boot, REST/JSON, Spring Data JPA, PostgreSQL, Flyway, Spring Security, JUnit 5 + Mockito, Testcontainers para testes de integração com Postgres real.
- **Frontend**: TypeScript + React. Opções a decidir comigo via ADR: **Next.js usado só como cliente** (sem API routes próprias, para não criar duas camadas de backend) ou **Vite + React**. Critério: preciso de SEO/SSR nas páginas de teoria?
- Estilo: Tailwind CSS. Testes: Vitest; E2E com Playwright.
- Autenticação: propor entre **sessão com cookie HttpOnly** (mais simples e segura se front e back compartilham domínio) e **JWT**. Decidir via ADR. Na v1, uma conta basta.
- Ambiente local: **Docker Compose** (Postgres + backend + frontend).
- Deploy: fora da v1. Registrar em ADR as restrições conhecidas (Java em plano gratuito costuma dormir e ter cold start lento; Postgres gerenciado gratuito como Neon/Supabase).

## 11. Estrutura do repositório (monorepo público)

```
aprender-mais/
├── frontend/
├── backend/
├── content/                 # fonte de verdade do conteúdo
│   └── mathematics/
│       └── fractions/
│           ├── skills.yml
│           ├── lessons/*.md
│           └── questions/*.yml
├── database/
│   └── seeds/               # somente dados de desenvolvimento
├── tools/
│   └── content-importer/    # valida e importa content/ para o banco
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── PEDAGOGY.md
│   ├── ROADMAP.md
│   ├── CONTRIBUTING.md
│   └── adr/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
├── docker-compose.yml
├── README.md
├── LICENSE                  # código
└── LICENSE-CONTENT          # conteúdo
```

**Fonte de verdade do conteúdo = arquivos em `content/` versionados no Git.** O banco é derivado, populado por um importador idempotente que valida: ids únicos, ausência de ciclos no grafo de habilidades, gabarito coerente com o tipo, toda questão ligada a pelo menos uma habilidade. O frontend nunca depende da estrutura dos arquivos.

Exemplo de questão (formato a refinar):

```yaml
id: frac-add-001
type: multiple_choice
difficulty: easy
skills: [frac-add-same-denominator]
statement: "Quanto é $\\frac{2}{7} + \\frac{3}{7}$?"
options:
  - { id: a, text: "$\\frac{5}{14}$", common_error: "somou numeradores e denominadores" }
  - { id: b, text: "$\\frac{5}{7}$" }
  - { id: c, text: "$\\frac{6}{7}$", common_error: "multiplicou numeradores" }
  - { id: d, text: "$\\frac{1}{7}$", common_error: "subtraiu em vez de somar" }
answer: b
explanation: "Com denominadores iguais, somam-se os numeradores e mantém-se o denominador: $\\frac{2+3}{7}=\\frac{5}{7}$."
```

## 12. Segurança, privacidade e licença

- Senhas com hash forte (Argon2 ou BCrypt via Spring Security). Validação de entrada. Proteção CSRF conforme a estratégia de autenticação escolhida. CORS restritivo. Rate limiting no login.
- **LGPD**: o público potencial inclui menores de 18 anos; tratamento de dados de crianças exige consentimento de pai/mãe ou responsável. Na v1, uso pessoal. Antes de abrir contas públicas, registrar ADR sobre dados coletados, retenção e consentimento. Preferir visitante com progresso local e conta opcional.
- Dependências: habilitar Dependabot e varredura de segredos no GitHub.
- **Licenças**: código sob MIT ou Apache-2.0; conteúdo sob CC BY-SA 4.0 (ou similar). **Não copiar** questões de livros, apostilas ou sites. Provas oficiais (ex.: ENEM) só após verificar os termos de uso. Questões originais minhas ou paramétricas são o padrão.

## 13. Qualidade e CI

- GitHub Actions: build e testes de backend, lint/build/testes de frontend, validação do `content/` (rodar o importador em modo `--validate`).
- Backend: formatação e análise estática (Spotless/Checkstyle e SpotBugs ou equivalente).
- Frontend: ESLint + Prettier + `tsc --noEmit`.
- Cobertura mínima razoável nas regras de negócio: correção de respostas, SM-2, cálculo de domínio por habilidade, validação do grafo.

## 14. Roadmap por fatias verticais

1. **Fase 0 — Fundação de decisões**: documentos, ADRs, DER aprovado, formato de conteúdo, regras de correção numérica.
2. **Fase 1 — Esqueleto**: repositório, Docker Compose, backend e frontend "hello world" com CI e testes rodando.
3. **Fase 2 — Conteúdo do tema inicial**: habilidades, grafo de pré-requisitos, lições, 20–30 questões, importador com validação.
4. **Fase 3 — Fatia vertical**: API + telas para estudar, responder, corrigir, registrar tentativa e ver domínio por habilidade.
5. **Fase 4 — Revisão**: `review_state` com SM-2, fila de revisão, recomendações por habilidade fraca.
6. **Fase 5 — Endurecimento**: testes E2E, revisão de segurança, performance de consultas, documentação de instalação.
7. **Fases seguintes**: novos temas, tipos de questão adicionais, questões paramétricas, diagnóstico, contas públicas, deploy.

Testes e CI começam na Fase 1, não no fim.

## 15. Decisões em aberto (você deve me perguntar, não decidir sozinho)

1. Tema inicial: Frações ou Equações de 1º grau.
2. Frontend: Next.js como cliente ou Vite + React (depende de SEO).
3. Autenticação: sessão com cookie ou JWT.
4. Modelagem da hierarquia: confirmar árvore única (`content_node`).
5. Fração não simplificada é aceita como resposta numérica?
6. Licença do código (MIT ou Apache-2.0) e do conteúdo.
7. Nome do repositório e verificação de disponibilidade do nome "Aprender+" (domínio e GitHub).

## 16. Primeira tarefa (sem escrever código de aplicação)

1. Confirme que leu e entendeu o escopo; liste em até 10 linhas qualquer ambiguidade ou risco que você enxergue neste documento.
2. Faça as perguntas das decisões em aberto (seção 15), uma rodada só, numeradas.
3. Depois das minhas respostas, produza:
   - `docs/ARCHITECTURE.md` (visão geral e diagrama em Mermaid),
   - `docs/DATABASE.md` com o DER em Mermaid e a justificativa de cada tabela,
   - `docs/PEDAGOGY.md` com métodos, nível de evidência e referências,
   - `docs/ROADMAP.md`,
   - ADRs para cada decisão tomada,
   - o grafo de habilidades do tema inicial (`content/mathematics/<tema>/skills.yml`) para minha revisão.
4. Pare e espere minha aprovação antes de criar migrações ou código.
