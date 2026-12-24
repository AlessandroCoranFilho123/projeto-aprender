---
skill: mat06-porcentagem-inversa
title: "Porcentagem inversa"
---

Até aqui: conhecido o valor inicial e a taxa, calculava-se o valor final. A **porcentagem inversa** faz o caminho contrário: você conhece o valor **final** (depois de um aumento ou desconto) e a taxa, e precisa recuperar o valor **original**. É a conta de quem sabe o preço com desconto e quer saber quanto custava, ou de quem recebeu um salário reajustado e quer saber quanto ganhava antes.

### A ideia central: desfazer o fator

Se um aumento de $p\%$ transforma $x$ em $x \times \left(1 + \frac{p}{100}\right)$, então para voltar atrás basta **dividir pelo fator**:

$$
x = \frac{\text{valor final}}{1 + \frac{p}{100}} \quad \text{(após aumento)}, \qquad
x = \frac{\text{valor final}}{1 - \frac{p}{100}} \quad \text{(após desconto)}
$$

Montar a **equação** é a forma mais segura de não errar. Se $x$ é o valor original:

$$
x \times \underbrace{\left(1 + \frac{p}{100}\right)}_{\text{fator}} = \text{valor final}
$$

**Exemplo passo a passo.** Após um aumento de $25\%$, um produto passou a custar R\$ 100,00. Qual era o preço original?

1. Escreva a equação: $x \times 1{,}25 = 100$.
2. Isole $x$: $x = \frac{100}{1{,}25}$.
3. Calcule: $\frac{100}{1{,}25} = \frac{100 \times 100}{125} = 80$.

$$
x = \frac{100}{1{,}25} = 80
$$

Conferência: $80 \times 1{,}25 = 100$. ✓

### O erro clássico: subtrair o percentual do valor final

O mesmo produto "custou R\$ 100,00 depois de $+25\%$". O chute comum é "tiro $25\%$ de $100$, dá $75$". **Errado**: $75 \times 1{,}25 = 93{,}75 \neq 100$. O erro é aplicar a taxa sobre uma base errada — o acréscimo de $25\%$ incidiu sobre o preço **antigo** ($80$), não sobre o final. Verificar sempre reconstruindo o caminho de ida é a defesa: $80 \times 1{,}25 = 100$ fecha o caso; $75 \times 1{,}25$ não fecha.

### Descontos: o mesmo jogo com fator menor

**Exemplo.** Após um desconto de $20\%$, um produto passou a custar R\$ 80,00. Preço original?

$$
x \times 0{,}8 = 80 \implies x = \frac{80}{0{,}8} = 100
$$

Regra de bolso: dividir por $0{,}8$ é o mesmo que multiplicar por $1{,}25$ — por isso o "clássico" de loja: "desconto de $20\%$ para quem pagar em dinheiro" e "acréscimo de $25\%$ para pagar em cartão" podem descrever a **mesma** diferença relativa entre dois preços.

### Sucessivas: divida por todos os fatores

Com várias alterações em sequência, o valor final é o inicial vezes o produto dos fatores; então o original é o final dividido por **todo** o produto.

**Exemplo.** Um preço sofreu aumento de $10\%$ e depois desconto de $10\%$, resultando em R\$ 198,00. Qual era o preço original?

1. Fator combinado (lição 204): $1{,}1 \times 0{,}9 = 0{,}99$.
2. Equação: $0{,}99x = 198$.
3. $x = \frac{198}{0{,}99} = 200$.

$$
x = \frac{198}{0{,}99} = 200
$$

### Lucro sobre o custo: porcentagem inversa disfarçada

"Vendido por R\$ 120,00 com lucro de $20\%$ **sobre o custo**": o custo $x$ foi acrescido de $20\%$: $x \times 1{,}2 = 120$, logo $x = 100$. O preço de venda é sempre o **final** dessa equação; o custo é a incógnita. Cuidado com a base: lucro de $20\%$ sobre o **preço de venda** seria outra conta ($120 \times 0{,}8 = 96$ de custo) — a base ("sobre o custo") vem no enunciado.

### Erros comuns

- **Subtrir/adicionar o percentual ao valor final** em vez de dividir pelo fator. O acréscimo/incidência é sempre sobre a base original.
- **Inverter a divisão.** Para um fator $1{,}25$, divide-se por $1{,}25$ (ou multiplica por $0{,}8$); dividir por $0{,}8$ quando o fator é $1{,}25$ dá o valor errado.
- **Esquecer fatores de alterações sucessivas.** Com duas mudanças, o divisor é o produto dos dois fatores.
- **Ignorar a base do enunciado** ("sobre o custo", "sobre o preço de tabela"): a mesma taxa muda de significado conforme a base.

### Conexões

A equação "final = inicial × fator" é a mesma das lições 201–204, agora resolvida **na direção inversa**. A próxima lição (taxas equivalentes) usa exatamente essa mecânica para comparar taxas em períodos diferentes.