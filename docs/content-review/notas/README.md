# Notas de revisão por tema

Cada arquivo desta pasta é a nota de revisão de um tema, produzida por um agente de revisão e consolidada em [`../../CONTENT-REVIEW.md`](../../CONTENT-REVIEW.md).

Convenção de nome: `<disciplina>--<tema>.md` (ex.: `mathematics--fundamentos.md`).

Formato esperado:

```markdown
# Revisão — <disciplina>/<tema>

- Data: <dd/mm/aaaa>
- Revisor: agente <lote> (ou humano)
- Status: aprovado | precisa de correções
- Resumo: 2–4 linhas sobre teoria e questões.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
```

Severidades: `crítico` (resposta/gabarito/explicação errados, LaTeX que quebra), `maior` (teoria confusa ou genérica, enunciado ambíguo, distrator correto, dificuldade fora do nível), `menor` (typo, formatação, estilo).
