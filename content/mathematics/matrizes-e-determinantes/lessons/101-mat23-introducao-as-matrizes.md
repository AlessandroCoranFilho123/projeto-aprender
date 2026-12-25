---
skill: mat23-introducao-as-matrizes
title: "Introdução às matrizes"
---

Uma **matriz** é um arranjo retangular de números organizado em linhas e colunas. Cada posição guarda um elemento, e essa disposição permite tratar um conjunto inteiro de valores como um único objeto matemático — útil para representar dados, transformações e sistemas de equações.

### O que é uma matriz

Uma matriz é escrita entre parênteses ou colchetes:

$$
\begin{pmatrix}
1 & 2 & 3\\
4 & 5 & 6
\end{pmatrix}
$$

Esta matriz tem **2 linhas** e **3 colunas**. Chamamos isso de **ordem** ou **dimensão** da matriz: 2×3 — primeiro o número de linhas, depois o número de colunas.

### Linhas, colunas e elementos

Cada número da matriz é um **elemento** (ou entrada). O elemento da linha $i$ e coluna $j$ se denota por $a_{ij}$: o primeiro índice indica a linha, o segundo indica a coluna.

Na matriz

$$
A=\begin{pmatrix}
1 & 2 & 3\\
4 & 5 & 6
\end{pmatrix}
$$

temos: $a_{11}=1$, $a_{12}=2$, $a_{13}=3$, $a_{21}=4$, $a_{22}=5$ e $a_{23}=6$.

### Quantos elementos tem uma matriz?

O número total de elementos é linhas × colunas. Uma matriz 2×3 tem $2\times3=6$ elementos; uma 4×2 tem $4\times2=8$; uma 5×1 tem $5\times1=5$.

### Tipos de matrizes

- **Matriz linha**: apenas 1 linha (dimensão 1×n).
- **Matriz coluna**: apenas 1 coluna (dimensão m×1).
- **Matriz quadrada**: mesmo número de linhas e colunas (dimensão n×n). Só matrizes quadradas admitem determinante.

### Erros comuns

- Confundir a ordem com "colunas × linhas": a ordem é sempre **linhas × colunas**.
- Achar que todo arranjo retangular é quadrado: quadrado exige linhas iguais a colunas.
- Trocar os índices do elemento: $a_{21}$ é o elemento da linha 2, coluna 1 — não o contrário.
