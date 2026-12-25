---
skill: mat30-hipotese-de-riemann
title: "Hipótese de Riemann"
---

A hipótese de Riemann é uma das conjecturas mais famosas da matemática e conecta os zeros de uma função complexa à distribuição dos números primos.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** investigar uma das principais conjecturas da matemática, relacionada aos zeros da função zeta de Riemann.

### A função zeta de Riemann

Para parte real de $s$ maior que 1, a função zeta é definida pela série

$$
\zeta(s) = \sum_{n=1}^{\infty} \frac{1}{n^s} = 1 + \frac{1}{2^s} + \frac{1}{3^s} + \cdots.
$$

Riemann estendeu $\zeta$ por continuação analítica para todo o plano complexo (exceto $s = 1$, onde tem um polo).

### Produto de Euler

$\zeta$ conecta primos e análise complexa através do produto de Euler:

$$
\zeta(s) = \prod_{p \text{ primo}} \frac{1}{1 - p^{-s}},
$$

válido para $\operatorname{Re}(s) > 1$. Cada primo contribui com um fator, de modo que a função "escuta" os primos.

### Zeros e a reta crítica

$\zeta$ tem zeros triviais em $s = -2, -4, -6, \dots$ e zeros não triviais na faixa crítica $0 < \operatorname{Re}(s) < 1$.

A **hipótese de Riemann** afirma que todo zero não trivial de $\zeta$ está na **reta crítica** de parte real $1/2$:

$$
\operatorname{Re}(s) = \frac{1}{2}.
$$

### Conexão com os primos

A localização exata dos zeros não triviais controla o termo de erro na aproximação do teorema dos números primos. Uma demonstração da hipótese refinaria a precisão da contagem $\pi(n)$.

### Status

A hipótese permanece não demonstrada até hoje. É um dos sete Problemas do Milênio do Clay Institute (prêmio de 1 milhão de dólares). Bilhões de zeros não triviais foram verificados numericamente e todos estão na reta crítica, mas isso não é uma prova.

### Erros comuns

- Achar que a hipótese já foi provada: não foi, embora haja vasta evidência numérica.
- Confundir zeros triviais (números pares negativos) com não triviais (na reta crítica).
- Achar que verificar bilhões de zeros é prova: evidência numérica forte, mas não demonstração para todos os zeros infinitos.
