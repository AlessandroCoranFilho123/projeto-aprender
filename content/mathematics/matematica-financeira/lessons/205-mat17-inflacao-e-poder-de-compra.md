---
skill: mat17-inflacao-e-poder-de-compra
title: "Inflação e poder de compra"
---

A **inflação** é a alta generalizada e persistente dos preços ao consumidor. Seu efeito direto é a perda de poder de compra: a mesma quantidade de dinheiro compra menos bens e serviços do que comprava antes. Em finanças, isso importa porque compara-se o rendimento nominal de um investimento com a inflação para saber se o dinheiro realmente ganhou valor.

### Notação

- Índice de preços inicial $P_0$ e final $P_1$.
- Inflação do período: $\frac{P_1 - P_0}{P_0} \times 100\%$.
- Poder de compra com inflação de $x\%$: o dinheiro vale $\frac{1}{1 + x/100}$ do que valia antes.
- Juros reais (aproximação de Fisher): $\text{real} \approx \text{nominal} - \text{inflação}$.

### Exemplos passo a passo

**Exemplo 1.** Um produto custa R\$ 100 e sofre inflação de 20%. Qual o novo preço?

$$
100 \times 1{,}20 = 120
$$

Novo preço: **R\$ 120**.

**Exemplo 2.** Com inflação de 25%, o mesmo dinheiro compra que porcento do que comprava antes?

$$
\frac{1}{1{,}25} = 0{,}80 = 80\%
$$

Compra **80%** do anterior.

**Exemplo 3.** Um índice de preços saiu de 100 para 115. Qual foi a inflação?

$$
\frac{115 - 100}{100} = 0{,}15 = 15\%
$$

Inflação de **15%**.

**Exemplo 4.** Juros nominais de 10% ao ano com inflação de 4%. Qual o juro real aproximado?

$$
10\% - 4\% = 6\%
$$

Juro real aproximado de **6%** (o exato é $1{,}10/1{,}04 - 1 \approx 5{,}8\%$).

### Erros comuns

- Acreditar que dinheiro "debaixo do colchão" mantém seu valor; sem rendimento, perde poder de compra com a inflação.
- Comparar taxas nominais sem descontar a inflação: um salário que cresce menos que a inflação tem poder de compra menor.
- Confundir juros reais com juros nominais; o real já descontou a inflação.

### Para aprofundar

O poder de compra conecta-se diretamente ao valor temporal do dinheiro nas habilidades avançadas (VPL e TIR): descontar fluxos futuros por uma taxa já incorpora, indiretamente, a preocupação com o que esse dinheiro poderá comprar no futuro.
