---
skill: mat28-diagonalizacao
title: "Diagonalização"
---

Uma matriz quadrada nem sempre é fácil de trabalhar em sua forma original: calcular potências $A^n$, exponenciais ou resolver sistemas diferenciais pode ser trabalhoso. A diagonalização busca uma base de autovetores na qual a matriz se torne diagonal. Nessa base, a transformação age apenas rescalando cada eixo, e operações que são complexas na matriz original se tornam triviais na diagonal.

Nem toda matriz é diagonalizável. A condição necessária e suficiente é a existência de $n$ autovetores linearmente independentes — ou seja, uma base de autovetores do espaço. Matrizes com autovalores repetidos podem falhar essa condição (matrizes defeituosas), enquanto toda matriz simétrica real é diagonalizável ortogonalmente (teorema espectral).

### Notação

Uma matriz $A$ (de ordem $n \times n$) é diagonalizável se existe uma matriz invertível $P$ e uma matriz diagonal $D$ tais que

$$
D = P^{-1} A P,
$$

equivalentemente

$$
A = P D P^{-1}.
$$

As colunas de $P$ são autovetores de $A$, e as entradas da diagonal de $D$ são os autovalores correspondentes, na mesma ordem. Se a $j$-ésima coluna de $P$ é um autovetor com autovalor $\lambda_j$, então a entrada $j$-ésima da diagonal de $D$ é $\lambda_j$.

Uma consequência importante é o cálculo de potências. Como $P^{-1}P = I$,

$$
A^2 = (P D P^{-1})(P D P^{-1}) = P D^2 P^{-1},
$$

e, por indução,

$$
A^n = P D^n P^{-1} \qquad \text{para todo } n \ge 1.
$$

Como $D$ é diagonal, $D^n$ é obtida elevando cada entrada da diagonal à potência $n$, o que torna o cálculo de $A^n$ imediato.

### Caso em que a diagonalização falha

Se um autovalor tem multiplicidade algébrica maior que o número de autovetores linearmente independentes associados (multiplicidade geométrica menor), não existe base de autovetores e a matriz não é diagonalizável. Tal matriz é chamada defeituosa. Por outro lado, autovalores distintos sempre geram autovetores linearmente independentes, então toda matriz com $n$ autovalores distintos é diagonalizável.

Toda matriz simétrica real é diagonalizável ortogonalmente: existe uma matriz ortogonal $Q$ ($Q^{-1} = Q^T$) tal que $A = Q D Q^T$. Este é o teorema espectral.

### Exemplo passo a passo

Considere

$$
A = \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix},
$$

cujos autovalores são $\lambda_1 = 3$ e $\lambda_2 = 2$, com autovetores respectivos

$$
v_1 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \qquad v_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}.
$$

Como os autovalores são distintos, os autovetores são linearmente independentes, e $A$ é diagonalizável.

1. Montar $P$ e $D$. Coloque os autovetores como colunas de $P$, na ordem dos autovalores:

$$
P = \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix}, \qquad D = \begin{pmatrix} 3 & 0 \\ 0 & 2 \end{pmatrix}.
$$

2. Calcular $P^{-1}$. O determinante de $P$ é

$$
\det(P) = (1)(-1) - (1)(0) = -1.
$$

A adjunta (matriz dos cofatores transposta) de $P$ é

$$
\operatorname{adj}(P) = \begin{pmatrix} -1 & -1 \\ 0 & 1 \end{pmatrix}.
$$

Logo

$$
P^{-1} = \frac{1}{\det(P)} \operatorname{adj}(P) = \frac{1}{-1} \begin{pmatrix} -1 & -1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix}.
$$

3. Verificar $P^{-1} A P = D$. Primeiro calcule $AP$:

$$
AP = \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 3\cdot1 + 1\cdot0 & 3\cdot1 + 1\cdot(-1) \\ 0\cdot1 + 2\cdot0 & 0\cdot1 + 2\cdot(-1) \end{pmatrix} = \begin{pmatrix} 3 & 2 \\ 0 & -2 \end{pmatrix}.
$$

Agora multiplique por $P^{-1}$ à esquerda:

$$
P^{-1}(AP) = \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix} \begin{pmatrix} 3 & 2 \\ 0 & -2 \end{pmatrix} = \begin{pmatrix} 1\cdot3 + 1\cdot0 & 1\cdot2 + 1\cdot(-2) \\ 0\cdot3 + (-1)\cdot0 & 0\cdot2 + (-1)\cdot(-2) \end{pmatrix} = \begin{pmatrix} 3 & 0 \\ 0 & 2 \end{pmatrix} = D.
$$

Logo $P^{-1} A P = D$, e equivalentemente $A = P D P^{-1}$, como esperado.

4. Aplicação: calcular $A^2$. Como $D$ é diagonal,

$$
D^2 = \begin{pmatrix} 3^2 & 0 \\ 0 & 2^2 \end{pmatrix} = \begin{pmatrix} 9 & 0 \\ 0 & 4 \end{pmatrix}.
$$

Então

$$
A^2 = P D^2 P^{-1} = \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix} \begin{pmatrix} 9 & 0 \\ 0 & 4 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix}.
$$

Primeiro $P D^2$:

$$
P D^2 = \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix} \begin{pmatrix} 9 & 0 \\ 0 & 4 \end{pmatrix} = \begin{pmatrix} 9 & 4 \\ 0 & -4 \end{pmatrix}.
$$

Depois $(P D^2) P^{-1}$:

$$
A^2 = \begin{pmatrix} 9 & 4 \\ 0 & -4 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 9\cdot1 + 4\cdot0 & 9\cdot1 + 4\cdot(-1) \\ 0\cdot1 + (-4)\cdot0 & 0\cdot1 + (-4)\cdot(-1) \end{pmatrix} = \begin{pmatrix} 9 & 5 \\ 0 & 4 \end{pmatrix}.
$$

Confira diretamente:

$$
A^2 = \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix} \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 9 & 5 \\ 0 & 4 \end{pmatrix}
$$

### Erros comuns

- Achar que qualquer matriz é diagonalizável: é preciso $n$ autovetores linearmente independentes; autovalores repetidos podem não fornecer autovetores suficientes (matriz defeituosa).
- Colocar os autovalores de $D$ em ordem diferente das colunas de $P$: a $j$-ésima entrada diagonal de $D$ deve corresponder à $j$-ésima coluna de $P$.
- Esquecer que $P$ deve ser invertível: se as colunas (autovetores) são linearmente dependentes, $\det(P) = 0$ e $P^{-1}$ não existe.
- Escrever $A^n = P D^n P^{-1}$ mas calcular $D^n$ errado (é só elevar cada elemento da diagonal; não é elevar a matriz inteira).

### Para aprofundar

A diagonalização ortogonal de matrizes simétricas leva ao teorema espectral e é a base das formas quadráticas (skill `mat28-formas-quadraticas`). Para matrizes não simétricas ou não quadradas, a ferramenta análoga é a decomposição em valores singulares (SVD) (skill `mat28-decomposicao-em-valores-singulares-svd`).
