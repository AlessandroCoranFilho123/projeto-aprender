---
skill: mat10-regra-de-cramer
title: "Regra de Cramer"
---

A **regra de Cramer** resolve um sistema linear quadrado (mesmo número de equações e incógnitas) usando **determinantes**. Cada incógnita é dada pelo quociente de dois determinantes: o determinante da matriz dos coeficientes ($D$) e o determinante obtido trocando a coluna dessa incógnita pela coluna dos lados direitos ($D_x, D_y, \dots$).

Só se aplica quando $D \neq 0$ (solução única).

### Notação

Para

$$
\begin{cases}
ax + by = e\\
cx + dy = f
\end{cases}
$$

defina

$$
D = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc
$$

$$
D_x = \begin{vmatrix} e & b \\ f & d \end{vmatrix} = ed - bf,
\qquad
D_y = \begin{vmatrix} a & e \\ c & f \end{vmatrix} = af - ec
$$

Então

$$
x = \frac{D_x}{D}, \qquad y = \frac{D_y}{D}
$$

quando $D \neq 0$.

### Exemplo passo a passo

Resolva por Cramer

$$
\begin{cases}
x + y = 10\\
x - y = 2
\end{cases}
$$

Aqui $a = 1, b = 1, c = 1, d = -1, e = 10, f = 2$.

$$
D = 1\cdot(-1) - 1\cdot 1 = -1 - 1 = -2
$$

$$
D_x = 10\cdot(-1) - 1\cdot 2 = -10 - 2 = -12
$$

$$
D_y = 1\cdot 2 - 10\cdot 1 = 2 - 10 = -8
$$

Como $D = -2 \neq 0$, há solução única:

$$
x = \frac{D_x}{D} = \frac{-12}{-2} = 6,
\qquad
y = \frac{D_y}{D} = \frac{-8}{-2} = 4
$$

Solução: $(6, 4)$.

### Erros comuns

- Esquecer de verificar $D \neq 0$; se $D = 0$, a regra de Cramer não se aplica (divisão por zero).
- Trocar a coluna errada ao montar $D_x$ ou $D_y$ (deve ser a coluna da variável em questão que recebe os lados direitos).
- Confundir o sinal do determinante $2\times2$: $ad - bc$, não $bc - ad$.

A seguir vem a representação **matricial** $Ax = b$.
