---
skill: mat16-progressao-aritmetica-pa
title: "Progressão aritmética (PA)"
---

Uma **progressão aritmética (PA)** é uma sequência em que a diferença entre termos consecutivos é constante, chamada **razão** $r$. A partir do primeiro termo $a_1$ e da razão $r$, podemos calcular qualquer termo da sequência e a soma de vários termos — sem precisar listar todos eles.

Esta lição pressupõe que você já saiba identificar uma sequência aritmética e sua razão (skill anterior). Aqui vamos formalizar o **termo geral** e a **soma dos termos**.

### Notação

- $a_1$: primeiro termo.
- $r$: razão constante entre termos consecutivos.
- $a_n$: termo na posição $n$ (termo geral).
- $n$: número de termos.
- $S_n$: soma dos $n$ primeiros termos.

Fórmulas:

$$
a_n = a_1 + (n-1)r
$$

$$
S_n = \frac{n(a_1 + a_n)}{2} = \frac{n\bigl(2a_1 + (n-1)r\bigr)}{2}
$$

### Exemplo passo a passo

Considere a PA $5, 8, 11, 14, \ldots$

1. Identifique $a_1 = 5$ e a razão $r = 8 - 5 = 3$.
2. Calcule o $10^\circ$ termo:
   $$
   a_{10} = 5 + (10-1)\times 3 = 5 + 27 = 32
   $$
3. Calcule a soma dos 10 primeiros termos. Primeiro o $10^\circ$ termo já é 32:
   $$
   S_{10} = \frac{10(5 + 32)}{2} = \frac{10 \times 37}{2} = 185
   $$

Portanto, $a_{10} = 32$ e a soma dos 10 primeiros termos é $185$.

### Erros comuns

- **Escrever $a_n = a_1 + nr$ em vez de $a_1 + (n-1)r$.** Para $n=1$ a primeira daria $a_1 + r$, que não é o primeiro termo. O expoente correto é $n-1$ porque o primeiro termo já soma zero razões.
- **Confundir a fórmula da PA com a da PG.** A fórmula com $q^{n-1}$ (potência) é da progressão geométrica, não da PA.
- **Esquecer de somar 1 ao calcular a posição.** Para saber "em que posição está o número 41", use $n = (41 - a_1)/r + 1$.
