---
skill: mat17-juros-compostos
title: "Juros compostos"
---

**Juros compostos** é o regime em que os juros de cada período incorporam-se ao capital e passam a render nos períodos seguintes. É o chamado "juros sobre juros": o valor base cresce a cada capitalização, e o rendimento acelera com o tempo. Diferente dos juros simples, aqui o montante cresce de forma exponencial, não linear.

### Notação

- $C$: capital inicial.
- $i$: taxa de juros por período (em decimal).
- $n$: número de períodos de capitalização.
- $M$: montante (total ao final).

Fórmula do montante:

$$
M = C \cdot (1 + i)^n
$$

Os juros (só o rendimento) são:

$$
J = M - C = C \cdot (1 + i)^n - C
$$

### Exemplos passo a passo

**Exemplo 1.** Capital de R\$ 1.000 a 10% ao ano em juros compostos por 2 anos. Qual o montante?

$$
M = 1.000 \times (1{,}10)^2 = 1.000 \times 1{,}21 = 1.210
$$

Montante de **R\$ 1.210**.

**Exemplo 2.** Capital de R\$ 400 a 10% ao ano em juros compostos por 2 anos. Qual o montante?

$$
M = 400 \times 1{,}21 = 484
$$

Montante de **R\$ 484**.

**Exemplo 3.** Capital de R\$ 800 a 10% ao ano em juros compostos por 2 anos. Quanto valem só os juros?

$$
M = 800 \times 1{,}21 = 968
$$

$$
J = 968 - 800 = 168
$$

Juros de **R\$ 168**.

### Comparação com juros simples

Com taxa positiva e mais de um período, os juros compostos rendem mais que os simples:

$$
(1 + i)^n > 1 + i \cdot n \quad \text{para } n \ge 2 \text{ e } i > 0
$$

Para $n = 1$ os dois regimes coincidem; a partir do 2º período, o composto puxa à frente.

### Erros comuns

- Esquecer que o capital muda a cada período (no simples ele fica fixo).
- Calcular os juros simples quando o enunciado pede compostos (ou vice-versa), especialmente com prazo maior que um período.
- Confundir montante ($M$) com juros ($J$): o gabarito pode pedir só o rendimento.

### Para aprofundar

Juros compostos é o motor das taxas equivalentes (habilidade seguinte): como o capital muda a cada período, converter uma taxa de um período para outro exige equalizar montantes, não dividir a taxa.
