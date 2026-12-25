---
skill: mat26-multiplicadores-de-lagrange
title: "Multiplicadores de Lagrange"
---

Quando se quer maximizar ou minimizar uma função sujeita a uma restrição de igualdade $g(x, y) = c$, o método de Lagrange aproveita que, no ótimo, as curvas de nível de $f$ e de $g$ se tangenciam — ou seja, seus gradientes são paralelos.

Esta lição está no nível **avançado** do tema Cálculo multivariável. Pressupõe máximos e mínimos (`mat26-maximos-e-minimos-multivariaveis`) e prepara a matriz Hessiana (`mat26-matriz-hessiana`).

### Condição de Lagrange

Se $f$ tem um extremo local em $(a, b)$ sujeito a $g(x, y) = c$ (com $\nabla g(a, b) \neq 0$), então existe um escalar $\lambda$ (multiplicador de Lagrange) tal que

$$
\nabla f(a, b) = \lambda\,\nabla g(a, b), \qquad g(a, b) = c
$$

Resolvendo esse sistema, obtém-se os pontos candidatos a ótimo, que devem ser testados (podem ser máximo, mínimo ou sela).

**Exemplo.** Maximize $f(x, y) = x + y$ sujeito a $x^2 + y^2 = 1$.

1. Gradientes: $\nabla f = (1, 1)$, $\nabla g = (2x, 2y)$.
2. Sistema de Lagrange:

$$
(1, 1) = \lambda(2x, 2y), \qquad x^2 + y^2 = 1
$$

3. Das duas primeiras equações: $1 = 2\lambda x$ e $1 = 2\lambda y$, logo $x = y$ (desde que $\lambda \neq 0$).
4. Substituindo na restrição: $x^2 + x^2 = 1 \Rightarrow 2x^2 = 1 \Rightarrow x = \pm \frac{\sqrt{2}}{2}$, e $y = x$.

Os dois candidatos são:

- $\left(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$: $f = \frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2} = \sqrt{2}$ (máximo).
- $\left(-\frac{\sqrt{2}}{2}, -\frac{\sqrt{2}}{2}\right)$: $f = -\sqrt{2}$ (mínimo).

Portanto, o **máximo** ocorre em $\left(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2}\right)$ e vale $\sqrt{2}$.

### Erros comuns

- Esquecer a equação da restrição (o sistema tem $\nabla f = \lambda \nabla g$ **e** $g = c$).
- Achar que todo ponto candidato é ótimo: um pode ser máximo e outro mínimo.
- Confundir o multiplicador $\lambda$ com o valor ótimo de $f$.
