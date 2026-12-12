# Como contribuir — projeto-aprender

Documentação em português (pt-BR); código, nomes de classes/tabelas e comentários técnicos em inglês.

---

## 1. Antes de contribuir

- Leia o `PROMPT_OPENCODE_APRENDER_MAIS.md` (escopo do projeto).
- Trabalhe em passos pequenos e verificáveis.
- Antes de qualquer decisão arquitetural relevante, proponha 2–3 opções com trade-offs.
- Registre decisões em `docs/adr/NNNN-titulo.md` (formato ADR curto: contexto, decisão, consequências).
- Todo código novo vem com testes. Rode testes e linters antes de dizer que terminou.
- Commits pequenos, mensagens no padrão Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).

---

## 2. Adicionar conteúdo

A fonte de verdade do conteúdo fica em `content/`. Para adicionar uma nova disciplina ou tema, basta cadastrar arquivos ali — **não reescreva a aplicação**.

Exemplo de questão (YAML):

```yaml
id: nat-add-001
type: multiple_choice
difficulty: easy
skills: [nat-add-single-digit]
statement: "Quanto é 2 + 3?"
options:
  - { id: a, text: "4", common_error: "contou errado" }
  - { id: b, text: "5" }
  - { id: c, text: "6", common_error: "somou 1 a mais" }
  - { id: d, text: "3", common_error: "não somou" }
answer: b
explanation: "2 + 3 = 5."
```

O importador valida: IDs únicos, ausência de ciclos no grafo de habilidades, gabarito coerente, toda questão ligada a ao menos uma habilidade.

---

## 3. Fluxo de trabalho

1. Crie uma branch a partir de `master`.
2. Faça alterações pequenas e commite (Conventional Commits).
3. Abra um Pull Request descrevendo o que mudou e por quê.
4. Rode localmente antes do PR: `mvn -f backend/pom.xml verify`, `mvn -f tools/content-importer/pom.xml verify` e `mvn -f tools/content-importer/pom.xml exec:java -Dexec.args=--validate-only`, além de `npm ci && npm run lint && npm run typecheck && npm run test:coverage && npm run build` em `frontend/`. O CI (GitHub Actions) executa os mesmos passos, mais SpotBugs/JaCoCo, Gitleaks, OSV-Scanner, build das imagens Docker e `npm audit --audit-level=high`.
5. Após revisão e aprovação, faça merge em `master`.

---

## 4. Regras importantes

- Não coloque segredos no repositório. Use `.env` (ignorado pelo Git) e `.env.example` commitado.
- Nenhum segredo no código.
- Não copie questões de livros, apostilas ou sites. Questões devem ser originais ou paramétricas.
- Todo gabarito e explicação devem ser verificáveis.
- Licença: MIT (código e conteúdo).
