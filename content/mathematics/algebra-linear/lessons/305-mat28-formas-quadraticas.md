---
skill: mat28-formas-quadraticas
title: "Formas quadráticas"
---

Uma forma quadrática é uma função de várias variáveis que, em cada ponto, resulta de um produto da forma $x^T A x$, onde $x$ é um vetor coluna e $A$ é uma matriz quadrada. Geometricamente, formas quadráticas descrevem cônicos (elipses, hipérboles, parábolas) em dimensão 2 e quadricas em dimensões maiores, e aparecem na otimização (teste da segunda derivada), em mecânica (energia cinética e potencial) e em estatística (distribuições multivariadas).

Para que a representação $x^T A x$ seja unívoca, toma-se $A$ simétrica: qualquer termo cruzado $2 a_{ij} x_i x_j$ é dividido igualmente entre as entradas $a_{ij}$ e $a_{ji}$. Como o polinômio resultante é homogêneo de grau 2 (todos os monômios têm grau exatamente 2), termos como constantes ou lineares não pertencem a uma forma quadrática.

No nível avançado, a classificação da forma (definida positiva, negativa, semidefinida, indefinida) é lida diretamente dos autovalores de $A$: uma forma é definida positiva se e somente se todos os autovalores de $A$ forem estritamente positivos. Isso conecta formas quadráticas à diagonalização e ao teorema espectral.

### Notação

Seja $x = (x_1, \dots, x_n)^T$ um vetor coluna e $A$ uma matriz simétrica $n \times n$. A forma quadrática associada a $A$ é

$$
Q(x) = x^T A x = \sum_{i=1}^{n} \sum_{j=1}^{n} a_{ij} x_i x_j.
$$

Como $A$ é simétrica ($a_{ij} = a_{ji}$), os termos cruzados aparecem duplicados: $a_{ij} x_i x_j + a_{ji} x_j x_i = 2 a_{ij} x_i x_j$ para $i \ne j$. Portanto, se $Q(x) = \sum_i b_i x_i^2 + \sum_{i<j} c_{ij} x_i x_j$, então $a_{ii} = b_i$ e $2 a_{ij} = c_{ij}$, ou seja, $a_{ij} = c_{ij}/2$.

A forma $Q$ é chamada:

- definida positiva se $Q(x) > 0$ para todo $x \ne 0$ (equivalente a todos os autovalores de $A$ serem $> 0$);
- definida negativa se $Q(x) < 0$ para todo $x \ne 0$ (todos os autovalores $< 0$);
- semidefinida positiva se $Q(x) \ge 0$ para todo $x$ (autovalores $\ge 0$);
- semidefinida negativa se $Q(x) \le 0$ para todo $x$ (autovalores $\le 0$);
- indefinida se $Q$ assume valores positivos e negativos (autovalores de sinais mistos); em otimização, um ponto crítico com forma indefinida é um ponto de sela.

O critério de Sylvester fornece um teste equivalente para definida positiva: todos os menores principais sucessivos de $A$ (determinantes das submatrizes formadas pelas primeiras $k$ linhas e colunas, para $k = 1, \dots, n$) devem ser estritamente positivos.

### Exemplo passo a passo

Considere a forma quadrática em duas variáveis:

$$
Q(x, y) = x^2 + 4xy + y^2.
$$

1. Escrever como $x^T A x$ com $A$ simétrica. O termo $x^2$ vem de $a_{11} = 1$ e o termo $y^2$ de $a_{22} = 1$. O termo cruzado $4xy$ satisfaz $2 a_{12} xy = 4xy$, logo

$$
a_{12} = a_{21} = \frac{4}{2} = 2.
$$

Assim

$$
A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix},
$$

e de fato

$$
x^T A x = (x \;\; y) \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = x^2 + 4xy + y^2.
$$

2. Autovalores de $A$. Resolva $\det(A - \lambda I) = 0$:

$$
A - \lambda I = \begin{pmatrix} 1 - \lambda & 2 \\ 2 & 1 - \lambda \end{pmatrix},
$$

$$
\det(A - \lambda I) = (1 - \lambda)^2 - 2 \cdot 2 = (1 - 2\lambda + \lambda^2) - 4 = \lambda^2 - 2\lambda - 3.
$$

Igualando a zero:

$$
\lambda^2 - 2\lambda - 3 = 0 \quad\Longrightarrow\quad (\lambda - 3)(\lambda + 1) = 0,
$$

logo os autovalores são

$$
\lambda_1 = 3, \qquad \lambda_2 = -1.
$$

3. Classificar a forma. Os autovalores têm sinais mistos ($3 > 0$ e $-1 < 0$), então $Q$ é indefinida. Geometricamente, o gráfico de $z = Q(x, y)$ é um hiperboloide, e a origem é um ponto de sela.

4. Confirmar com vetores de teste. Para $x = (1, 0)$:

$$
Q(1, 0) = 1^2 + 4(1)(0) + 0^2 = 1 > 0.
$$

Para $x = (1, -1)$:

$$
Q(1, -1) = 1^2 + 4(1)(-1) + (-1)^2 = 1 - 4 + 1 = -2 < 0.
$$

Como $Q$ assume valores positivos e negativos, a classificação como indefinida é confirmada.

### Por que $x^2 + y^2 + 1$ não é uma forma quadrática

A expressão $x^2 + y^2 + 1$ contém um termo constante ($1$), então não é homogênea de grau 2: $Q(\alpha x) = \alpha^2 x^2 + \alpha^2 y^2 + 1 \ne \alpha^2 Q(x)$. Uma forma quadrática pura é um polinômio homogêneo de grau 2, sem termos constantes nem lineares. Portanto, $x^2 + y^2 + 1$ não é uma forma quadrática (é uma função quadrática affine, não uma forma quadrática).

### Erros comuns

- Colocar o coeficiente inteiro do termo cruzado na matriz: se o termo é $4xy$, então $a_{12} = 2$, não $4$, porque $x^T A x$ gera $2 a_{12} xy$.
- Esquecer que $A$ deve ser simétrica: a representação $x^T A x$ só enxerga a parte simétrica de $A$.
- Classificar a forma apenas pelo sinal de um coeficiente: a classificação depende de todos os autovalores (ou de todos os menores principais no critério de Sylvester), não de um único termo.
- Acreditar que todo polinômio de grau 2 é uma forma quadrática: termos constantes ou lineares desconfiguram a homogeneidade exigida.

### Para aprofundar

A classificação de formas quadráticas por autovalores é uma aplicação direta da diagonalização ortogonal (skill `mat28-diagonalizacao`) e do teorema espectral. Na otimização, o teste da segunda derivada usa a forma quadrática da matriz hessiana para classificar pontos críticos.
