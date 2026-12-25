---
skill: mat17-valor-presente-liquido-vpl
title: "Valor presente líquido (VPL)"
---

O **valor presente líquido (VPL)** avalia um investimento considerando o valor temporal do dinheiro. Ele atualiza todos os fluxos futuros (entradas e saídas) para o presente pela taxa de desconto e subtrai o investimento inicial. O resultado diz se o projeto cria ou destrói valor acima da taxa mínima de atratividade.

### Notação

- $C_0$: investimento inicial (saída no instante zero, entra com sinal negativo).
- $F_t$: fluxo líquido do período $t$.
- $i$: taxa de desconto (taxa mínima de atratividade / custo de capital).
- $n$: número de períodos.

$$
VPL = -C_0 + \sum_{t=1}^{n} \frac{F_t}{(1+i)^t}
$$

### Interpretação

- **VPL > 0:** o projeto rende acima da taxa exigida — cria riqueza, é viável.
- **VPL = 0:** o retorno iguala exatamente a taxa de desconto — marginalmente aceitável (TIR = taxa).
- **VPL < 0:** o projeto não atinge a taxa exigida — destrói valor, deve ser rejeitado.

### Exemplos passo a passo

**Exemplo 1.** Investimento de R\$ 1.000 que devolve R\$ 1.210 em 1 ano, a 10%. Qual o VPL?

$$
\frac{1.210}{1{,}10} = 1.100
$$

$$
VPL = 1.100 - 1.000 = 100
$$

VPL de **R\$ 100** (positivo → viável).

**Exemplo 2.** Investimento de R\$ 500 que devolve R\$ 605 em 1 ano, a 10%.

$$
\frac{605}{1{,}10} = 550
$$

$$
VPL = 550 - 500 = 50
$$

VPL de **R\$ 50** (positivo → viável).

**Exemplo 3.** Investimento de R\$ 400 que devolve R\$ 484 em 2 anos, a 10%.

$$
\frac{484}{1{,}10^2} = \frac{484}{1{,}21} = 400
$$

$$
VPL = 400 - 400 = 0
$$

VPL de **R\$ 0** (o projeto rende exatamente 10% ao ano).

### Erros comuns

- Somar os fluxos nominais sem atualizar (ignorar o valor do dinheiro no tempo).
- Achar que VPL positivo garante lucro absoluto; ele mede riqueza acima do custo de oportunidade.
- Comparar projetos de portes muito diferentes só pelo VPL sem considerar o tamanho do investimento.

### Para aprofundar

O VPL está intimamente ligado à TIR (habilidade seguinte): a TIR é exatamente a taxa que faz o VPL ser igual a zero.
