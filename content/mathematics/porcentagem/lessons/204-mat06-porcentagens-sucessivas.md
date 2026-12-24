---
skill: mat06-porcentagens-sucessivas
title: "Porcentagens sucessivas"
---

O que acontece quando um preço sobe $10\%$ e, no mês seguinte, cai $10\%$? Muitos chutam "volta ao normal". Não volta: **cai** um pouco. Nesta lição você vai ver por que, quando as porcentagens se aplicam **uma depois da outra**, os fatores se **multiplicam** — e não se somam.

### Fatores se multiplicam

Cada aumento ou desconto é um fator (lições 201 e 202): aumento de $p\%$ multiplica por $1 + \frac{p}{100}$, desconto de $p\%$ multiplica por $1 - \frac{p}{100}$. Aplicar dois em sequência é aplicar os dois fatores em sequência — e multiplicação é associativa, então a ordem não importa:

$$
V_{\text{final}} = V_{\text{inicial}} \times f_1 \times f_2
$$

**Exemplo passo a passo.** Um produto de R\$ 200,00 recebeu aumento de $10\%$ e depois desconto de $10\%$. Preço final?

1. Aumento: fator $1{,}1$. Desconto: fator $0{,}9$.
2. Multiplique os fatores: $1{,}1 \times 0{,}9 = 0{,}99$.
3. Aplique: $200 \times 0{,}99 = 198$.

$$
200 \times 1{,}1 \times 0{,}9 = 198
$$

O preço final é R\$ 198,00 — **menor** que o original. O fator combinado $0{,}99$ mostra a razão exata: o resultado é $99\%$ do valor inicial, ou seja, uma **redução líquida de $1\%$**.

### Por que não volta ao original?

Porque o segundo percentual incide sobre uma base diferente. No exemplo, o aumento de $10\%$ valeu $20$ reais (sobre $200$), mas o desconto de $10\%$ valeu $22$ reais (sobre $220$). O desconto foi maior em valor absoluto — e foi ele que "venceu". Essa é a assimetria vista na lição de variação percentual, agora em ação.

### Dois aumentos: os fatores também se multiplicam

Um valor de 100 com **dois** aumentos sucessivos de $10\%$:

$$
100 \times 1{,}1 \times 1{,}1 = 100 \times 1{,}21 = 121
$$

Não é $100 \times 1{,}2 = 120$: dois aumentos de $10\%$ equivalem a um único aumento de $21\%$. Em geral, dois aumentos de $p\%$ equivalem a um aumento de:

$$
\left(1 + \frac{p}{100}\right)^2 - 1
$$

Por exemplo, dois aumentos de $20\%$: $1{,}2 \times 1{,}2 = 1{,}44$, um aumento único de $44\%$ (não $40\%$). O mesmo vale para dois descontos de $20\%$: $0{,}8 \times 0{,}8 = 0{,}64$, restando $64\%$ do valor — redução de $36\%$.

### Um caso-limite que desnorteia

Dois aumentos de $50\%$: $1{,}5 \times 1{,}5 = 2{,}25$. O valor **mais que dobra** — aumento líquido de $125\%$, não $100\%$. Já dois descontos de $50\%$ **não zeram** o preço: $0{,}5 \times 0{,}5 = 0{,}25$, ou seja, sobra $25\%$ do original. Desconto de $100\%$ é o único que zera.

### Erros comuns

- **Somar as porcentagens.** $+10\%$ e $-10\%$ não fazem $0\%$; fazem $-1\%$. Dois $+10\%$ não fazem $+20\%$; fazem $+21\%$.
- **Multiplicar o valor por um fator "média" inventado.** O correto é multiplicar por **cada** fator, na sequência (ou pelo produto deles).
- **Aplicar o segundo percentual sobre o valor inicial.** Cada fator incide sobre o valor **já alterado** pelo fator anterior.
- **Achar que desconto sucessivo "anula" aumento sucessivo.** Só voltaria ao original se os fatores forem exatamente inversos ($1{,}1$ e $\frac{1}{1{,}1} \approx 0{,}909\ldots$), não $1{,}1$ e $0{,}9$.

### Conexões

Como o efeito sucessivo é um **produto de fatores**, o caminho inverso — dado o valor final, achar o inicial — é dividir pelo fator, assunto da lição de **porcentagem inversa** (301). E a ideia de "taxa válida para um período maior" será aprofundada em **taxas equivalentes** (302).