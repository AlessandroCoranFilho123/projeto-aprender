---
skill: mat19-variancia-e-desvio-padrao-probabilisticos
title: "Variância e desvio padrão probabilísticos"
---

A esperança nos diz onde a distribuição se centra, mas não diz o quão espalhados estão os valores em torno desse centro. Duas variáveis podem ter a mesma esperança e dispersões muito diferentes. A **variância** mede exatamente isso.

### Notação

A variância de $X$ é a média dos quadrados dos desvios em torno da esperança:

$$
\operatorname{Var}(X) = E\big[(X - E[X])^2\big] = \sum_{i} (x_i - E[X])^2 \, P(x_i)
$$

Uma forma equivalente (fórmula de compactação) é:

$$
\operatorname{Var}(X) = E[X^2] - (E[X])^2
$$

O **desvio padrão** é a raiz quadrada da variância e tem a mesma unidade de $X$:

$$
\sigma = \sqrt{\operatorname{Var}(X)}
$$

### Exemplo resolvido passo a passo

**Questão.** $X$ vale 0 ou 2 com probabilidades iguais ($E[X] = 1$). Qual é $\operatorname{Var}(X)$?

**Passo 1 — desvios da esperança.** $E[X] = 1$. Para $x = 0$: desvio $0 - 1 = -1$. Para $x = 2$: desvio $2 - 1 = 1$.

**Passo 2 — quadrados dos desvios.** $(-1)^2 = 1$ e $(1)^2 = 1$.

**Passo 3 — média dos quadrados (probabilidades iguais, 1/2 cada).**

$$
\operatorname{Var}(X) = \frac{1 + 1}{2} = 1
$$

### Outro exemplo

**Questão.** Se $\operatorname{Var}(X) = 9$, qual é o desvio padrão?

$$
\sigma = \sqrt{9} = 3
$$

### Propriedades úteis

- Somar uma constante não altera a variância: $\operatorname{Var}(X + c) = \operatorname{Var}(X)$.
- Multiplicar por uma constante $a$ eleva a variância ao quadrado do fator: $\operatorname{Var}(aX) = a^2 \operatorname{Var}(X)$ (ex.: $\operatorname{Var}(3X) = 9\operatorname{Var}(X)$).
- A variância é sempre maior ou igual a zero.

### Conexões

Este skill depende de `mat19-esperanca-matematica` (usa $E[X]$ na definição). A variância é usada nas distribuições avançadas: binomial ($\operatorname{Var} = np(1-p)$), Poisson ($\operatorname{Var} = \lambda$) e exponencial ($\operatorname{Var} = 1/\lambda^2$).

### Erros comuns

- Acreditar que somar uma constante muda a variância (não muda: os desvios são os mesmos).
- Esquecer que multiplicar por $a$ eleva a variância por $a^2$, não por $a$.
- Confundir variância com desvio padrão: a variância está em unidades ao quadrado de $X$; o desvio padrão, na unidade de $X$.
