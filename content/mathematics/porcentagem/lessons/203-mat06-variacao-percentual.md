---
skill: mat06-variacao-percentual
title: "Variação percentual"
---

Nos skills anteriores, a porcentagem era dada e você calculava o novo valor. Aqui o caminho se **inverte**: você conhece o valor inicial e o valor final e pergunta "em quantos por cento isso variou?". É a conta dos aumentos de preço, das variações de população, das oscilações de salário e das notícias do tipo "o dólar subiu $2\%$ no mês".

### A fórmula, com a base certa

A variação percentual compara a **diferença** com o **valor inicial** — não com o final:

$$
\text{variação} = \frac{\text{valor final} - \text{valor inicial}}{\text{valor inicial}} \times 100\%
$$

Se o resultado for positivo, houve **aumento**; negativo, **redução** (e muitos problemas pedem só o módulo, "redução de $25\%$").

**Exemplo passo a passo.** Um valor passou de 200 para 150. Qual foi a redução percentual?

1. Diferença: $150 - 200 = -50$ (ou: redução de $50$).
2. Divide pela base (o valor **inicial**, $200$): $\frac{50}{200} = 0{,}25$.
3. Em porcentagem: $25\%$.

$$
\frac{200 - 150}{200} \times 100\% = 25\%
$$

### A base muda tudo: um exemplo que surpreende

Considere dois saltos de 50 unidades:

- De $200$ para $250$: aumento de $50$ sobre base $200$: $\frac{50}{200} = 25\%$.
- De $50$ para $100$: aumento de $50$ sobre base $50$: $\frac{50}{50} = 100\%$.

A mesma diferença absoluta gerou porcentagens muito diferentes, porque a **base** (o valor inicial) é diferente. É por isso que "o preço subiu 50 reais" não diz nada sem o preço de partida.

### A assimetria dos caminhos de ida e volta

Aqui mora o erro mais clássico do tópico. Suponha que um preço caiu de $250$ para $200$ e depois subiu de $200$ para $250$:

- A queda foi de $\frac{50}{250} = 20\%$.
- A alta foi de $\frac{50}{200} = 25\%$.

As duas variações **não se anulam**: $20\%$ de queda e $25\%$ de alta têm a mesma diferença absoluta ($50$) mas bases diferentes. Voltar ao ponto de partida exige uma variação **maior** do que a queda. Guarde isso: ele reaparece em porcentagens sucessivas.

### Exemplos

**Exemplo 1.** De 400 para 300, a redução percentual foi de:

$$
\frac{400 - 300}{400} \times 100\% = \frac{100}{400} \times 100\% = 25\%
$$

**Exemplo 2.** De 25 para 45, o aumento percentual foi de:

$$
\frac{45 - 25}{25} \times 100\% = \frac{20}{25} \times 100\% = 80\%
$$

Note que o aumento ($20$) é menor que o valor inicial em valor absoluto, mas a razão $\frac{20}{25}$ dá $80\%$: quanto **menor** a base, **maior** a porcentagem.

**Exemplo 3.** Se um valor dobra (de $x$ para $2x$), a variação é:

$$
\frac{2x - x}{x} \times 100\% = \frac{x}{x} \times 100\% = 100\%
$$

Dobrar é sempre aumentar $100\%$, qualquer que seja $x$.

### Erros comuns

- **Dividir pela base errada.** O denominador é sempre o valor **inicial**. Quem divide pelo final obtem $20\%$ no primeiro exemplo acima em vez de $25\%$.
- **Esquecer de multiplicar por 100.** $\frac{20}{25} = 0{,}8$ é a razão; a variação é $80\%$.
- **Achar que "caiu 20% e subiu 20%" volta ao original.** Não volta: ver a assimetria acima.
- **Confundir variação com valor da diferença.** A variação é uma razão (por cento); a diferença é um valor absoluto.

### Conexões

A assimetria da seção "ida e volta" é exatamente o que a lição de **porcentagens sucessivas** (204) formaliza: fatores multiplicativos, não somas de porcentagens.