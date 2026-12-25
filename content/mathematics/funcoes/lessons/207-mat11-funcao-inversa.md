---
skill: mat11-funcao-inversa
title: "Função inversa"
---

A função inversa "desfaz" o que a função original fez. Se $f$ leva $x$ a $y$ ($f(x) = y$), a inversa $f^{-1}$ leva $y$ de volta a $x$ ($f^{-1}(y) = x$). Nem toda função tem inversa que seja também função: é preciso que seja **injetora** (valores diferentes de $x$ geram valores diferentes de $y$). Graficamente, $f^{-1}$ é o reflexo de $f$ em relação à reta $y = x$. Este tópico usa a composição aprendida antes ($f(f^{-1}(x)) = x$) e prepara as funções exponencial e logarítmica, que são inversas uma da outra.

### Notação

Escreve-se $f^{-1}$ e se lê "f inversa". Não é $1/f$: o expoente $-1$ indica a operação inversa, não uma potência. Se $y = f(x)$, então $x = f^{-1}(y)$.

### Como encontrar a inversa (exemplo passo a passo)

Seja $f(x) = 2x + 4$. Ache $f^{-1}(x)$:

1. Escreva $y = 2x + 4$.
2. Resolva para $x$: $y - 4 = 2x$, logo $x = \dfrac{y - 4}{2}$.
3. Substitua $y$ por $x$: $f^{-1}(x) = \dfrac{x - 4}{2}$.

Conferência: $f(3) = 2 \cdot 3 + 4 = 10$ e $f^{-1}(10) = (10 - 4)/2 = 3$. Voltou.

### Erros comuns

- Acreditar que toda função tem inversa: apenas injetoras têm (ex.: $f(x) = x^2$ não é injetora em $\mathbb{R}$, pois $f(2) = f(-2)$).
- Confundir $f^{-1}$ com $1/f$: $f^{-1}$ inverte a operação, não é o recíproco.
- Esquecer que $f(f^{-1}(x)) = x$ só vale nos domínios adequados.
