---
skill: mat17-taxa-interna-de-retorno-tir
title: "Taxa interna de retorno (TIR)"
---

A **taxa interna de retorno (TIR)** é a taxa de desconto que torna o VPL do projeto igual a zero. Em outras palavras, é a taxa de rentabilidade interna do investimento: o percentual pelo qual o capital aplicado rende ao longo do projeto, considerando todos os fluxos de caixa.

### Notação

- $C_0$: investimento inicial.
- $F_t$: fluxo líquido do período $t$.
- $i$: TIR (desconhecida).

A TIR resolve:

$$
-C_0 + \sum_{t=1}^{n} \frac{F_t}{(1+i)^t} = 0
$$

Quando não há solução fechada (fluxos variados), encontra-se por tentativa e erro ou interpolação: testa-se taxas até o VPL cruzar o zero.

### Relação com VPL e viabilidade

- **TIR > taxa mínima de atratividade:** VPL > 0, o projeto é viável.
- **TIR = taxa mínima:** VPL = 0, margem zero.
- **TIR < taxa mínima:** VPL < 0, inviável.

### Exemplos passo a passo

**Exemplo 1.** Um investimento de R\$ 100 devolve R\$ 133,10 em 3 anos. Qual é a TIR?

$$
\frac{133{,}10}{100} = 1{,}331 = (1{,}10)^3
$$

Portanto $1+i = 1{,}10$, ou seja, **TIR de 10% ao ano**.

**Exemplo 2.** Um investimento de R\$ 500 devolve R\$ 720 em 2 anos. Qual é a TIR?

$$
\frac{720}{500} = 1{,}44 = (1{,}20)^2
$$

Portanto, **TIR de 20% ao ano**.

**Exemplo 3.** Um investimento de R\$ 500 devolve R\$ 605 em 1 ano. Qual é a TIR?

$$
\frac{605}{500} = 1{,}21
$$

Portanto, **TIR de 21% ao ano** (prazo de 1 período, sem capitalização intermediária).

### Erros comuns

- Achar que TIR mede lucro absoluto; é um percentual, não um valor em reais.
- Comparar projetos de portes muito diferentes só pela TIR: 100% sobre R\$ 1 vale menos que 15% sobre R\$ 1 milhão. Nesses casos, o VPL (absoluto) é mais confiável.
- Esquecer que TIR igual a zero significa que o projeto apenas devolve o valor investido, sem lucro.

### Para aprofundar

A TIR fecha o ciclo do tema: começa no sistema monetário, passa por juros, taxas equivalentes, séries, VPL, e chega à taxa que resume a rentabilidade interna de todo o fluxo de caixa.
