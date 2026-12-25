---
skill: mat17-valor-presente-e-valor-futuro
title: "Valor presente e valor futuro"
---

**Valor presente (VP)** traz um valor futuro para a data atual, descontando pela taxa. **Valor futuro (VF)** leva um valor presente para uma data posterior, capitalizando. A ideia central da matemática financeira é que dinheiro em momentos diferentes não tem o mesmo valor: com taxa positiva, R\$ 100 hoje vale mais que R\$ 100 no futuro, porque hoje ele pode ser investido e render.

### Notação

- $C$ ou $PV$: valor presente.
- $M$ ou $FV$: valor futuro.
- $i$: taxa por período.
- $n$: número de períodos.

Capitalizar (presente → futuro):

$$
FV = PV \cdot (1+i)^n
$$

Descontar (futuro → presente):

$$
PV = \frac{FV}{(1+i)^n}
$$

Descontar é o processo inverso de capitalizar: divide-se por $(1+i)$ em vez de multiplicar.

### Exemplos passo a passo

**Exemplo 1.** Qual o valor presente de R\$ 110 a receber em 1 ano, a 10%?

$$
PV = \frac{110}{1{,}10} = 100
$$

Valor presente de **R\$ 100**.

**Exemplo 2.** Qual o valor futuro de R\$ 600 investidos a 10% ao ano por 2 anos?

$$
FV = 600 \times 1{,}10^2 = 600 \times 1{,}21 = 726
$$

Valor futuro de **R\$ 726**.

**Exemplo 3.** Qual o valor presente de R\$ 200 a receber em 1 ano, a 25%?

$$
PV = \frac{200}{1{,}25} = 160
$$

Valor presente de **R\$ 160**.

### Erros comuns

- Somar valores de datas diferentes sem atualizá-los para uma data comum (só são comparáveis na mesma data).
- Achar que descontar é "dividir pelo tempo"; descontar é dividir por $(1+i)^n$.
- Confundir o sentido: capitalizar vai presente→futuro, descontar volta futuro→presente.

### Para aprofundar

O valor presente e futuro de um único fluxo é o bloco de construção de VPL (soma de vários fluxos atualizados menos o investimento inicial) e TIR (a taxa que torna esse somatório zero), nas habilidades avançadas seguintes.
