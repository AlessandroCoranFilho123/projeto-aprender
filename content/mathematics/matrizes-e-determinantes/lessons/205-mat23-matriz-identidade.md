---
skill: mat23-matriz-identidade
title: "Matriz identidade"
---

A **matriz identidade** é o equivalente matricial do número 1: multiplicar qualquer matriz por ela não altera nada. Ela é fundamental para definir a matriz inversa e para entender sistemas lineares.

### O que é a matriz identidade

A identidade de tamanho $n$, denotada por $I_n$ (ou simplesmente $I$), é a matriz quadrada $n\times n$ que tem **1 na diagonal principal** e **0 em todas as outras posições**.

A identidade 2×2:

$$
I_2=\begin{pmatrix}
1 & 0\\
0 & 1
\end{pmatrix}.
$$

A identidade 3×3:

$$
I_3=\begin{pmatrix}
1 & 0 & 0\\
0 & 1 & 0\\
0 & 0 & 1
\end{pmatrix}.
$$

### Propriedade definidora

Para toda matriz $A$ compatível (cujas dimensões permitam o produto), vale:

$$
A\cdot I = I\cdot A = A.
$$

Exemplo: se $A=\begin{pmatrix}5 & 2\\1 & 3\end{pmatrix}$, então

$$
I\cdot A = \begin{pmatrix}
1 & 0\\
0 & 1
\end{pmatrix}
\begin{pmatrix}
5 & 2\\
1 & 3
\end{pmatrix}
=
\begin{pmatrix}
1\times5+0\times1 & 1\times2+0\times3\\
0\times5+1\times1 & 0\times2+1\times3
\end{pmatrix}
=
\begin{pmatrix}
5 & 2\\
1 & 3
\end{pmatrix} = A.
$$

O elemento (1,1) do produto $I\cdot A$ permanece 5, como esperado.

### Propriedades importantes

- **Sempre quadrada:** só uma matriz $n\times n$ tem diagonal principal completa de 1's, então a identidade é sempre quadrada.
- **Elemento neutro:** $AI = IA = A$.
- **Potência da identidade:** $I\cdot I = I$, então $I^n = I$ para todo $n$.

### Erros comuns

- Achar que $A+I = A$: a identidade é neutra da **multiplicação**, não da soma.
- Confundir a identidade com uma matriz diagonal qualquer: $diag(1,2,3)$ não é a identidade 3×3; a identidade tem todos os 1's na diagonal.
- Achar que a identidade pode ser retangular: ela exige dimensão $n\times n$.
