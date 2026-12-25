---
skill: mat26-gradiente
title: "Gradiente"
---

O **gradiente** de uma função de duas variáveis empacota as duas derivadas parciais num único vetor. Ele aponta na direção de maior crescimento da função e seu módulo mede a taxa máxima de variação.

Esta lição está no nível **intermediário** do tema Cálculo multivariável. Pressupõe derivadas direcionais (`mat26-derivadas-direcionais`) e prepara o plano tangente (`mat26-plano-tangente`).

### Notação

$$
\nabla f = \left( \frac{\partial f}{\partial x}, \frac{\partial f}{\partial y} \right) = (f_x, f_y)
$$

O gradiente é um vetor campo: a cada ponto $(x, y)$ do domínio associa um vetor no plano.

### Interpretação geométrica

Para um pequeno deslocamento $u$ (unitário), a variação de $f$ é aproximadamente $\nabla f \cdot u$. Esse produto escalar é maximizado quando $u$ aponta na mesma direção de $\nabla f$, ou seja:

- $\nabla f$ aponta na **direção de maior crescimento** (subida mais íngreme).
- $-\nabla f$ aponta na direção de maior decréscimo.
- O gradiente é perpendicular à curva de nível que passa pelo ponto (subir significa atravessar as cotas).
- Se $\nabla f = 0$, o ponto é **crítico**: candidato a máximo, mínimo ou sela.

**Exemplo.** Para $f(x, y) = x^2 + y^2$, calcule o gradiente em $(1, 2)$.

$$
f_x = 2x, \qquad f_y = 2y \quad\Longrightarrow\quad \nabla f = (2x, 2y)
$$

Em $(1, 2)$:

$$
\nabla f(1, 2) = (2 \cdot 1, 2 \cdot 2) = (2, 4)
$$

O gradiente aponta na direção $(2, 4)$, e sua taxa máxima de variação ali é $\|\nabla f(1, 2)\| = \sqrt{2^2 + 4^2} = \sqrt{20} = 2\sqrt{5}$.

### Erros comuns

- Confundir gradiente (vetor) com derivada direcional (escalar).
- Achar que o gradiente aponta para a origem: ele aponta na direção de maior crescimento, que depende da função.
- Esquecer de avaliar as parciais no ponto antes de montar o vetor.
