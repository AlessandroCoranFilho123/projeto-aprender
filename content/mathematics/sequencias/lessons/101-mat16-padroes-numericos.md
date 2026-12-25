---
skill: mat16-padroes-numericos
title: "Padrões numéricos"
---

Uma **sequência numérica** é uma lista ordenada de números, como os preços de um produto ao longo dos dias ou os lugares de uma fileira numerada. Cada número da lista se chama **termo**, e a posição dele importa: o primeiro termo, o segundo termo, e assim por diante. Quando conseguimos dizer a regra que gera cada termo a partir do anterior (ou da posição), passamos de "adivinhar" para "prever".

Nesta lição, o objetivo é **identificar regularidades** em sequências e descobrir a **regra de formação** — seja somando, subtraindo, multiplicando ou dividindo sempre o mesmo valor.

### Notação

Escrevemos uma sequência como $(a_1, a_2, a_3, \ldots)$, onde:

- $a_1$ é o primeiro termo;
- $a_2$ é o segundo termo;
- $a_n$ é o termo na posição $n$.

Para encontrar a regra, olhe as **diferenças** entre termos consecutivos: $a_2 - a_1$, $a_3 - a_2$, etc. Se elas são sempre iguais, a regra é somar esse valor a cada passo. Se a razão $a_2/a_1 = a_3/a_2 = \ldots$ é constante, a regra é multiplicar por esse valor.

### Exemplo passo a passo

Sequência: $2, 4, 6, 8, \ldots$

1. Calcule as diferenças entre termos consecutivos:
   - $4 - 2 = 2$
   - $6 - 4 = 2$
   - $8 - 6 = 2$
2. A diferença é sempre $2$: a regra é **somar 2** a cada termo.
3. O próximo termo é $8 + 2 = 10$.

Assim, a sequência continua $2, 4, 6, 8, 10, 12, \ldots$

### Erros comuns

- **Achar que todo padrão é "somar o mesmo valor".** A sequência $1, 2, 4, 8, \ldots$ não soma um valor fixo; ela dobra (multiplica por 2) a cada passo.
- **Confundir sequência com PA/PG de imediato.** Nem toda sequência é uma progressão aritmética ou geométrica: $1, 4, 9, 16, \ldots$ (quadrados perfeitos) não tem diferença nem razão constante.
- **Pular a verificação.** Sempre confira a regra proposta em mais de um par de termos antes de usar.
