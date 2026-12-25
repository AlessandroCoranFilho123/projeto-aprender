---
skill: mat22-relacoes-de-equivalencia
title: "Relações de equivalência"
---

Uma relação que é ao mesmo tempo reflexiva, simétrica e transitiva recebe um nome especial: **relação de equivalência**. Ela agrupa elementos que "se comportam da mesma forma" segundo um critério, formando classes que particionam o conjunto.

### Relação de equivalência

Uma relação $R$ sobre um conjunto $A$ é de **equivalência** quando satisfaz os três axiomas:

1. **Reflexiva:** $a \, R \, a$ para todo $a \in A$.
2. **Simétrica:** se $a \, R \, b$ então $b \, R \, a$.
3. **Transitiva:** se $a \, R \, b$ e $b \, R \, c$ então $a \, R \, c$.

### Classe de equivalência

A **classe de equivalência** de um elemento $x$ é o conjunto de todos os elementos relacionados a $x$:

$$[x] = \{y \in A \mid x \, R \, y\}$$

### Partição

As classes de equivalência de uma relação de equivalência formam uma **partição** do conjunto: são duas a duas disjuntas ou idênticas, e sua união é todo o conjunto $A$. Cada elemento pertence a exatamente uma classe.

### Exemplo: congruência módulo $n$

Diga que $a \equiv b \pmod n$ quando $n$ divide $a - b$ (mesmo resto na divisão por $n$). Essa relação sobre $\mathbb{Z}$ é uma equivalência:

- Reflexiva: $a \equiv a \pmod n$ (n divide $a - a = 0$).
- Simétrica: se $a \equiv b \pmod n$ então $b \equiv a \pmod n$.
- Transitiva: se $a \equiv b$ e $b \equiv c$ (mod $n$) então $a \equiv c \pmod n$.

### Exemplo passo a passo

Relação "ter o mesmo resto ao dividir por 3" sobre os inteiros.

Restos possíveis: $0, 1, 2$. Logo há **3 classes de equivalência**:

- $[0] = \{\dots, -3, 0, 3, 6, \dots\}$ (resto 0)
- $[1] = \{\dots, -2, 1, 4, 7, \dots\}$ (resto 1)
- $[2] = \{\dots, -1, 2, 5, 8, \dots\}$ (resto 2)

Elas são disjuntas e cobrem todos os inteiros: formam uma partição.

Outro exemplo: $7 \equiv 2 \pmod 5$, pois $7 = 1 \cdot 5 + 2$. A classe de 7 módulo 5 reúne todos os inteiros com resto 2: $\{\dots, -3, 2, 7, 12, \dots\}$.

### Erros comuns

- **Acreditar que classes podem se sobrepor parcialmente:** classes de equivalência são disjuntas ou idênticas; se compartilham um elemento, são a mesma classe.
- **Esquecer um dos três axiomas:** uma relação que é reflexiva e simétrica mas não transitiva não é equivalência.
- **Acreditar que "mesma forma" (semelhança geométrica) não é equivalência:** ela é reflexiva, simétrica e transitiva, logo é uma equivalência.

### Conexão com o próximo skill

Com classes de equivalência e partições, podemos medir "tamanho" de conjuntos — finitos e infinitos — por meio de bijeções. Esse é o conteúdo da lição **Cardinalidade**.
