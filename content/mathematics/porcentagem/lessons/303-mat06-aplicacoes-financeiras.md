---
skill: mat06-aplicacoes-financeiras
title: "Aplicações financeiras"
---

Porcentagem é a linguagem das finanças do cotidiano: juros de empréstimo, inflação que corrói o salário, impostos embutidos no preço, rentabilidade de investimentos e descontos à vista. Nesta lição final do tema, reunimos tudo o que você aprendeu — fator de aumento, fator de desconto, fatores sucessivos, taxa por período — nos quatro cenários que mais aparecem: **juros**, **impostos**, **inflação** e **investimentos**.

### Juros simples e compostos

**Juro simples**: a taxa incide sempre sobre o capital inicial $C$. O juro de $n$ períodos a taxa $i$ por período é:

$$
J = C \times i \times n \qquad\text{e}\qquad M = C + J = C(1 + i \times n)
$$

onde $M$ é o **montante** (capital + juros).

**Exemplo passo a passo.** Qual é o juro simples de R\$ 1.000,00 a $5\%$ ao mês durante 3 meses?

1. Juro de um mês: $5\%$ de $1.000 = 50$.
2. Em 3 meses: $J = 1.000 \times 0{,}05 \times 3 = 150$.
3. Montante: $M = 1.000 + 150 = 1.150$.

**Juros compostos**: a taxa incide sobre o montante acumulado (lição 302). O montante é:

$$
M = C \times (1+i)^n
$$

No mesmo capital e taxa: $M = 1.000 \times (1{,}05)^3 = 1.000 \times 1{,}157625 = 1.157{,}63$ — R\$ 7,63 a mais que o simples, porque o juro do segundo mês passa a render juros.

### Impostos: o fator $(1+t)$

Um imposto de $t\%$ sobre um preço $P$ é um **aumento** de $t\%$: o preço final ao consumidor é:

$$
P_{\text{final}} = P \times (1 + t)
$$

**Exemplo.** Um produto custa R\$ 200,00 e tem imposto de $20\%$. Preço final? $200 \times 1{,}2 = 240$. O imposto é $40$ reais. Cuidado com o caminho inverso: de um preço **já com imposto**, recuperar o valor sem imposto é divisão: $240 \div 1{,}2 = 200$ (porcentagem inversa).

### Inflação: o poder de compra cai

Uma inflação de $i\%$ no período aumenta os preços em $i\%$ — logo, o **mesmo dinheiro compra menos**. Se a inflação foi de $10\%$, um produto de R\$ 500,00 passa a custar $500 \times 1{,}1 = 550$ reais. E quem guardou R\$ 500,00 viu seu poder de compra cair: hoje ele compra o que antes se comprava com $500 \div 1{,}1 \approx 454{,}55$ reais. Para um salário "não perder nada", o reajuste precisa ser de exatamente $10\%$.

### Rentabilidade e perda em investimentos

Rentabilidade de $r\%$ é um aumento: valor final $= V \times (1 + \frac{r}{100})$. Perda de $r\%$ é um desconto: valor final $= V \times (1 - \frac{r}{100})$.

**Exemplo.** Uma aplicação de R\$ 2.000,00 teve perda de $25\%$. Valor atual? $2.000 \times 0{,}75 = 1.500$. E para **recuperar** os $2.000$ a partir de $1.500$ é preciso ganho de $\frac{500}{1.500} \approx 33{,}3\%$ — não $25\%$. Perder e recuperar nunca simetricizam (variação percentual, lição 203).

### Desconto à vista × preço a prazo

"10% de desconto para pagamento à vista" é fator $0{,}9$ sobre o preço. Já "pagamento em 2 vezes sem juros" significa pagar o preço cheio, parcelado. A comparação correta exige trazer as duas opções para o mesmo valor: pagar à vista **conviene** quando a economia obtida ($10\%$ do preço) supera o que o mesmo dinheiro renderia se ficasse aplicado até a data do prazo.

### Erros comuns

- **Confundir juro com montante.** Juro é o que foi produzido ($J$); montante é capital + juro ($M$). "Quanto rendeu?" pede $J$.
- **Aplicar juros compostos como simples (ou vice-versa).** O enunciado sempre diz o regime; no composto use $(1+i)^n$, nunca $i \times n$.
- **Somar inflações.** Duas inflações sucessivas de $10\%$ dão fator $1{,}1 \times 1{,}1 = 1{,}21$: $21\%$, não $20\%$ (porcentagens sucessivas).
- **Assumir simetria entre perda e ganho.** Perder $25\%$ exige ganho de $\approx 33\%$ para voltar ao original.
- **Tirar imposto "de cabeça" no caminho inverso.** Preço com $20\%$ de imposto embutido não tem "$20\%$ a menos" como valor base: divida por $1{,}2$.

### Conexões

Este skill fecha o tema: conceito (101) → conversões (102) → cálculo (103) → aumentos (201) → descontos (202) → variação (203) → sucessivas (204) → inversa (301) → taxas equivalentes (302) → aplicações (303). Cada etapa é pré-requisito da seguinte; dominar os fatores multiplicativos é dominar todo o resto.