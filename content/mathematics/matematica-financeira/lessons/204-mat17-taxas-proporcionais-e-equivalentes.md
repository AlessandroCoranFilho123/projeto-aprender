---
skill: mat17-taxas-proporcionais-e-equivalentes
title: "Taxas proporcionais e equivalentes"
---

Às vezes a taxa é dada para um período (ex.: ao ano) e precisamos dela para outro (ex.: ao mês ou ao semestre). Há duas formas de fazer essa conversão, e elas dão resultados diferentes: a **taxa proporcional** e a **taxa equivalente**.

### Taxa proporcional

A taxa proporcional divide a taxa pelo número de períodos, sem efeito composto:

$$
i_{\text{proporcional}} = \frac{i_{\text{total}}}{k}
$$

onde $k$ é o número de subperíodos. Exemplo: 10% ao ano para 1 semestre dá $10\% / 2 = 5\%$ ao semestre. Não leva juros sobre juros em conta.

### Taxa equivalente

A taxa equivalente equaliza os montantes entre os regimes, considerando capitalização:

$$
(1 + i_{\text{total}}) = (1 + i_{\text{equiv}})^k
$$

Despejando:

$$
i_{\text{equiv}} = (1 + i_{\text{total}})^{1/k} - 1
$$

Exemplo: a taxa mensal equivalente a 12% ao ano (compostos) é $(1{,}12)^{1/12} - 1 \approx 0{,}95\%$ ao mês — menor que 1% simples, porque o efeito composto já está embutido no ano.

### Exemplos passo a passo

**Exemplo 1.** Taxa proporcional de 10% ao ano para 1 semestre:

$$
10\% / 2 = 5\%
$$

**Exemplo 2.** Taxa proporcional de 6% ao trimestre para 1 mês:

$$
6\% / 3 = 2\%
$$

**Exemplo 3.** Taxa proporcional de 3% ao mês para 1 ano:

$$
3\% \times 12 = 36\%
$$

### Erros comuns

- Confundir proporcional com equivalente: a proporcional divide, a equivalente usa potência. Para taxas pequenas elas se aproximam, mas nunca são iguais exceto em casos triviais.
- Achar que 12% ao ano equivalem a 1% ao mês (compostos); o correto é cerca de 0,95% ao mês.
- Aplicar proporcional onde deveria haver capitalização (ou vice-versa), distorcendo o montante final.

### Para aprofundar

Essa conversão de taxas é a ponte para séries de pagamentos e VPL/VPF, onde fluxos em datas diferentes precisam estar em uma mesma unidade de tempo para serem comparados.
