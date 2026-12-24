---
skill: nat-multiplos-divisores
title: "Múltiplos e divisores"
---

O conceito de **múltiplo** e **divisor** organiza os números naturais pelas relações de divisão exata. Ele é a base para critérios de divisibilidade, MDC, MMC e fatoração prima que vêm a seguir.

### Divisor

Um número $a$ é **divisor** de $b$ (e $b$ é **múltiplo** de $a$) quando $b \div a$ é exata, isto é, o resto é zero.

**Exemplo 1.** Divisores de 12: $1, 2, 3, 4, 6, 12$, porque
- $12 \div 1 = 12$
- $12 \div 2 = 6$
- $12 \div 3 = 4$
- $12 \div 4 = 3$
- $12 \div 6 = 2$
- $12 \div 12 = 1$

**Exemplo 2.** Múltiplos de 5: $5, 10, 15, 20, 25, \ldots$ (5 × 1, 5 × 2, …). Note que 0 não aparece: nesta lição usamos $\mathbb{N}$ começando em 1 (convenção da lição de números naturais).

### Como listar divisores

Liste em pares: quando encontrar um divisor $d$ de $b$, o parceiro é $b \div d$.

**Exemplo 3.** Divisores de 36 em pares: $1 \times 36$, $2 \times 18$, $3 \times 12$, $4 \times 9$, $6 \times 6$. Os divisores são $\{1, 2, 3, 4, 6, 9, 12, 18, 36\}$.

### Critérios de divisibilidade

Permitem saber se um número divide outro sem fazer a divisão:

| Divide por | Critério | Exemplo |
|---|---|---|
| 2 | termina em par (0, 2, 4, 6, 8) | 142 ✓ |
| 3 | soma dos algarismos é múltiplo de 3 | 123: $1+2+3=6$ ✓ |
| 4 | os dois últimos algarismos formam múltiplo de 4 | 136: 36 ✓ |
| 5 | termina em 0 ou 5 | 455 ✓ |
| 9 | soma dos algarismos é múltiplo de 9 | 162: $1+6+2=9$ ✓ |
| 10 | termina em 0 | 250 ✓ |

### Fechamento

- A soma de dois múltiplos de $a$ é múltiplo de $a$ (ex.: múltiplos de 3 somados dão múltiplo de 3).
- $\mathbb{N}$ é fechado por soma e multiplicação, mas **não** por subtração: $3 - 5$ não é natural.

### Erros comuns

- **Incluir 0 como múltiplo relevante** neste nível: evitamos 0 nos múltiplos por convenção de $\mathbb{N}$ começar em 1.
- **Confundir divisor com múltiplo**: divisor divide o número (menor ou igual); múltiplo é resultado da multiplicação (maior ou igual).
- **Esquecer o 1 e o próprio número**: todo número é divisor de si mesmo e é divisível por 1.

### Conexões

Divisores e múltiplos são o ponto de partida para números primos (lição seguinte), MDC e MMC, e para a fatoração prima em álgebra.
