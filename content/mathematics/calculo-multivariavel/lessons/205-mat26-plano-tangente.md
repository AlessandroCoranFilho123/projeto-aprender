---
skill: mat26-plano-tangente
title: "Plano tangente"
---

Assim como no cálculo de uma variável a reta tangente aproxima localmente o gráfico, em duas variáveis o **plano tangente** é a melhor aproximação linear da superfície $z = f(x, y)$ perto de um ponto.

Esta lição está no nível **intermediário** do tema Cálculo multivariável. Pressupõe o gradiente (`mat26-gradiente`) e prepara máximos e mínimos (`mat26-maximos-e-minimos-multivariaveis`).

### Equação

Se $f$ é diferenciável em $(a, b)$, o plano tangente ao gráfico de $z = f(x, y)$ no ponto $(a, b, f(a, b))$ é

$$
z = f(a, b) + f_x(a, b)(x - a) + f_y(a, b)(y - b)
$$

Esse valor é chamado de **linearização** de $f$ em $(a, b)$ e se denota $L(x, y)$.

**Exemplo.** Encontre o plano tangente de $f(x, y) = x^2 + y^2$ em $(1, 2)$.

1. Valor no ponto: $f(1, 2) = 1^2 + 2^2 = 5$.
2. Parciais: $f_x = 2x$, $f_y = 2y$.
3. Avalie no ponto: $f_x(1, 2) = 2$, $f_y(1, 2) = 4$.
4. Substitua na fórmula:

$$
z = 5 + 2(x - 1) + 4(y - 2)
$$

Simplificando:

$$
z = 5 + 2x - 2 + 4y - 8 = 2x + 4y - 5
$$

Portanto, o plano tangente é $z = 2x + 4y - 5$.

### Erro da aproximação

A diferença entre $f(x, y)$ e sua linearização $L(x, y)$ é um erro $o(\|(h, k)\|)$, onde $(h, k) = (x - a, y - b)$: anula-se mais rápido que a distância ao ponto. Somente com hipóteses extras (ex.: $f$ de classe $C^2$) garante-se $O(r^2)$.

### Erros comuns

- Esquecer de avaliar $f_x$ e $f_y$ no ponto $(a, b)$ (deixá-las como funções de $x, y$).
- Usar a fórmula de uma variável ($z = f(a) + f'(a)(x-a)$) e omitir o termo de $y$.
- Achar que o plano tangente existe em qualquer ponto: requer diferenciabilidade (parciais contínuas bastam).
