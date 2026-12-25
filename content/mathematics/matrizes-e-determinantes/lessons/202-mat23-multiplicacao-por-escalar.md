---
skill: mat23-multiplicacao-por-escalar
title: "Multiplicação por escalar"
---

Multiplicar uma matriz por um **escalar** (um único número) significa multiplicar **todos** os elementos da matriz por esse número. É a operação matricial mais direta: o escalal "estica" ou "encolhe" a matriz inteira, elemento por elemento.

### Definição

Se $k$ é um escalar e $A$ é uma matriz, então $kA$ é a matriz obtida multiplicando cada elemento de $A$ por $k$:

$$
k\cdot\begin{pmatrix}
a_{11} & a_{12}\\
a_{21} & a_{22}
\end{pmatrix}
=
\begin{pmatrix}
k\cdot a_{11} & k\cdot a_{12}\\
k\cdot a_{21} & k\cdot a_{22}
\end{pmatrix}.
$$

### Exemplo passo a passo

Calcule $3\cdot\begin{pmatrix}1 & 2\\0 & 1\end{pmatrix}$:

- Linha 1, coluna 1: $3\times1=3$
- Linha 1, coluna 2: $3\times2=6$
- Linha 2, coluna 1: $3\times0=0$
- Linha 2, coluna 2: $3\times1=3$

$$
3\cdot\begin{pmatrix}
1 & 2\\
0 & 1
\end{pmatrix}
=
\begin{pmatrix}
3 & 6\\
0 & 3
\end{pmatrix}.
$$

### Propriedades importantes

- **Multiplicar por 0 resulta na matriz nula:** $0\cdot A = 0$.
- **Distributiva sobre a soma de matrizes:** $k(A+B) = kA + kB$.
- **Associativa com escalares:** $k(mA) = (km)A$.
- **Dobrar é somar consigo mesma:** $2A = A + A$.

### Erros comuns

- Multiplicar apenas a primeira linha ou apenas a diagonal: o escalar atinge **todos** os elementos, sem exceção.
- Confundir multiplicar por escalar com multiplicar matriz por matriz: são operações diferentes, com regras diferentes.
- Esquecer o sinal: $(-1)\cdot\begin{pmatrix}4 & -2\\1 & 0\end{pmatrix} = \begin{pmatrix}-4 & 2\\-1 & 0\end{pmatrix}$, pois $-\times- = +$.
