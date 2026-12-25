---
skill: mat26-derivadas-direcionais
title: "Derivadas direcionais"
---

A derivada parcial mede a taxa de variação nas direções dos eixos $x$ e $y$. Mas e em qualquer outra direção? A **derivada direcional** de $f$ no ponto $P$ ao longo de um vetor unitário $u$ mede a taxa de variação de $f$ ao se mover a partir de $P$ na direção de $u$.

Esta lição está no nível **intermediário** do tema Cálculo multivariável. Pressupõe derivadas parciais (`mat26-derivadas-parciais`) e prepara o gradiente (`mat26-gradiente`).

### Fórmula

Se $u = (u_1, u_2)$ é um vetor unitário ($\|u\| = 1$), a derivada direcional de $f$ em $(a, b)$ na direção de $u$ é

$$
D_u f(a, b) = \nabla f(a, b) \cdot u = f_x(a, b)\,u_1 + f_y(a, b)\,u_2
$$

O vetor direção deve ser **unitário**; caso contrário, o resultado escala com o comprimento do vetor.

**Exemplo.** Para $f(x, y) = x + y$, calcule a derivada direcional na direção $(1, 0)$.

O gradiente é $\nabla f = (1, 1)$. O vetor $(1, 0)$ já é unitário. Então:

$$
D_{(1,0)} f = (1, 1) \cdot (1, 0) = 1 \cdot 1 + 1 \cdot 0 = 1
$$

Isso faz sentido: na direção do eixo $x$, só $x$ varia e a taxa é 1.

**Exemplo.** Para $f(x, y) = 2x$ na direção $(1, 0)$ em qualquer ponto:

$$
\nabla f = (2, 0), \qquad D_{(1,0)} f = (2, 0) \cdot (1, 0) = 2
$$

### Erros comuns

- Esquecer de normalizar o vetor direção: usar $(2, 0)$ em vez de $(1, 0)$ dobra indevidamente o resultado.
- Confundir derivada direcional com derivada parcial: a parcial é apenas um caso particular (direção dos eixos).
- Acreditar que a maior taxa ocorre em qualquer direção: ela ocorre na direção do gradiente (ver próxima lição).
