---
skill: mat17-series-de-pagamentos
title: "Séries de pagamentos"
---

Uma **série de pagamentos** é um conjunto de parcelas pagas (ou recebidas) em intervalos regulares — aluguéis, prestações de financiamento, depósitos mensais. No nível avançado, o foco não é somar parcelas, mas trazer todos os fluxos para uma **mesma data** (data focal) usando equivalência financeira, de modo que valores em momentos distintos possam ser comparados e somados.

### Notação

- PMT: valor de cada parcela.
- $i$: taxa por período.
- $n$: número de períodos.
- **Pagamento no fim do período (ordinário):** a primeira parcela rende por $(n-1)$ períodos e a última por 0.
- **Pagamento no início do período (adiantado):** a primeira rende por $n$ períodos e a última por 1.

Valor futuro de uma série ordinária:

$$
FV = PMT \times \frac{(1+i)^n - 1}{i}
$$

Valor presente de uma série ordinária:

$$
PV = PMT \times \frac{1 - (1+i)^{-n}}{i}
$$

### Exemplos passo a passo

**Exemplo 1.** Depósitos de R\$ 100 no fim de cada período a 10% ao período por 2 períodos. Qual o montante da série?

O primeiro depósito rende um período, o segundo não rende:

$$
FV = 100 \times 1{,}10 + 100 = 110 + 100 = 210
$$

Montante de **R\$ 210**.

Verificação pela fórmula: $100 \times \frac{1{,}10^2 - 1}{0{,}10} = 100 \times 2{,}1 = 210$.

**Exemplo 2.** Qual o valor presente de R\$ 266,20 a receber em 3 anos, a 10%?

$$
PV = \frac{266{,}20}{1{,}10^3} = \frac{266{,}20}{1{,}331} = 200
$$

Valor presente de **R\$ 200**.

**Exemplo 3.** Duas dívidas: R\$ 220 daqui a 1 mês e R\$ 242 daqui a 2 meses, a 10% ao mês. Qual o valor único equivalente hoje (data focal)?

$$
PV = \frac{220}{1{,}10} + \frac{242}{1{,}10^2} = 200 + 200 = 400
$$

Valor equivalente hoje: **R\$ 400**.

### Erros comuns

- Achar que o primeiro pagamento rende menos que o último: no pagamento ao fim do período, é o contrário (o primeiro rende por mais tempo).
- Somar parcelas de datas diferentes sem atualizá-las para uma data comum.
- Esquecer que, quanto maior a taxa de desconto, menor o valor presente de um recebimento futuro.

### Para aprofundar

Séries de pagamentos preparam o terreno para amortização (SAC e Price), onde cada parcela se divide em juros e amortização, e para VPL/TIR, onde fluxos de caixa completos são avaliados contra uma taxa de referência.
