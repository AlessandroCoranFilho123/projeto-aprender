---
skill: mat21-tabelas-verdade
title: "Tabelas-verdade"
---

Uma tabela-verdade lista **todas** as combinações possíveis de valores lógicos das proposições envolvidas e mostra o valor de uma composta em cada linha. Com $n$ proposições, há $2^n$ linhas: dobra a cada proposição acrescida.

Neste tópico (nível básico): determinar valores lógicos de proposições compostas.

### Como montar uma tabela-verdade

1. Liste as $2^n$ combinações de V e F para as proposições.
2. Avalie a composta linha por linha, aplicando a regra de cada conectivo.

### Exemplo passo a passo: disjunção $p \lor q$

Com 2 proposições, são $2^2 = 4$ combinações: VV, VF, FV, FF. A disjunção é falsa somente quando ambas são falsas.

| $p$ | $q$ | $p \lor q$ |
|---|---|---|
| V | V | V |
| V | F | V |
| F | V | V |
| F | F | F |

Passo a passo:
- Linha VV: $p = \mathrm{V}$, então $p \lor q = \mathrm{V}$.
- Linha VF: $q = \mathrm{F}$, mas $p = \mathrm{V}$, então $p \lor q = \mathrm{V}$.
- Linha FV: $p = \mathrm{F}$, $q = \mathrm{V}$, então $p \lor q = \mathrm{V}$.
- Linha FF: ambas falsas, então $p \lor q = \mathrm{F}$.

### Classificação das compostas

- **Tautologia:** verdadeira em todas as linhas (ex.: $p \lor \neg p$).
- **Contradição:** falsa em todas as linhas (ex.: $p \land \neg p$).
- **Contingência:** verdadeira em algumas linhas e falsa em outras (ex.: $p \land q$).

### Exemplo: quantas linhas?

Para 3 proposições: $2^3 = 8$ linhas. Para 4 proposições: $2^4 = 16$ linhas. Para 5 proposições: $2^5 = 32$ linhas.

### Erros comuns

- Esquecer linhas: o número é $2^n$, não $n \times 2$ nem $n^2$.
- Confundir tautologia com "verdadeira em um exemplo"; tautologia precisa ser V em **todas** as linhas.
- Marcar $p \to q$ como F quando $p$ é falsa (a implicação vazia vale V).

### Conexão

A tabela-verdade é o instrumento que justifica as equivalências lógicas (lição seguinte) e as leis de De Morgan.
