---
skill: mat23-autovalores-e-autovetores
title: "Autovalores e autovetores"
---

Uma transformação linear pode "esticar" alguns vetores sem mudar sua direção. Esses vetores especiais são os **autovetores**, e o fator pelo qual são esticados são os **autovalores**. Eles revelam a estrutura essencial de uma matriz.

### Definição

Um vetor não nulo $v$ é um **autovetor** de $A$ com **autovalor** $\lambda$ se:

$$
A v = \lambda v,
$$

com $v\ne 0$. Ou seja, aplicar $A$ a $v$ resulta em $v$ multiplicado por um escalar $\lambda$: a direção de $v$ é preservada.

### Por que o vetor nulo é excluído

Se $v=0$, então $A0 = \lambda 0$ vale para **qualquer** $\lambda$, já que $A0=0$ e $\lambda0=0$. Como qualquer número serviria, o conceito perderia sentido. Por isso, o vetor nulo jamais é considerado autovetor.

### Como encontrar autovalores

A equação $Av=\lambda v$ se reescreve como $(A-\lambda I)v=0$. Para ter uma solução não nula $v$, a matriz $(A-\lambda I)$ deve ser singular, ou seja:

$$
\det(A - \lambda I) = 0.
$$

Isso é o **polinômio característico** de $A$. Suas raízes são os autovalores.

### Exemplo: matriz diagonal

Para $A=\begin{pmatrix}2 & 0\\0 & 3\end{pmatrix}$, as colunas são os vetores canônicos:

- $A\begin{pmatrix}1\\0\end{pmatrix} = \begin{pmatrix}2\\0\end{pmatrix} = 2\begin{pmatrix}1\\0\end{pmatrix}$: autovalor 2.
- $A\begin{pmatrix}0\\1\end{pmatrix} = \begin{pmatrix}0\\3\end{pmatrix} = 3\begin{pmatrix}0\\1\end{pmatrix}$: autovalor 3.

Em geral, os autovalores de uma matriz diagonal são exatamente os elementos de sua diagonal principal.

### Propriedades importantes

- **Soma dos autovalores = traço** (soma da diagonal).
- **Produto dos autovalores = determinante**.
- Para uma matriz 2×2, o polinômio característico tem a forma $\lambda^2 - (\text{traço})\lambda + (\text{determinante})$.
- Se $\lambda$ é autovalor de $A$, então $\lambda^2$ é autovalor de $A^2$ (com o mesmo autovetor).

### Erros comuns

- Considerar o vetor nulo como autovetor: ele não é, por razões explicadas acima.
- Esquecer que $v$ deve ser não nulo na definição $Av=\lambda v$.
- Achar que toda matriz tem autovalores reais: matrizes reais podem ter autovalores complexos.
