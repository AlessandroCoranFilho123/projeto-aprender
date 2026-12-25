---
skill: mat18-distribuicoes-de-probabilidade
title: "Distribuições de probabilidade"
---

Uma **variável aleatória (VA)** é uma variável cujos valores dependem de um fenômeno aleatório. Uma **distribuição de probabilidade** atribui uma probabilidade a cada valor possível da VA, dizendo quão provável cada resultado é. É a base para modelar incerteza.

Esta lição é avançada (301) e pressupõe quartis/percentis (nível 207) e noções de probabilidade elementar.

### Variáveis discretas e contínuas

- **VA discreta**: assume valores contáveis (ex.: 0, 1, 2, ...). Exemplos: número de caras em 3 lançamentos de moeda, número de defeitos em um lote.
- **VA contínua**: assume qualquer valor em um intervalo (ex.: altura, tempo, peso). Exemplos: altura de uma população, tempo de attesa.

### Distribuição de probabilidade de uma VA discreta

Para cada valor possível $x_i$ da VA, atribui-se uma probabilidade $P(X = x_i)$, com duas condições:

1. $0 \le P(X = x_i) \le 1$ para todo $i$.
2. $\sum_i P(X = x_i) = 1$ (as probabilidades somam 1).

### Esperança e variância de uma VA

A **esperança** (valor esperado) é a média teórica da VA:

$$
E[X] = \sum_i x_i \cdot P(X = x_i)
$$

A **variância** da VA mede a dispersão em torno da esperança:

$$
\operatorname{Var}(X) = \sum_i (x_i - E[X])^2 \cdot P(X = x_i)
$$

### Exemplo passo a passo

Uma VA discreta $X$ tem a seguinte distribuição:

| $x$ | 1 | 2 | 3 |
|---|---|---|---|
| $P(X=x)$ | 0,2 | 0,5 | 0,3 |

Verificação: $0,2 + 0,5 + 0,3 = 1$. OK.

Esperança:

$$
E[X] = 1 \times 0,2 + 2 \times 0,5 + 3 \times 0,3 = 0,2 + 1,0 + 0,9 = 2,1
$$

Variância:

$$
\operatorname{Var}(X) = (1-2,1)^2 \times 0,2 + (2-2,1)^2 \times 0,5 + (3-2,1)^2 \times 0,3
$$

$$
= (-1,1)^2 \times 0,2 + (-0,1)^2 \times 0,5 + (0,9)^2 \times 0,3
$$

$$
= 1,21 \times 0,2 + 0,01 \times 0,5 + 0,81 \times 0,3 = 0,242 + 0,005 + 0,243 = 0,49
$$

Então $E[X] = 2,1$ e $\operatorname{Var}(X) = 0,49$.

### Distribuições mencionadas

- **Binomial**: número de sucessos em $n$ ensaios independentes com mesma probabilidade $p$ (ex.: caras em 10 lançamentos de moeda).
- **Poisson**: número de ocorrências de um evento raro em um intervalo fixo de tempo/espaço (ex.: chamadas por hora em uma central).
- **Normal**: distribuição contínua em campainha, tratada na próxima lição.

### Erros comuns

- **Esquecer que as probabilidades devem somar 1.** Se não somam 1, não é uma distribuição válida.
- **Confundir VA discreta com contínua.** Discreta lista valores com probabilidades; contínua usa densidade (área sob a curva).
- **Esperança não precisa ser um valor possível da VA.** Ex.: uma VA que vale 1 ou 2 com probabilidade 0,5 cada tem $E[X] = 1,5$, que a VA nunca assume.

### Conexões

Distribuições de probabilidade modelam o aleatório. A próxima lição (**Distribuição normal**, 302) aprofunda a distribuição contínua mais importante da estatística.
