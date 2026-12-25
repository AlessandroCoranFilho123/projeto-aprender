---
skill: mat15-equacoes-trigonometricas
title: "Equações trigonométricas"
---

Resolver uma equação trigonométrica significa encontrar todos os ângulos que a satisfazem. Como seno, cosseno e tangente são periódicos, uma equação costuma ter infinitas soluções — a menos que se restrinja a um intervalo.

**Neste tópico:** resolver equações trigonométricas elementares, com e sem intervalo, em graus.

### Seno e cosseno igual a um valor

Para $\cos x = c$ com $-1\le c\le 1$, as soluções em $[0^\circ,360^\circ]$ são dois ângulos simétricos em torno do eixo $x$ (exceto nos casos extremos $c=1$ e $c=-1$). A solução geral é:

$$
x=\pm\arccos c+360^\circ k
$$

Para $\sin x = c$, a solução geral usa o arco seno e seu suplementar:

$$
x=\arcsin c+360^\circ k\quad\text{ou}\quad x=180^\circ-\arcsin c+360^\circ k
$$

**Exemplo.** Resolver $\cos x=\frac12$ em $[0^\circ,360^\circ]$.

O ângulo de referência é $\arccos\frac12=60^\circ$. O cosseno é positivo nos quadrantes I e IV:

$$
x=60^\circ\quad\text{ou}\quad x=360^\circ-60^\circ=300^\circ
$$

A menor solução positiva é $60^\circ$.

### Soluções gerais úteis

$$
\cos x=\cos a \iff x=\pm a+360^\circ k
$$

$$
\sin x=1 \iff x=90^\circ+360^\circ k
$$

$$
\cos x=-1 \iff x=180^\circ+360^\circ k
$$

### Quando não há solução

Como $-1\le\sin x\le1$ e $-1\le\cos x\le1$, equações como $\sin x=2$ ou $\cos x=-2$ não têm solução real.

**Exemplo.** Quantas soluções tem $\sin x=\frac12$ em $[0^\circ,360^\circ]$?

Seno positivo nos quadrantes I e II: $x=30^\circ$ e $x=180^\circ-30^\circ=150^\circ$. São duas soluções.

### Erros comuns

- Esquecer o intervalo e responder apenas um ângulo quando há infinitas soluções.
- Pedir "a menor solução positiva" sem especificar graus ou radianos (o valor numérico muda).
- Tentar resolver $\sin x=2$ como se tivesse solução real.
