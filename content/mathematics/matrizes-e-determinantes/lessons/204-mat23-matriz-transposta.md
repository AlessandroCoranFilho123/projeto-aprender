---
skill: mat23-matriz-transposta
title: "Matriz transposta"
---

Transpor uma matriz significa trocar suas linhas por colunas: o que estava na horizontal passa para a vertical, espelhando a matriz em torno da diagonal principal. A transposta de $A$ se denota por $A^T$.

### Definição

Se $A$ tem elementos $a_{ij}$ (linha $i$, coluna $j$), então a transposta $A^T$ tem o elemento da linha $i$, coluna $j$ igual ao elemento da linha $j$, coluna $i$ de $A$:

$$
(A^T)_{ij} = a_{ji}.
$$

### Exemplo passo a passo

Seja

$$
A=\begin{pmatrix}
1 & 2 & 3\\
4 & 5 & 6
\end{pmatrix}
$$

(2 linhas, 3 colunas). Sua transposta $A^T$ terá 3 linhas e 2 colunas:

- Linha 1 de $A^T$ = coluna 1 de $A$ = $(1, 4)$
- Linha 2 de $A^T$ = coluna 2 de $A$ = $(2, 5)$
- Linha 3 de $A^T$ = coluna 3 de $A$ = $(3, 6)$

$$
A^T=\begin{pmatrix}
1 & 4\\
2 & 5\\
3 & 6
\end{pmatrix}.
$$

Repare: o elemento da linha 2, coluna 1 da transposta é $2$, que é o elemento da linha 1, coluna 2 da original. A ordem das dimensões se inverte: $(2\times3)^T = 3\times2$.

### Propriedades

- **Dupla transposição devolve a original:** $(A^T)^T = A$.
- **Transposta de uma soma:** $(A+B)^T = A^T + B^T$.
- **Transposta de um produto inverte a ordem:** $(AB)^T = B^T A^T$ ("calçar os sapatos": primeiro o último sapato).
- **Matriz simétrica:** é igual à sua transposta, $A = A^T$.

### Erros comuns

- Dizer que "a 2ª linha da transposta é a 1ª coluna original": a linha $i$ da transposta é a coluna $i$ da original. Para o exemplo acima, a 2ª linha da transposta é $(2,5)$, que é a 2ª coluna de $A$; $(1,2,3)$ é a 1ª **linha** de $A$.
- Achar que as dimensões se mantêm: ao transpor, linhas e colunas se trocam, então uma 2×5 vira uma 5×2.
- Confundir $(AB)^T = A^T B^T$: a ordem inverte, resultando em $B^T A^T$.
