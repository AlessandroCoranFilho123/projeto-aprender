# Projeto Aprender — instruções para agentes

## Política de commit e push (permanente)

- **Commite tudo, sempre, sem pedir autorização.** Ao concluir qualquer tarefa ou alteração, crie o commit de todo o trabalho no repositório, mesmo que o commit não tenha sido pedido explicitamente.
- **Commits sempre na conta do usuário.** Antes de commitar, confira `git config user.name`/`user.email`: os commits devem sair como `Alessandro Coran Filho <alessandrocoran90@gmail.com>` (conta GitHub `AlessandroCoranFilho123`), para ficarem atribuídos a ela. Se a identidade estiver errada, corrija a config local antes de commitar.
- **Push exige autorização explícita.** Nunca execute `git push` sem confirmação do usuário. Force-push e reescrita de histórico também exigem instrução explícita.
- **Todo push é seguido de monitoramento do CI.** Após `git push`, acompanhe os workflow runs do GitHub Actions (`gh run list` / `gh run view <id> --log-failed`) até todos concluírem. Se algum job falhar, diagnostique a causa raiz, corrija, rode as validações relevantes localmente, commit, push de novo e monitore de novo — até o CI passar (ou até reportar ao usuário com evidência do que bloqueia).

## Contexto do repositório

- `frontend/`: Next.js 16 (App Router), React 19, TypeScript e KaTeX.
- `backend/`: Java 21, Spring Boot 4.2, Spring Data JPA, Flyway e PostgreSQL. O Boot 4 usa Jackson 3 (`tools.jackson`).
- `content/mathematics/`: fonte versionada do currículo; o banco é derivado pelo importador.
- `tools/content-importer/`: valida e importa pacotes de conteúdo.
- A API ainda não tem autenticação por decisão da v1 (ADR-0003). Não exponha dados pessoais nem crie escrita de usuário sem discutir autenticação e autorização.

## Antes de alterar código

1. Preserve IDs, códigos e slugs existentes de subjects, skills, lições e questões.
2. Em mudanças de Next.js, leia também `frontend/AGENTS.md` e a documentação da versão instalada em `frontend/node_modules/next/dist/docs/`.
3. Uma lição pertence a uma skill pelo front matter `skill:`. Não duplique o título da lição em um H1: a página já renderiza `lesson.title`.
4. Níveis das skills são derivados de `order_index`: 101+ Básico, 201+ Intermediário e 301+ Avançado.
5. Não versione `.env`, banco, dumps, chaves ou segredos. Use `.env.example` apenas com placeholders.
6. Faça alterações pequenas, adicione testes quando o comportamento mudar e mantenha a interface em português do Brasil.

## Verificação obrigatória

Execute os comandos aplicáveis às partes alteradas:

```sh
mvn -f backend/pom.xml test
mvn -f tools/content-importer/pom.xml test
npm --prefix frontend run typecheck
npm --prefix frontend test
npm --prefix frontend run build
npm --prefix frontend audit
git diff --check
```

Antes de concluir, revise `git status --short` e o diff. Não declare que algo foi testado quando o comando não foi executado.

## Segurança

- Valide entrada e relações subject/skill/question no backend; não confie apenas no frontend.
- Não retorne gabarito antes da tentativa, stack traces ou detalhes internos do Actuator.
- Preserve CORS restrito, KaTeX com `trust: false`, containers não-root e portas locais em loopback.
- Progresso do estudante fica no `localStorage`; não armazene tokens ou dados sensíveis ali.
- Se um segredo real for encontrado, trate como incidente: remova, recomende rotação e verifique o histórico antes do push.

## Skills ECC selecionadas

As skills abaixo estão versionadas em `.opencode/skills/` e devem ser usadas quando o assunto corresponder:

| Área | Skills |
|---|---|
| Next/React/UI | `nextjs-turbopack`, `react-patterns`, `frontend-patterns`, `frontend-a11y` |
| API/Spring | `api-design`, `springboot-patterns`, `springboot-security`, `springboot-tdd`, `springboot-verification` |
| Dados | `jpa-patterns`, `postgres-patterns` |
| Qualidade | `tdd-workflow`, `verification-loop`, `coding-standards` |
| Infra/docs | `docker-patterns`, `architecture-decision-records` |
| Segurança transversal | `security-review` |

Comandos locais disponíveis: `/verify`, `/security`, `/review` e `/tdd`. Detalhes e licenciamento estão em `.opencode/README.md`.
