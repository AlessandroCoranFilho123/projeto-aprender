---
skill: mat06-aumentos-percentuais
title: "Aumentos percentuais"
---

Um aumento percentual acrescenta uma porcentagem **do próprio valor original** ao valor original. "O preço subiu $25\%$" quer dizer: ao preço antigo soma-se $25\%$ dele. Neste tópico você vai ver dois caminhos para calcular o novo valor — o caminho da soma e o caminho do **fator de aumento** — e entender por que o segundo é o mais poderoso.

### Caminho 1: calcular o acréscimo e somar

**Exemplo passo a passo.** Um produto custa R\$ 80,00 e sofreu aumento de $25\%$. Qual é o novo preço?

1. Ache o acréscimo: $25\%$ de $80 = \frac{1}{4} \times 80 = 20$. O acréscimo é R\$ 20,00.
2. Some ao original: $80 + 20 = 100$.

$$
80 + 0{,}25 \times 80 = 100
$$

### Caminho 2: o fator de aumento

Aumento de $p\%$ significa manter $100\%$ do valor e acrescentar $p\%$: no total, $100\% + p\%$. Em fator multiplicativo:

$$
\text{fator de aumento de } p\% = 1 + \frac{p}{100}
$$

E o novo valor é o valor antigo multiplicado por esse fator. No exemplo:

$$
80 \times \left(1 + \frac{25}{100}\right) = 80 \times 1{,}25 = 100
$$

O fator $1{,}25$ concentra tudo: o $1$ é "o valor continua existindo" e o $0{,}25$ é "mais um quarto dele". Alguns fatores para reconhecer de imediato:

| Aumento | Fator |
|---|---|
| $10\%$ | $1{,}1$ |
| $20\%$ | $1{,}2$ |
| $50\%$ | $1{,}5$ |
| $100\%$ | $2$ (dobra) |

### Um exemplo com número "feio"

Um valor de 250 sofreu aumento de $8\%$.

- Fator: $1 + 0{,}08 = 1{,}08$.
- Novo valor: $250 \times 1{,}08 = 250 + 20 = 270$.

(Repare: $1\%$ de $250$ é $2{,}5$, então $8\%$ é $8 \times 2{,}5 = 20$ — dá para fazer de cabeça com a técnica da lição de cálculo de porcentagens.)

### Erros comuns

- **Somar o número da porcentagem em vez da porcentagem do valor.** "Aumentar $10\%$" não é $100 + 10$; é $100 \times 1{,}1$.
- **Aplicar o fator sobre a referência errada.** O aumento incide **sobre o valor original**. Se depois houver um novo aumento, a base já mudou (isso é o assunto da próxima seção do tema: porcentagens sucessivas).
- **Esquecer que o fator inclui o valor original.** O fator de aumento de $30\%$ é $1{,}3$, não $0{,}3$: quem multiplica por $0{,}3$ calcula só o acréscimo, não o novo valor.
- **Trocar vírgula por ponto na conversão.** $15\% = 0{,}15$, não $1{,}5$: $1{,}5$ corresponderia a $150\%$.

### Conexões

O caminho simétrico — descontos — usa o fator $1 - \frac{p}{100}$ e é o próximo skill. E, como você já deve ter notado, "novo valor = valor × fator" é a chave que reaparece em porcentagens sucessivas, porcentagem inversa e aplicações financeiras.