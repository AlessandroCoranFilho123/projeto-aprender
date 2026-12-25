---
skill: mat17-capital-taxa-tempo-e-montante
title: "Capital, taxa, tempo e montante"
---

Toda operação financeira tem quatro elementos essenciais: o **capital** (quanto está em jogo), a **taxa** (quanto rende ou custa por período), o **tempo** (por quanto tempo) e o **montante** (o resultado final). Entender cada um e como se relacionam é fundamental para resolver qualquer problema de matemática financeira.

### Notação

- $C$: capital inicial (valor aplicado ou emprestado no instante zero).
- $i$: taxa por período (percentual aplicado ao capital em cada período).
- $n$: tempo (número de períodos entre a contratação e a quitação).
- $M$: montante (capital mais juros acumulados).

No regime composto:

$$
M = C \cdot (1 + i)^n
$$

No regime simples:

$$
M = C \cdot (1 + i \cdot n)
$$

### Exemplos passo a passo

**Exemplo 1.** Um capital de R\$ 1.000 rendeu R\$ 1.100 em 1 ano. Qual foi a taxa?

O rendimento foi de R\$ 100 sobre R\$ 1.000:

$$
\frac{100}{1.000} = 0{,}10 = 10\%
$$

Taxa de **10% ao ano**.

**Exemplo 2.** Um capital de R\$ 500 virou R\$ 550 em 1 ano. Qual foi a taxa do período?

$$
\frac{550 - 500}{500} = \frac{50}{500} = 0{,}10 = 10\%
$$

Taxa de **10% ao ano**.

**Exemplo 3.** Capital de R\$ 100 a 10% ao ano (compostos) chega a R\$ 121. Em quantos anos?

$$
100 \times (1{,}10)^n = 121 \Rightarrow (1{,}10)^n = 1{,}21 = (1{,}10)^2
$$

Portanto, $n = 2$: **2 anos**.

### Erros comuns

- Confundir taxa com montante: a taxa é o percentual por período, não o total devolvido.
- Achar que o "tempo" é sempre 12 meses ou uma data fixa; ele é o período entre a contratação e a quitação.
- Esquecer que montante = capital + juros (no simples, $M = C + Cit$).

### Para aprofundar

Com esses elementos definidos, a próxima habilidade (taxas proporcionais e equivalentes) mostra como trocar a unidade de tempo da taxa — por exemplo, de anual para mensal — sem alterar o valor da operação.
