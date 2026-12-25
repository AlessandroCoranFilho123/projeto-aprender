---
skill: mat16-series-numericas
title: "Séries numéricas"
---

Uma **série numérica** é a soma dos termos de uma sequência: $a_1 + a_2 + a_3 + \ldots$. A pergunta central é se essa soma, quando infinita, chega a um valor finito (converge) ou cresce sem limite (diverge).

Esta lição é avançada: pressupõe limites de sequências (skill anterior) e foca nas condições de convergência, especialmente da série geométrica, com exemplos clássicos como a série harmônica e a dízima $0,999\ldots$.

### Notação

- Série: $\sum_{n=1}^{\infty} a_n = a_1 + a_2 + a_3 + \ldots$
- Soma parcial $S_N = a_1 + \ldots + a_N$.
- A série converge se as somas parciais $S_N$ se aproximam de um número finito quando $N \to \infty$.
- Série geométrica infinita com $|q| < 1$: $S = \dfrac{a_1}{1-q}$.

### Exemplo passo a passo

Some a série geométrica infinita $1 + \frac12 + \frac14 + \frac18 + \ldots$

1. Identifique $a_1 = 1$ e $q = \frac12$.
2. Como $|q| = \frac12 < 1$, a série converge. Aplique a fórmula:
   $$
   S = \frac{a_1}{1 - q} = \frac{1}{1 - \frac12} = \frac{1}{\frac12} = 2
   $$

Portanto, $1 + \frac12 + \frac14 + \frac18 + \ldots = 2$.

Outro exemplo: $0,3 + 0,03 + 0,003 + \ldots = 0,333\ldots = \frac13$ (série com $a_1 = 0,3$ e $q = 0,1$):

$$
S = \frac{0,3}{1 - 0,1} = \frac{0,3}{0,9} = \frac13
$$

### Caso clássico de divergência

A série harmônica $1 + \frac12 + \frac13 + \frac14 + \ldots$ diverge, embora seus termos tendam a 0. Agrupando termos em blocos, cada bloco soma pelo menos $\frac12$, então a soma cresce sem limite.

### Erros comuns

- **Achar que toda série geométrica tem soma finita.** A fórmula $S = a_1/(1-q)$ exige $|q| < 1$. Se $|q| \ge 1$, a série diverge.
- **Confundir o termo da sequência com a soma da série.** O termo $1/n$ tende a 0, mas a série $1 + 1/2 + 1/3 + \ldots$ diverge.
- **Achar que $1 - 1 + 1 - 1 + \ldots$ soma $1/2$.** Suas somas parciais oscilam entre 1 e 0, então a série não converge (série de Grandi).
