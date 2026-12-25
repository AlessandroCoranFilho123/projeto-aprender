---
skill: mat26-derivadas-parciais
title: "Derivadas parciais"
---

Com duas variáveis, não há mais uma única derivada: a taxa de variação depende da direção. A **derivada parcial em relação a $x$** mede como $f$ muda quando só $x$ se move, mantendo $y$ congelada (e vice-versa para $f_y$).

Esta lição está no nível **intermediário** do tema Cálculo multivariável. Pressupõe limites de várias variáveis (`mat26-limites-de-varias-variaveis`) e prepara derivadas direcionais (`mat26-derivadas-direcionais`).

### Notação

$$
f_x = \frac{\partial f}{\partial x}, \qquad f_y = \frac{\partial f}{\partial y}
$$

O símbolo $\partial$ (lê-se "partial") lembra $d$, mas indica que as outras variáveis são tratadas como constantes.

**Exemplo.** Para $f(x, y) = x^2 y + y^3$, calcule $f_x$ e $f_y$.

Derivando em relação a $x$ (y constante):

$$
f_x = \frac{\partial}{\partial x}(x^2 y + y^3) = 2xy + 0 = 2xy
$$

Derivando em relação a $y$ (x constante):

$$
f_y = \frac{\partial}{\partial y}(x^2 y + y^3) = x^2 + 3y^2
$$

Avaliando em $(1, 2)$:

$$
f_x(1, 2) = 2 \cdot 1 \cdot 2 = 4, \qquad f_y(1, 2) = 1^2 + 3 \cdot 2^2 = 1 + 12 = 13
$$

### Derivadas de ordem superior

A partir das parciais primeiras, derivamos novamente:

$$
f_{xx} = \frac{\partial^2 f}{\partial x^2}, \qquad f_{yy} = \frac{\partial^2 f}{\partial y^2}, \qquad f_{xy} = \frac{\partial^2 f}{\partial y\,\partial x}, \qquad f_{yx} = \frac{\partial^2 f}{\partial x\,\partial y}
$$

Sob continuidade das derivadas mistas, vale o teorema de Schwarz: $f_{xy} = f_{yx}$.

**Exemplo.** Para $f(x, y) = x y$, $f_x = y$ e, derivando depois em $y$, $f_{xy} = 1$. Da mesma forma, $f_y = x$ e $f_{yx} = 1$: as mistas coincidem.

### Erros comuns

- Esquecer de tratar a outra variável como constante (derivar $y$ como se fosse função de $x$).
- Achar que $f_x$ e $f_y$ são a mesma coisa: medem taxas em direções diferentes.
- Aplicar a regra da cadeia incorretamente quando a variável "congelada" aparece dentro de uma função composta.
