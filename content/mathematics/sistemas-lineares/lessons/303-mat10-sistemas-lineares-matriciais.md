---
skill: mat10-sistemas-lineares-matriciais
title: "Sistemas lineares matriciais"
---

A **notação matricial** enxuta representa qualquer sistema linear como uma única equação matricial:

$$
Ax = b
$$

onde $A$ é a matriz dos coeficientes, $x$ é o vetor-coluna das incógnitas e $b$ é o vetor-coluna dos lados direitos. Essa notação é especialmente poderosa para sistemas com muitas equações e incógnitas.

### Notação

Para

$$
\begin{cases}
a_{11}x_1 + a_{12}x_2 = b_1\\
a_{21}x_1 + a_{22}x_2 = b_2
\end{cases}
$$

escreve-se

$$
\underbrace{\begin{bmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{bmatrix}}_{A}
\underbrace{\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}}_{x}
=
\underbrace{\begin{bmatrix} b_1 \\ b_2 \end{bmatrix}}_{b}
$$

Se $A$ é inversível ($\det A \neq 0$), multiplicando ambos os lados por $A^{-1}$ obtém-se a solução única $x = A^{-1}b$.

### Exemplo passo a passo

Resolva

$$
\begin{cases}
2x_1 = 4\\
x_2 = 3
\end{cases}
$$

Em forma matricial:

$$
\begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}
\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}
=
\begin{bmatrix} 4 \\ 3 \end{bmatrix}
$$

Como a matriz é diagonal, cada equação é independente:

- $2x_1 = 4 \Rightarrow x_1 = 2$
- $1\cdot x_2 = 3 \Rightarrow x_2 = 3$

Solução: $x = (2, 3)$.

Se $A$ fosse singular ($\det A = 0$), não haveria inversa e o sistema poderia ser impossível ou indeterminado (infinitas soluções).

### Erros comuns

- Acreditar que toda matriz tem inversa; apenas matrizes quadradas com determinante não nulo são inversíveis.
- Escrever $x = b/A$; divisão matricial não existe — usa-se $A^{-1}b$ quando a inversa existe.
- Esquecer que o sistema homogêneo $Ax = 0$ sempre tem ao menos a solução trivial $x = 0$.

A seguir tratam-se sistemas **sobredeterminados e subdeterminados**, onde o número de equações difere do número de incógnitas.
