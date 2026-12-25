---
skill: mat17-amortizacao
title: "Amortização"
---

**Amortização** é a devolução gradual do principal (capital) de um financiamento, parcela a parcela. Cada prestação se divide em duas partes: **juros** (sobre o saldo devedor) e **amortização** (a parcela que reduz o saldo). Os dois sistemas mais usados são o SAC (amortização constante) e o Price (prestação constante).

### Notação

- $S$: saldo devedor.
- $A$: amortização da parcela (parte que reduz o principal).
- $J$: juros da parcela = taxa $\times$ saldo devedor no início do período.
- $P$: prestação total = $A + J$.

### Sistema SAC (amortização constante)

No SAC, a amortização é fixa em todas as parcelas:

$$
A = \frac{\text{principal}}{\text{numero de parcelas}}
$$

Os juros incidem sobre o saldo devedor, que diminui a cada parcela, então os juros decrescem e a **prestação total decresce** ao longo do tempo.

**Exemplo.** Financiamento de R\$ 12.000 em 12 parcelas SAC. Amortização de cada parcela:

$$
A = 12.000 / 12 = 1.000
$$

Amortização de **R\$ 1.000 por parcela** (mais os juros do mês sobre o saldo remanescente).

### Sistema Price (prestação constante)

No Price, a prestação total é fixa do início ao fim. No começo o saldo é grande, então os juros são altos e a amortização é pequena; com o tempo o saldo cai, os juros declinam e a amortização sobe.

$$
P = C \times \frac{i \cdot (1+i)^n}{(1+i)^n - 1}
$$

### Erros comuns

- Acreditar que no SAC a prestação total é constante (é a amortização que é constante; a prestação decresce).
- Acreditar que no Price a amortização é constante (é a prestação total que é constante).
- Confundir juros (sobre o saldo) com amortização (a parte que reduz o principal).

### Para aprofundar

Amortização é a aplicação concreta de séries de pagamentos: cada parcela é um fluxo que se desdobra em juros e principal, e o saldo devedor após cada parcela é um valor presente dos fluxos restantes.
