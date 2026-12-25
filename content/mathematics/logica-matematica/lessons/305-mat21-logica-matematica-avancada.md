---
skill: mat21-logica-matematica-avancada
title: "Lógica matemática avançada"
---

A lógica matemática avançada estuda os limites dos sistemas formais axiomáticos: o que pode e o que não pode ser provado, e se existe um algoritmo geral para decidir a verdade de uma fórmula.

Neste tópico (nível avançado): estudar completude, consistência, decidibilidade e sistemas axiomáticos.

### Resultados centrais

- **Teorema da completude de Gödel (1930):** em lógica de primeira ordem, toda consequência lógica válida é demonstrável (válido $\Leftrightarrow$ demonstrável).
- **Teoremas da incompletude de Gödel:** todo sistema formal consistente capaz de aritmética (ex.: aritmética de Peano) possui afirmações verdadeiras não demonstráveis dentro dele.
- **Segundo teorema da incompletude:** tal sistema não prova a sua própria consistência.
- **Lógica proposicional é decidível; lógica de primeira ordem é indecidível** (Church-Turing): não existe algoritmo geral que decida toda fórmula.
- **Teorema da compacidade:** um conjunto de fórmulas de primeira ordem é satisfazível se toda a sua subcoleção finita é satisfazível.
- **Teorema de Löwenheim-Skolem:** toda teoria de primeira ordem com um modelo infinito tem modelos de todas as cardinalidades infinitas.
- **ZFC** (Zermelo-Fraenkel com o axioma da escolha) é o sistema axiomático padrão da matemática.

### Exemplo passo a passo: incompletude de Gödel

Seja $S$ um sistema formal consistente capaz de aritmética. Gödel constrói uma afirmação $G$ que diz, essencialmente, "$G$ não é demonstrável em $S$".

1. Se $G$ fosse demonstrável em $S$, então $S$ provaria algo falso (pois $G$ afirma que não é demonstrável) → $S$ seria inconsistente.
2. Como $S$ é consistente, $G$ não é demonstrável.
3. Mas $G$ é verdadeira (ela afirma corretamente que não é demonstrável).
4. Logo há uma verdade não demonstrável em $S$: o sistema é incompleto.

### Erros comuns

- Achar que incompletude significa "a matemática está quebrada". Significa que nenhum sistema axiomático finito com aritmética captura toda a verdade.
- Confundir a completude da lógica de primeira ordem (Gödel, 1930) com a incompletude da aritmética (Gödel, 1931): são teoremas diferentes, sobre contextos diferentes.
- Achar que indecidibilidade de primeira ordem significa que não dá para provar nada específico. Significa que não existe um algoritmo geral para todas as fórmulas, não que provas individuais são impossíveis.

### Conexão

Estes resultados fecham a trilha do tema: da proposição básica aos limites fundamentais do raciocínio matemático formal.
