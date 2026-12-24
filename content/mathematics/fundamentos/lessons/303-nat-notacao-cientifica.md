---
skill: nat-notacao-cientifica
title: "Notação científica"
---

A **notação científica** escreve um número como $a \times 10^n$, com $1 \le |a| < 10$ (mantissa entre 1 e 10) e $n$ inteiro (expoente). Serve para números muito grandes ou muito pequenos.

### Forma canônica

$$N = a \times 10^n, \quad 1 \le |a| < 10, \ n \in \mathbb{Z}$$

**Exemplo 1.** $3.254 = 3{,}254 \times 10^3$ (vírgula se moveu 3 casas para a esquerda → expoente positivo).

**Exemplo 2.** $0{,}0045 = 4{,}5 \times 10^{-3}$ (vírgula se moveu 3 casas para a direita → expoente negativo).

**Exemplo 3.** $78.000.000 = 7{,}8 \times 10^7$.

### Procedimento (passo a passo)

Para colocar na forma canônica:

1. Coloque a vírgula depois do primeiro algarismo não zero → isso dá $a$.
2. Conte quantas casas a vírgula se moveu → esse é $|n|$.
3. Se moveu para a esquerda (número ≥ 10), $n$ é positivo. Se moveu para a direita (número < 1), $n$ é negativo.

### Converter de volta (notação científica → decimal)

Mova a vírgula de $a$:
- $n$ positivo: para a direita $n$ casas (acrescente zeros se faltar).
- $n$ negativo: para a esquerda $|n|$ casas (acrescente zeros à esquerda).

**Exemplo 4.** $5{,}6 \times 10^4 = 56.000$.

**Exemplo 5.** $3{,}2 \times 10^{-3} = 0{,}0032$.

### Erros comuns

- **Sinal do expoente invertido**: números grandes têm expoente positivo; números pequenos (menos que 1) têm expoente negativo.
- **Mantissa fora de $[1, 10)$**: $0{,}45 \times 10^5$ e $45 \times 10^3$ valem o mesmo que $4{,}5 \times 10^4$, mas não estão na forma canônica.
- **Contar zeros errado**: $10^3 = 1.000$ (3 zeros), não 100.

### Conexões

Notação científica aparece em ciências (distâncias astronômicas, tamanho de átomos) e em cálculos com números grandes da lição anterior.
