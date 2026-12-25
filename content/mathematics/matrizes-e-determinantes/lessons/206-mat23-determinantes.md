---
skill: mat23-determinantes
title: "Determinantes"
---

O **determinante** é um número associado a toda matriz quadrada que resume informações importantes sobre ela: se ela é inversível, como transforma áreas e volumes, e se suas linhas são linearmente independentes.

### Determinante de uma matriz 2×2

Para uma matriz

$$
A=\begin{pmatrix}
a & b\\
c & d
\end{pmatrix},
$$

o determinante se calcula por:

$$
\det A = ad - bc.
$$

### Exemplo passo a passo

Calcule $\det\begin{pmatrix}2 & 3\\1 & 4\end{pmatrix}$:

- $a=2$, $b=3$, $c=1$, $d=4$.
- $ad = 2\times4 = 8$.
- $bc = 3\times1 = 3$.
- $\det A = 8 - 3 = 5$.

$$
\det\begin{pmatrix}
2 & 3\\
1 & 4
\end{pmatrix}
= 2\cdot4 - 3\cdot1 = 8 - 3 = 5.
$$

### Outras regras úteis (2×2)

- Matriz diagonal: $\det\begin{pmatrix}a & 0\\0 & d\end{pmatrix} = a\times d$.
- Matriz com uma linha ou coluna de zeros: determinante 0.
- Trocar duas linhas inverte o sinal do determinante.

### O que o determinante diz

- **Matriz singular (não inversível):** $\det A = 0$. A matriz "achata" o espaço; não há inversa.
- **Interpretação geométrica:** para uma 2×2, $|\det A|$ é a área do paralelogramo gerado pelas colunas — mede quanto a matriz expande ou encolhe áreas.

### Erros comuns

- Esquecer a ordem da subtração: $\det = ad - bc$, não $bc - ad$.
- Achar que toda matriz tem determinante: só matrizes **quadradas** admitem determinante.
- Confundir determinante zero com matriz nula: uma matriz pode ser diferente da nula e ainda ter determinante 0 (por exemplo, $\begin{pmatrix}1 & 1\\1 & 1\end{pmatrix}$ tem $\det = 0$).
