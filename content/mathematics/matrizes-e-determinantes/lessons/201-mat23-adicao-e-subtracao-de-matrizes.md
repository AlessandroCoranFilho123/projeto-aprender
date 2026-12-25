---
skill: mat23-adicao-e-subtracao-de-matrizes
title: "Adição e subtração de matrizes"
---

Soma e subtração de matrizes são operações elemento a elemento: você soma (ou subtrai) os elementos que ocupam a mesma posição em cada matriz. Por isso, as matrizes envolvidas devem ter exatamente a mesma dimensão — caso contrário, não existem posições correspondentes para todos os elementos.

### Condição: mesma dimensão

Para somar ou subtrair $A$ e $B$, ambas devem ter o mesmo número de linhas e o mesmo número de colunas. Se $A$ é 2×2 e $B$ é 2×3, a soma não está definida.

### Soma elemento a elemento

Se

$$
A=\begin{pmatrix}
1 & 2\\
3 & 4
\end{pmatrix},
\qquad
B=\begin{pmatrix}
5 & 6\\
7 & 8
\end{pmatrix}
$$

então

$$
A+B=\begin{pmatrix}
1+5 & 2+6\\
3+7 & 4+8
\end{pmatrix}
=\begin{pmatrix}
6 & 8\\
10 & 12
\end{pmatrix}.
$$

O elemento da linha 1, coluna 1 do resultado é $1+5=6$; o da linha 2, coluna 2 é $4+8=12$.

### Subtração elemento a elemento

Da mesma forma,

$$
A-B=\begin{pmatrix}
1-5 & 2-6\\
3-7 & 4-8
\end{pmatrix}
=\begin{pmatrix}
-4 & -4\\
-4 & -4
\end{pmatrix}.
$$

### Matriz nula

A **matriz nula** (todos os elementos iguais a zero) é o elemento neutro da soma: $A+0=A$. Uma matriz somada ao seu oposto (todos os elementos com sinal trocado) resulta na matriz nula: $A+(-A)=0$.

### Propriedades

- **Comutativa:** $A+B=B+A$.
- **Associativa:** $(A+B)+C=A+(B+C)$.

### Erros comuns

- Tentar somar matrizes de dimensões diferentes (por exemplo, 2×2 com 2×3): a operação não está definida.
- Somar posição errada: cada elemento deve ser somado ao que ocupa a mesma linha e coluna na outra matriz.
- Confundir soma de matrizes com soma de todos os elementos: o resultado é outra matriz do mesmo tamanho, não um único número.
