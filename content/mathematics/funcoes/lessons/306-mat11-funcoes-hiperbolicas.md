---
skill: mat11-funcoes-hiperbolicas
title: "Funções hiperbólicas"
---

As **funções hiperbólicas** são definidas a partir da exponencial $e^x$, separando-a em uma parte par e uma parte ímpar. Elas aparecem na descrição de cabos suspensos (catenária), na relatividade e em equações da física. Diferente das funções trigonométricas comuns, que giram em torno do círculo unitário, as hiperbólicas se relacionam com a hipérbole unitária. Este tópico pressupõe a exponencial (skill anterior) e não usa cálculo: só definições, identidades e avaliação direta.

### Notação

$$\sinh x = \frac{e^x - e^{-x}}{2}, \qquad \cosh x = \frac{e^x + e^{-x}}{2}$$

O $\sinh$ é a parte **ímpar** de $e^x$; o $\cosh$, a parte **par**. O domínio de ambos é $\mathbb{R}$.

### Propriedades principais

- $\sinh(0) = (e^0 - e^0)/2 = 0$; o sinh é ímpar: $\sinh(-x) = -\sinh x$.
- $\cosh(0) = (e^0 + e^0)/2 = 1$; o cosh é par: $\cosh(-x) = \cosh x$.
- Identidade fundamental: $\cosh^2 x - \sinh^2 x = 1$.
- $\cosh x \geq 1$ para todo $x$, com igualdade apenas em $x = 0$.

### Exemplo passo a passo

Calcule $\sinh 0$, $\cosh 0$ e verifique a identidade em $x = 0$.

1. $\sinh 0 = (1 - 1)/2 = 0$.
2. $\cosh 0 = (1 + 1)/2 = 1$.
3. Identidade em $x = 0$: $\cosh^2 0 - \sinh^2 0 = 1^2 - 0^2 = 1$. ✓

### Erros comuns

- Trocar o sinal entre sinh e cosh: lembre que sinh tem o **menos** ($e^x - e^{-x}$) e cosh tem o **mais** ($e^x + e^{-x}$).
- Acreditar que $\cosh x$ pode ser menor que 1: pelo contrário, seu valor mínimo é 1.
- Tentar derivar sinh e cosh: derivada não faz parte deste tema; use apenas as definições e identidades acima.
