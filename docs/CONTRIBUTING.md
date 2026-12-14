# Como contribuir — projeto-aprender

Documentação em português (pt-BR); código, nomes de classes/tabelas e comentários técnicos em inglês.

Antes de começar, leia o índice [`README.md`](README.md). Para ambiente local, use [`DEVELOPMENT.md`](DEVELOPMENT.md); para testes, [`TESTING.md`](TESTING.md); para conteúdo, [`CONTENT.md`](CONTENT.md).

---

## 1. Princípios

- Trabalhe em passos pequenos e verificáveis.
- Antes de uma decisão arquitetural relevante, proponha 2–3 opções com trade-offs.
- Registre a decisão em `docs/adr/NNNN-titulo.md` (contexto, decisão, consequências). ADRs são históricas: não reescreva uma decisão aceita; crie uma substituta ou uma nota de implementação datada.
- Todo comportamento novo ou corrigido vem com teste. Não declare algo testado sem executar o comando e registrar o resultado.
- Preserve IDs, códigos e slugs existentes de subjects, skills, lições e questões.
- Commits pequenos, no padrão Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`).
- Não commite segredos. O `.env` é ignorado; use `.env.example` apenas com placeholders.

---

## 2. Adicionar ou alterar conteúdo

A fonte de verdade fica em `content/`. O formato completo, os campos obrigatórios e as validações estão em [`CONTENT.md`](CONTENT.md). Resumo:

- `content/<disciplina>/<tema>/skills.yml` — metadados do tema e habilidades.
- `lessons/*.md` — uma lição por skill, com front matter `skill:` e `title:`.
- `questions/questoes.yml` — questões `multiple_choice`, `true_false` ou `numeric`.

Exemplo de questão (item dentro da lista `questions:`):

```yaml
questions:
  - id: nat-add-001
    type: multiple_choice
    difficulty: easy
    skills: [nat-add-single-digit]
    statement: "Quanto é $4 + 3$?"
    options:
      - { id: a, text: "$6$", common_error: "contou um número a menos" }
      - { id: b, text: "$7$" }
      - { id: c, text: "$8$", common_error: "contou um número a mais" }
      - { id: d, text: "$5$", common_error: "somou 1 em vez de 3" }
    answer: b
    explanation: "Começando em 4 e somando 3 unidades, chegamos em 7: $4 + 3 = 7$."
```

Regras rápidas:

- Não renomeie IDs existentes; eles determinam UUIDs e o progresso no navegador.
- Use `primary_skill` quando a questão avaliar mais de uma skill.
- Toda questão precisa de gabarito coerente e explicação verificável.
- Não copie questões de livros, apostilas ou sites; produza conteúdo original ou paramétrico.
- Rode `--validate-only` antes de abrir o PR.

---

## 3. Fluxo de trabalho

1. Crie uma branch a partir de `master`.
2. Faça alterações pequenas e commite (Conventional Commits).
3. Rode os gates aplicáveis (seção 4).
4. Abra um Pull Request descrevendo o que mudou, por quê e qual evidência foi obtida.
5. Após revisão e CI verde, faça merge em `master`.

O CI roda em todo push e pull request. O deploy do backend no Render só é disparado após o workflow `CI` concluir com sucesso em `master`.

---

## 4. Gates antes do PR

```sh
# Backend
mvn -f backend/pom.xml verify

# Importador
mvn -f tools/content-importer/pom.xml verify
mvn -f tools/content-importer/pom.xml exec:java "-Dexec.args=--validate-only"

# Frontend
npm --prefix frontend ci
npm --prefix frontend run format:check
npm --prefix frontend run check:api
npm --prefix frontend run lint
npm --prefix frontend run typecheck
npm --prefix frontend run test:coverage
npm --prefix frontend run build
npm --prefix frontend audit

# Repositório
git diff --check
```

O que cada gate cobre:

| Gate | Verifica |
|---|---|
| `mvn verify` (backend) | Testes, JaCoCo ≥ 60% de instruções, SpotBugs, contrato OpenAPI |
| `mvn verify` (importador) | Testes, parser/validador/reconciliação e empacotamento |
| `--validate-only` | Catálogo real sem tocar no banco |
| `format:check` | Prettier |
| `check:api` | Tipos gerados iguais ao OpenAPI; compara com o HEAD, então commite a regeneração |
| `lint` | ESLint 9 (flat config) |
| `typecheck` | `tsc --noEmit` |
| `test:coverage` | Vitest + thresholds 65/55/75/65 |
| `build` | Next.js de produção |
| `audit` | `npm audit` sem vulnerabilidades high/critical |
| `git diff --check` | Espaços em branco e conflitos |

E2E (`npm --prefix frontend run test:e2e`) é obrigatório quando o fluxo de estudo/prática/histórico muda; o CI também o executa.

---

## 5. Mudanças de API

1. Altere controllers/DTOs e o teste `OpenApiContractTest`.
2. Regenere `docs/api/openapi.yaml` (`mvn -f backend/pom.xml test`).
3. Regenere os tipos (`npm --prefix frontend run generate:api`).
4. Atualize [`API.md`](API.md) se o comportamento ou os códigos de erro mudarem.
5. Garanta que `check:api` e o gate de drift do CI passem.

Mudanças incompatíveis exigem nova versão (`/api/v2`) ou transição documentada.

---

## 6. Mudanças de banco

- Nunca edite V1/V2 aplicadas; crie `V3__...sql`.
- Prefira migrações aditivas; valide dados antes de constraints.
- Não apague conteúdo para fazer a migração passar: aborte com diagnóstico.
- Alinhe entidades JPA, schema espelho dos testes do importador e [`DATABASE.md`](DATABASE.md).
- Rode `mvn -f backend/pom.xml verify` e os testes de migração.

---

## 7. Regras de segurança

- Nenhum segredo no código, em issue ou em log.
- Valide entrada no servidor; não confie apenas no frontend.
- Não retorne gabarito antes da tentativa, stack trace ou detalhes internos.
- Preserve CORS restrito, CSP, KaTeX com `trust: false` e containers não-root.
- O progresso do estudante fica no `localStorage`; não armazene tokens ou dados sensíveis ali.
- Se encontrar um segredo real, trate como incidente: remova, recomende rotação e verifique o histórico antes do push (ver [`SECURITY.md`](SECURITY.md)).

---

## 8. Estilo

- Código e nomes técnicos em inglês; interface e documentação em pt-BR.
- Siga o estilo do arquivo ao redor; não reformate arquivos não relacionados.
- Evite duplicação de título no corpo da lição: a página já renderiza `lesson.title`.
- Mantenha acessibilidade: labels, foco visível, `aria-*` quando necessário e testes com `jest-axe` para componentes interativos.
- Não adicione dependência sem justificar no PR e verificar licença/CVE.

---

## 9. Checklist do PR

- [ ] Escopo pequeno e descrito.
- [ ] Testes adicionados/atualizados para o comportamento.
- [ ] Gates da seção 4 executados (com saída registrada).
- [ ] `docs/api/openapi.yaml` e `src/types/api.generated.ts` sincronizados, se aplicável.
- [ ] Migração nova (não edição de V1/V2), se aplicável.
- [ ] Documentação atualizada (API, DATABASE, CONTENT, TESTING, SECURITY).
- [ ] Sem segredos, dados pessoais ou artefatos gerados.
- [ ] `git diff --check` limpo.

Licença: MIT (código e conteúdo).
