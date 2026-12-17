---
skill: fis-associacao-resistores
title: "Associação de resistores"
---

Vários resistores podem ser ligados em **série** (um após o outro, num único caminho) ou em **paralelo** (ligados aos mesmos dois pontos, em caminhos paralelos). Cada associação tem uma resistência equivalente.

### Associação em série

- a **corrente é a mesma** em todos os resistores;
- a tensão se divide entre eles;
- a resistência equivalente é a soma:

$$
R_{eq} = R_1 + R_2 + R_3 + \dots
$$

A resistência equivalente é **maior** que qualquer uma das resistências individuais.

### Associação em paralelo

- a **tensão é a mesma** em todos os ramos;
- a corrente se divide entre os ramos;
- o inverso da resistência equivalente é a soma dos inversos:

$$
\frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots
$$

Para dois resistores, a fórmula simplifica: $R_{eq} = \frac{R_1 \cdot R_2}{R_1 + R_2}$.

A resistência equivalente é **menor** que a menor das resistências individuais: abrir mais caminhos facilita a passagem da corrente.

### Por que as casas usam paralelo

Os equipamentos de uma casa são ligados **em paralelo**: cada um recebe a tensão total da rede (127 V ou 220 V) e funciona de forma independente. Se um queima, os outros continuam. Em série, todos dividiriam a tensão e dependeriam uns dos outros.

### Exemplo 1

Dois resistores de 2 Ω e 3 Ω em série. Qual é a resistência equivalente?

Resolução: $R_{eq} = 2 + 3 = 5\ \Omega$.

### Exemplo 2

Dois resistores de 6 Ω e 3 Ω em paralelo. Qual é a resistência equivalente?

Resolução: $R_{eq} = (6 \times 3)/(6 + 3) = 18/9 = 2\ \Omega$. Menor que a menor resistência individual, como esperado.

### Exemplo 3

Três resistores de 3 Ω cada, todos em paralelo. Qual é a equivalente?

Resolução: $\frac{1}{R_{eq}} = \frac{1}{3} + \frac{1}{3} + \frac{1}{3} = 1$, logo $R_{eq} = 1\ \Omega$. Com $n$ resistores iguais em paralelo, $R_{eq} = R/n$.