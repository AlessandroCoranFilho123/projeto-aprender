---
skill: mat23-matriz-inversa
title: "Matriz inversa"
---

A **matriz inversa** desfaz o efeito de uma matriz: se $A$ transforma um espaço, $A^{-1}$ volta atrás. Não toda matriz tem inversa — a condição exata é que seu determinante seja diferente de zero.

### Quando a inversa existe

Uma matriz quadrada $A$ é inversível (não singular) se, e somente se, $\det A \ne 0$. Quando isso ocorre, a inversa $A^{-1}$ é a matriz única tal que:

$$
A\cdot A^{-1} = A^{-1}\cdot A = I,
$$

onde $I$ é a identidade do mesmo tamanho.

### Fórmula para matrizes 2×2

Para

$$
A=\begin{pmatrix}
a & b\\
c & d
\end{pmatrix},
\qquad \det A = ad-bc \ne 0,
$$

a inversa é:

$$
A^{-1} = \frac{1}{\det A}\begin{pmatrix}
d & -b\\
-c & a
\end{pmatrix}.
$$

### Exemplo passo a passo

Calcule a inversa de $A=\begin{pmatrix}1 & 1\\0 & 1\end{pmatrix}$.

- $\det A = 1\times1 - 1\times0 = 1 \ne 0$, então a inversa existe.
- Aplique a fórmula:

$$
A^{-1} = \frac{1}{1}\begin{pmatrix}
1 & -1\\
0 & 1
\end{pmatrix}
=
\begin{pmatrix}
1 & -1\\
0 & 1
\end{pmatrix}.
$$

Verificação: $A\cdot A^{-1} = \begin{pmatrix}1 & 1\\0 & 1\end{pmatrix}\begin{pmatrix}1 & -1\\0 & 1\end{pmatrix} = \begin{pmatrix}1 & 0\\0 & 1\end{pmatrix} = I$. O elemento (1,2) da inversa é $-1$ e o (2,1) é $0$.

### Propriedades importantes

- **Inversa de um produto inverte a ordem:** $(AB)^{-1} = B^{-1}A^{-1}$ ("calçar os sapatos": primeiro o último sapato).
- **Determinante da inversa:** $\det(A^{-1}) = 1/\det A$.
- **Matriz diagonal:** se $A = diag(a_1,\dots,a_n)$ com todos os $a_i\ne0$, então $A^{-1} = diag(1/a_1,\dots,1/a_n)$.

### Erros comuns

- Tentar inverter uma matriz com $\det A = 0$: a inversa não existe (matriz singular).
- Esquecer a hipótese $\det A\ne0$ ao usar a fórmula $A^{-1} = adj(A)/\det A$: dividir por zero é impossível.
- Achar que $A^{-1}$ significa "inverter cada elemento": a inversa não é obtida elemento a elemento (exceto no caso diagonal).
