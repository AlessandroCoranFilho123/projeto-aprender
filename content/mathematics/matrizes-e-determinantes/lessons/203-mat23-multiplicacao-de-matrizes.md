---
skill: mat23-multiplicacao-de-matrizes
title: "Multiplicação de matrizes"
---

O produto de duas matrizes não é elemento a elemento: cada elemento do resultado vem de um **produto interno** entre uma linha da primeira matriz e uma coluna da segunda. Essa é a operação que dá poder álgebrico às matrizes, mas exige um cuidado dimensional.

### Condição para o produto estar definido

O produto $A\cdot B$ está definido quando o **número de colunas de $A$ é igual ao número de linhas de $B$**. Se $A$ é $m\times n$ e $B$ é $n\times p$, então o resultado $A\cdot B$ é $m\times p$: as dimensões "internas" (as $n$'s) casam e sobram as dimensões externas.

### Como calcular cada elemento

O elemento da linha $i$, coluna $j$ do produto é o produto interno da linha $i$ de $A$ com a coluna $j$ de $B$: multiplica-se elemento a elemento e soma os resultados.

Exemplo: seja

$$
A=\begin{pmatrix}
1 & 2\\
3 & 4
\end{pmatrix},
\qquad
B=\begin{pmatrix}
1 & 0\\
0 & 1
\end{pmatrix}.
$$

O elemento da linha 1, coluna 1 de $A\cdot B$ é:

$$
(1\times1) + (2\times0) = 1 + 0 = 1.
$$

O elemento da linha 2, coluna 2 é:

$$
(3\times0) + (4\times1) = 0 + 4 = 4.
$$

Assim,

$$
A\cdot B = \begin{pmatrix}
1 & 0\\
0 & 1
\end{pmatrix}.
$$

Como $B$ é a identidade, o resultado é $A$ mesma — a identidade não altera o produto.

### Propriedades

- **Não é comutativa, em geral:** $AB \neq BA$. A ordem importa porque linhas de $A$ cruzam colunas de $B$.
- **É associativa:** $(AB)C = A(BC)$, desde que as dimensões sejam compatíveis.
- **Multiplicar pela identidade não altera:** $AI = IA = A$.

### Erros comuns

- Tentar multiplicar matrizes cujas dimensões internas não casam (por exemplo, 2×3 por 2×4): o produto não está definido.
- Achar que $AB = BA$ sempre: a multiplicação matricial, em geral, não é comutativa.
- Calcular elemento a elemento em vez de produto interno linha × coluna: essa é a regra da multiplicação por escalar, não do produto matricial.
