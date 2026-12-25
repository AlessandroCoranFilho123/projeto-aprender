---
skill: mat23-matriz-adjunta
title: "Matriz adjunta"
---

A **matriz adjunta** (ou adjugada) é construída a partir dos cofatores de $A$ e é o ingrediente-chave da fórmula clássica da inversa: $A^{-1} = adj(A)/\det A$. Ela permite calcular a inversa de forma algébrica, sem recorrer a eliminação de Gauss.

### Cofatores

O **menor** $M_{ij}$ é o determinante da submatriz obtida removendo a linha $i$ e a coluna $j$ de $A$. O **cofator** $C_{ij}$ é esse menor com o sinal do "xadrez":

$$
C_{ij} = (-1)^{i+j} M_{ij}.
$$

### Matriz adjunta

A matriz dos cofatores tem $C_{ij}$ na posição $(i,j)$. A **adjunta** de $A$ é a transposta dessa matriz:

$$
adj(A) = (C_{ij})^T,
$$

ou seja, o elemento $(i,j)$ da adjunta é o cofator $C_{ji}$.

### Exemplo passo a passo (2×2)

Para $A=\begin{pmatrix}1 & 2\\3 & 4\end{pmatrix}$:

- Cofator $C_{11} = (+1)\cdot\det(4) = 4$.
- Cofator $C_{12} = (-1)\cdot\det(3) = -3$.
- Cofator $C_{21} = (-1)\cdot\det(2) = -2$.
- Cofator $C_{22} = (+1)\cdot\det(1) = 1$.

Matriz dos cofatores: $\begin{pmatrix}4 & -3\\-2 & 1\end{pmatrix}$. Transpondo:

$$
adj(A) = \begin{pmatrix}
4 & -2\\
-3 & 1
\end{pmatrix}.
$$

No 2×2, a regra decoreba é: troca a diagonal principal e inverte os sinais da antidiagonal: $adj\begin{pmatrix}a & b\\c & d\end{pmatrix} = \begin{pmatrix}d & -b\\-c & a\end{pmatrix}$.

### Propriedades fundamentais

- **Identidade central:** $A\cdot adj(A) = adj(A)\cdot A = \det(A)\cdot I$.
- **Fórmula da inversa:** se $A$ é inversível ($\det A \ne 0$), então $A^{-1} = \dfrac{adj(A)}{\det A}$.
- **Adjunta da identidade:** $adj(I) = I$.
- **Relação direta:** para $A$ inversível, $adj(A) = \det(A)\cdot A^{-1}$.

### Exemplo da identidade central

Para $A=\begin{pmatrix}1 & 2\\3 & 4\end{pmatrix}$, $\det A = -2$ e $adj(A)=\begin{pmatrix}4 & -2\\-3 & 1\end{pmatrix}$:

$$
A\cdot adj(A) = \begin{pmatrix}
1\times4+2\times(-3) & 1\times(-2)+2\times1\\
3\times4+4\times(-3) & 3\times(-2)+4\times1
\end{pmatrix}
=
\begin{pmatrix}
-2 & 0\\
0 & -2
\end{pmatrix}
= -2\cdot I = \det(A)\cdot I.
$$

### Erros comuns

- Confundir adjunta com transposta: a adjunta transpõe a **matriz dos cofatores**, não a própria $A$.
- Achar que adjunta existe só para 2×2: a definição por cofatores vale para qualquer ordem quadrada, embora o cálculo fique mais complexo à medida que $n$ cresce.
- Esquecer que a fórmula da inversa exige $\det A\ne0$: se o determinante for zero, a adjunta pode existir, mas a inversa não.
