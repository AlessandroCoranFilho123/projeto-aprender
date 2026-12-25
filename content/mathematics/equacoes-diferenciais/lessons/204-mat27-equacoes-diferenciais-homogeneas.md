---
skill: mat27-equacoes-diferenciais-homogeneas
title: "Equações diferenciais homogêneas"
---

Uma equação diferencial linear é homogênea quando seu termo independente (lado direito) é zero, ou seja, tem a forma $L[y] = 0$, onde $L$ é um operador linear em $y$ e suas derivadas. Trata-se também de equações do primeiro grau do tipo $y' = f(y/x)$, que dependem apenas da razão $y/x$ e se resolvem por substituição.

### Contexto

Homogeneidade é uma propriedade estrutural importante: em uma equação linear homogênea, a soma de duas soluções é solução (princípio da superposição) e qualquer múltiplo escalar de uma solução também é solução. Isso torna o conjunto de soluções um espaço vetorial, cuja dimensão é a ordem da equação. Já a equação $y' = f(y/x)$ modela situações onde a taxa de variação depende apenas da proporção entre $y$ e $x$.

### Notação

- Linear homogênea: $a_n(x)y^{(n)} + \dots + a_1(x)y' + a_0(x)y = 0$.
- Solução trivial: $y \equiv 0$ é sempre solução de uma linear homogênea.
- Princípio da superposição: se $y_1$ e $y_2$ são soluções, então $C_1y_1 + C_2y_2$ também é solução.
- Equação do tipo $y' = f(y/x)$: faça $y = vx$, então $y' = v + x\,v'$, e a equação se torna separável em $v$ e $x$.
- Wronskiano de $y_1, y_2$: $W(y_1, y_2) = y_1y_2' - y_2y_1'$; se $W \ne 0$, as soluções são linearmente independentes.

### Exemplo resolvido passo a passo

Resolva $y' = 2y/x$ com $y(1) = 3$.

1. A equação depende apenas de $y/x$: $y' = 2(y/x)$. Separe variáveis:
   $$
   \dfrac{dy}{y} = 2\,\dfrac{dx}{x}.
   $$
2. Integre ambos os lados:
   $$
   \ln|y| = 2\ln|x| + c.
   $$
3. Escreva sem logaritmos (exponencial):
   $$
   |y| = e^c |x|^2 \quad\Longrightarrow\quad y = Cx^2,
   $$
   onde $C = \pm e^c$ é uma constante arbitrária.
4. Aplique $y(1) = 3$:
   $$
   3 = C \cdot 1^2 \quad\Longrightarrow\quad C = 3.
   $$
5. Solução particular:
   $$
   y = 3x^2.
   $$

Confere: $y'(x) = 6x$ e $2y/x = 2(3x^2)/x = 6x$ ✓. Então $y(2) = 3 \cdot 2^2 = 12$.

### Erros comuns

- **Confundir os dois sentidos de "homogênea".** Homogênea linear ($L[y] = 0$, termo independente zero) é diferente de homogênea do tipo $y' = f(y/x)$ (depende apenas da razão $y/x$).
- **Esquecer o valor absoluto no logaritmo.** $\int dy/y = \ln|y|$, necessário para permitir $y$ negativo.
- **Achar que $y \equiv 0$ não é solução.** Em uma linear homogênea, substituir $y = 0$ faz todos os termos zerarem: é sempre solução (a solução trivial).

### Ligação com os pré-requisitos

Requisita problemas de valor inicial (203): fixar a constante arbitrária com uma condição inicial. Aqui a superposição e as duas constantes (para ordem 2) preparam os sistemas de equações diferenciais (301), onde o conjunto de soluções é um espaço vetorial de dimensão igual à ordem do sistema.
