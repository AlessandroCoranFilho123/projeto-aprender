---
skill: mat17-juros-simples
title: "Juros simples"
---

**Juros simples** é o regime em que os juros incidem sempre sobre o **capital inicial** (o valor aplicado ou emprestado no instante zero), nunca sobre juros já acumulados. Por isso, o rendimento é fixo a cada período e cresce de forma proporcional ao tempo. É o modelo mais direto de equivalência financeira: dobro o prazo, dobro os juros.

### Notação

- $C$: capital inicial (valor aplicado ou emprestado).
- $i$: taxa de juros por período (em decimal, ex.: 2% = 0{,}02).
- $n$: número de períodos de capitalização.
- $J$: juros (rendimento ou custo).
- $M$: montante (total ao final).

Fórmulas:

$$
J = C \cdot i \cdot n
$$

$$
M = C + J = C(1 + i \cdot n)
$$

### Exemplos passo a passo

**Exemplo 1.** Um capital de R\$ 1.000 a 2% ao mês em juros simples por 5 meses. Qual o valor dos juros?

$$
J = 1.000 \times 0{,}02 \times 5 = 100
$$

Juros de **R\$ 100**.

**Exemplo 2.** Capital de R\$ 500 a 3% ao mês em juros simples por 4 meses. Qual o montante?

$$
J = 500 \times 0{,}03 \times 4 = 60
$$

$$
M = 500 + 60 = 560
$$

Montante de **R\$ 560**.

**Exemplo 3.** Um capital de R\$ 800 rendeu R\$ 96 de juros simples em 4 meses. Qual foi a taxa mensal?

Despejando $J = C \cdot i \cdot n$ para $i$:

$$
i = \frac{J}{C \cdot n} = \frac{96}{800 \times 4} = \frac{96}{3.200} = 0{,}03
$$

Taxa de **3% ao mês**.

### Erros comuns

- Aplicar juros sobre juros (isso é composto, não simples). No simples, a base é sempre o capital inicial.
- Esquecer de colocar a taxa e o tempo na mesma unidade (taxa mensal exige prazo em meses).
- Confundir juros ($J$) com montante ($M$): o montante é capital mais juros.

### Para aprofundar

Juros simples é o caso base. Na habilidade seguinte (juros compostos), os juros de cada período viram capital e rendem nos períodos seguintes — o chamado "juros sobre juros", que acelera o crescimento a partir do segundo período.
