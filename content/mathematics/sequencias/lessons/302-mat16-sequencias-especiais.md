---
skill: mat16-sequencias-especiais
title: "Sequências especiais"
---

Algumas sequências aparecem tanto na matemática pura quanto na natureza e não seguem o padrão simples de PA ou PG. Nesta lição você estuda as mais conhecidas: **sequência de Fibonacci**, **números triangulares** e **quadrados perfeitos**, cada uma com sua própria regra de formação e fórmula.

Pressupõe familiaridade com recorrência (skill anterior), pois Fibonacci e triangulares são naturalmente definidos por recorrência.

### Notação

- Fibonacci: $F_1 = 1$, $F_2 = 1$, $F_n = F_{n-1} + F_{n-2}$ para $n \ge 3$.
- Número triangular $n^\circ$: $T_n = 1 + 2 + \ldots + n = \dfrac{n(n+1)}{2}$.
- Quadrado perfeito $n^\circ$: $n^2 = 1 \cdot 1,\; 2 \cdot 2,\; 3 \cdot 3, \ldots$

### Exemplo passo a passo

**Fibonacci:** encontre o $6^\circ$ termo de $1, 1, 2, 3, 5, 8, \ldots$

- $F_1 = 1$
- $F_2 = 1$
- $F_3 = F_2 + F_1 = 1 + 1 = 2$
- $F_4 = F_3 + F_2 = 2 + 1 = 3$
- $F_5 = F_4 + F_3 = 3 + 2 = 5$
- $F_6 = F_5 + F_4 = 5 + 3 = 8$

O $6^\circ$ termo de Fibonacci é $8$.

**Número triangular:** calcule o $5^\circ$ número triangular.

$$
T_5 = \frac{5 \times (5+1)}{2} = \frac{5 \times 6}{2} = 15
$$

Confirmação: $1 + 2 + 3 + 4 + 5 = 15$.

### Erros comuns

- **Achar que todo quadrado perfeito é triangular.** $4 = 2^2$ é quadrado, mas não triangular: $T_2 = 3$ e $T_3 = 6$, então 4 fica entre eles. (Ver questão correspondente.)
- **Confundir o índice com o valor.** O $7^\circ$ quadrado perfeito é $7^2 = 49$, não 7.
- **Esquecer os dois seeds de Fibonacci.** Precisa de $F_1$ e $F_2$ para gerar o restante.
