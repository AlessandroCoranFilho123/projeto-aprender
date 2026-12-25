---
skill: mat28-autovalores-e-autovetores
title: "Autovalores e autovetores"
---

Uma transformação linear pode ser pensada como uma função que "estica", "encolhe" ou "roda" vetores no espaço. A maioria dos vetores muda de direção quando multiplicada por uma matriz, mas existem direções especiais — os autovetores — que são apenas rescaladas pela transformação. O fator de rescaling é o autovalor. Identificar esses pares $(\lambda, v)$ revela a estrutura intrínseca da matriz: o que ela de fato faz, independentemente da base escolhida.

No nível avançado, trata-se de ir além da computação: o polinômio característico conecta autovalores ao determinante, o traço e o determinante são invariantes sob mudança de base, e autovalores distintos garantem autovetores linearmente independentes. Esses fatos são a base da diagonalização, das formas quadráticas e da decomposição em valores singulares.

### Notação

Seja $A$ uma matriz quadrada $n \times n$ com entradas reais (ou complexas). Um autovalor de $A$ é um escalar $\lambda$ tal que existe um vetor coluna $v \ne 0$ (o autovetor associado a $\lambda$) satisfazendo

$$
A v = \lambda v.
$$

O vetor $v$ não pode ser nulo, pois $A0 = \lambda 0$ vale para qualquer $\lambda$ e não diz nada sobre $A$. Reescrevendo:

$$
(A - \lambda I)v = 0,
$$

onde $I$ é a matriz identidade $n \times n$. Para que exista uma solução não trivial $v \ne 0$, a matriz $(A - \lambda I)$ deve ser singular, ou seja, seu determinante se anula. Isso define o polinômio característico de $A$:

$$
p_A(\lambda) = \det(A - \lambda I) = 0.
$$

As raízes desse polinômio são precisamente os autovalores de $A$.

Duas identidades fundamentais, válidas para qualquer matriz quadrada:

- Traço: $\operatorname{tr}(A) = \lambda_1 + \cdots + \lambda_n$ (soma dos autovalores, contados com multiplicidade algébrica).
- Determinante: $\det(A) = \lambda_1 \cdots \lambda_n$ (produto dos autovalores, contados com multiplicidade algébrica).

Se $A$ é diagonal ou triangular, seus autovalores são exatamente os elementos da diagonal principal.

Se $\lambda_1 \ne \lambda_2$ são autovalores distintos, então seus autovetores respectivos $v_1, v_2$ são linearmente independentes. Isso é chave para a diagonalização: autovalores distintos garantem uma base de autovetores.

### Exemplo passo a passo

Considere

$$
A = \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix}.
$$

Esta matriz é triangular superior, então seus autovalores são os elementos da diagonal: $3$ e $2$. Vamos confirmar pelo polinômio característico e encontrar os autovetores.

1. Polinômio característico. Calcule $A - \lambda I$:

$$
A - \lambda I = \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix} - \begin{pmatrix} \lambda & 0 \\ 0 & \lambda \end{pmatrix} = \begin{pmatrix} 3 - \lambda & 1 \\ 0 & 2 - \lambda \end{pmatrix}.
$$

O determinante de uma matriz $2 \times 2$ triangular é o produto da diagonal:

$$
\det(A - \lambda I) = (3 - \lambda)(2 - \lambda).
$$

Igualando a zero:

$$
(3 - \lambda)(2 - \lambda) = 0 \quad\Longrightarrow\quad \lambda = 3 \ \text{ou}\ \lambda = 2.
$$

2. Autovetor para $\lambda = 3$. Resolva $(A - 3I)v = 0$:

$$
A - 3I = \begin{pmatrix} 0 & 1 \\ 0 & -1 \end{pmatrix}, \qquad v = \begin{pmatrix} x \\ y \end{pmatrix}.
$$

Então

$$
\begin{pmatrix} 0 & 1 \\ 0 & -1 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} y \\ -y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix},
$$

logo $y = 0$ e $x$ é livre. Escolhendo $x = 1$, um autovetor é

$$
v_3 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}.
$$

3. Autovetor para $\lambda = 2$. Resolva $(A - 2I)v = 0$:

$$
A - 2I = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}, \qquad v = \begin{pmatrix} x \\ y \end{pmatrix}.
$$

Então

$$
\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} x + y \\ 0 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix},
$$

logo $x + y = 0$, ou seja, $y = -x$. Escolhendo $x = 1$, um autovetor é

$$
v_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}.
$$

(Qualquer múltiplo escalar, como $(-1, 1)$, é também autovetor para o mesmo autovalor.)

4. Confirmação por traço e determinante.

$$
\operatorname{tr}(A) = 3 + 2 = 5, \qquad \lambda_1 + \lambda_2 = 3 + 2 = 5
$$

$$
\det(A) = 3 \cdot 2 - 1 \cdot 0 = 6, \qquad \lambda_1 \lambda_2 = 3 \cdot 2 = 6
$$

Os autovalores e autovetores estão corretos.

### Erros comuns

- Esquecer que o autovetor deve ser diferente de zero: $v = 0$ não é autovetor.
- Esquecer a identidade $I$ ao formar $A - \lambda I$; não basta subtrair $\lambda$ das entradas da diagonal sem a matriz identidade.
- Achar que todo autovalor repetido dá autovetores suficientes: um autovalor com multiplicidade algébrica maior que a geométrica produz uma matriz defeituosa, não diagonalizável.
- Confundir autovalor com autovetor: o autovalor é um escalar ($\lambda$), o autovetor é um vetor ($v$).

### Para aprofundar

O próximo passo natural é a diagonalização (skill `mat28-diagonalizacao`): quando existem $n$ autovetores linearmente independentes, monta-se a matriz $P$ de autovetores e se escreve $A = P D P^{-1}$, o que torna trivial calcular potências $A^n$.
