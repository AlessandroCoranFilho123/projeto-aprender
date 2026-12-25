---
skill: mat26-maximos-e-minimos-multivariaveis
title: "Máximos e mínimos multivariáveis"
---

Para encontrar extremos de uma função de duas variáveis, primeiro localiza os pontos críticos (onde o gradiente se anula) e depois os classifica com o teste da segunda derivada (determinante da Hessiana).

Esta lição está no nível **avançado** do tema Cálculo multivariável. Pressupõe o plano tangente (`mat26-plano-tangente`) e prepara multiplicadores de Lagrange (`mat26-multiplicadores-de-lagrange`).

### Pontos críticos e teste da segunda derivada

Um ponto $(a, b)$ é **crítico** se $\nabla f(a, b) = (0, 0)$ (ou se alguma parcial não existir ali). Para classificá-lo, calcula-se o determinante da Hessiana:

$$
D = f_{xx}(a, b)\,f_{yy}(a, b) - \bigl(f_{xy}(a, b)\bigr)^2
$$

A regra de classificação é:

- $D > 0$ e $f_{xx} > 0$: mínimo local.
- $D > 0$ e $f_{xx} < 0$: máximo local.
- $D < 0$: ponto de sela.
- $D = 0$: o teste é inconclusivo.

**Exemplo.** Classifique os pontos críticos de $f(x, y) = x^2 - y^2$.

1. Parciais primeiras: $f_x = 2x$, $f_y = -2y$.
2. Critico: $2x = 0$ e $-2y = 0 \Rightarrow (0, 0)$.
3. Segundas: $f_{xx} = 2$, $f_{yy} = -2$, $f_{xy} = 0$.
4. Determinante: $D = 2 \cdot (-2) - 0^2 = -4 < 0$.

Como $D < 0$, a origem é um **ponto de sela**: ao longo do eixo $x$ a função sobe ($x^2$), ao longo do eixo $y$ desce ($-y^2$).

### Erros comuns

- Achar que todo ponto crítico é máximo ou mínimo: pode ser sela.
- Esquecer de calcular $D$ e confiar apenas no sinal de $f_{xx}$.
- Confundir extremo local com extremo global (um ponto pode ser máximo local sem ser o maior valor de toda a função).
