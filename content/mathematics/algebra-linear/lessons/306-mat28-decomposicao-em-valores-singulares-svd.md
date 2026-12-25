---
skill: mat28-decomposicao-em-valores-singulares-svd
title: "Decomposição em valores singulares (SVD)"
---

Toda matriz real, quadrada ou não, admite uma fatoração que revela sua estrutura geométrica fundamental: a decomposição em valores singulares (SVD, do inglês Singular Value Decomposition). Diferente da diagonalização, que exige uma matriz quadrada e uma base de autovetores, a SVD existe para qualquer matriz $m \times n$ e usa duas bases ortonormais diferentes — uma para o espaço de partida e outra para o espaço de chegada.

Geometricamente, a SVD diz que qualquer transformação linear equivale a: rotacionar/refletir o espaço de entrada ($V^T$), escalar os eixos por fatores não negativos ($\Sigma$), e rotacionar/refletir no espaço de saída ($U$). Os fatores de escala, chamados valores singulares, medem quanto a matriz "estica" cada direção principal.

### Notação

Seja $A$ uma matriz real $m \times n$. Sua decomposição em valores singulares é

$$
A = U \Sigma V^T,
$$

onde:

- $U$ é uma matriz ortogonal $m \times m$ ($U^T U = I_m$); suas colunas são os vetores singulares da esquerda;
- $\Sigma$ é uma matriz $m \times n$ diagonal (entradas fora da diagonal são zero) com entradas não negativas $\sigma_1 \ge \sigma_2 \ge \cdots \ge \sigma_p \ge 0$, onde $p = \min(m, n)$; essas entradas são os valores singulares;
- $V$ é uma matriz ortogonal $n \times n$ ($V^T V = I_n$); suas colunas são os vetores singulares da direita.

Os valores singulares estão ligados aos autovalores de $A^T A$ (que é simétrica e semidefinida positiva) por

$$
\sigma_i = \sqrt{\lambda_i(A^T A)},
$$

ou seja, cada valor singular é a raiz quadrada de um autovalor de $A^T A$. Os autovetores de $A^T A$ dão as colunas de $V$.

O posto de $A$ é igual ao número de valores singulares diferentes de zero:

$$
\operatorname{posto}(A) = \text{número de } i \text{ tais que } \sigma_i \ne 0.
$$

Uma consequência poderosa é o teorema de Eckart-Young: a melhor aproximação de $A$ por uma matriz de posto no máximo $k$ (em norma de Frobenius ou espectral) é obtida truncando a SVD, mantendo apenas os $k$ maiores valores singulares. Isso fundamenta compressão de dados e análise de componentes principais (PCA).

### Exemplo passo a passo

Considere a matriz diagonal $2 \times 2$:

$$
A = \begin{pmatrix} 3 & 0 \\ 0 & 4 \end{pmatrix}.
$$

Como $A$ já é diagonal e não negativa, sua SVD é imediata, mas vamos derivá-la pelos valores singulares.

1. Calcular $A^T A$. Como $A$ é diagonal (e simétrica), $A^T = A$:

$$
A^T A = \begin{pmatrix} 3 & 0 \\ 0 & 4 \end{pmatrix} \begin{pmatrix} 3 & 0 \\ 0 & 4 \end{pmatrix} = \begin{pmatrix} 9 & 0 \\ 0 & 16 \end{pmatrix}.
$$

2. Autovalores de $A^T A$. Matriz diagonal, então os autovalores são os elementos da diagonal:

$$
\lambda_1 = 9, \qquad \lambda_2 = 16.
$$

3. Valores singulares. Tire a raiz quadrada de cada autovalor:

$$
\sigma_1 = \sqrt{9} = 3, \qquad \sigma_2 = \sqrt{16} = 4.
$$

Ordenados decrescentemente: $\sigma_1 = 4$, $\sigma_2 = 3$ (a ordem convencional coloca o maior primeiro; aqui reindexamos para manter a convenção $\sigma_1 \ge \sigma_2$).

4. Montar $U, \Sigma, V$. Como $A$ já é diagonal com entradas positivas, os vetores singulares são os vetores da base canônica, então

$$
U = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad
V = I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix},
$$

$$
\Sigma = \begin{pmatrix} 4 & 0 \\ 0 & 3 \end{pmatrix}
$$

(segundo a convenção decrescente) ou, mantendo a ordem original das colunas,

$$
\Sigma = \begin{pmatrix} 3 & 0 \\ 0 & 4 \end{pmatrix}, \qquad U = V = I_2.
$$

5. Verificar $A = U \Sigma V^T$. Com $U = V = I$:

$$
U \Sigma V^T = I \begin{pmatrix} 3 & 0 \\ 0 & 4 \end{pmatrix} I = \begin{pmatrix} 3 & 0 \\ 0 & 4 \end{pmatrix} = A.
$$

6. Posto e maior valor singular. Há dois valores singulares diferentes de zero ($3$ e $4$), então

$$
\operatorname{posto}(A) = 2,
$$

o que é esperado para uma matriz diagonal $2 \times 2$ sem zeros na diagonal. O maior valor singular é $\sigma_{\max} = 4$, igual à norma espectral de $A$.

### Erros comuns

- Acreditar que SVD exige uma matriz quadrada: ela existe para qualquer $m \times n$, inclusive não quadrada.
- Confundir valores singulares com autovalores: eles só coincidem (em módulo) para matrizes simétricas; em geral, $\sigma_i = \sqrt{\lambda_i(A^T A)}$.
- Esquecer que $U$ e $V$ são ortogonais (colunas ortonormais), não qualquer matriz invertível.
- Achar que o posto é o número de colunas de $A$: o posto é o número de valores singulares não nulos, e não as dimensões da matriz.

### Para aprofundar

A SVD é o fundamento da análise de componentes principais (PCA) e de algoritmos de mínimos quadrados para sistemas superdeterminados. Ela também generaliza a diagonalização: para matrizes simétricas, os valores singulares são os módulos dos autovalores e a SVD se confunde (salvo por sinais) com a diagonalização ortogonal (skill `mat28-diagonalizacao`).
