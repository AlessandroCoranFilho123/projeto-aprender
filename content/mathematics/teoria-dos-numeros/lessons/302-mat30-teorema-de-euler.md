---
skill: mat30-teorema-de-euler
title: "Teorema de Euler"
---

O teorema de Euler generaliza o pequeno teorema de Fermat: substitui o expoente $p-1$ pela função totiente $\varphi(n)$, valendo para qualquer módulo $n$ quando a base é coprima com ele.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** estudar a função totiente e propriedades de congruências.

### A função totiente de Euler

Para $n \ge 1$, $\varphi(n)$ é o número de inteiros de 1 a $n$ que são coprimos com $n$ (ou seja, cujo mdc com $n$ é 1).

Convenção: $\varphi(1) = 1$.

Exemplo: $\varphi(12)$. Os inteiros de 1 a 12 coprimos com 12 são 1, 5, 7 e 11, então

$$
\varphi(12) = 4.
$$

Outros exemplos:

- $\varphi(10) = 4$ (1, 3, 7, 9).
- $\varphi(9) = 6$ (1, 2, 4, 5, 7, 8).
- $\varphi(8) = 4$ (1, 3, 5, 7).

Se $p$ é primo, todos os menores que $p$ são coprimos com $p$, então $\varphi(p) = p - 1$.

### Teorema de Euler

Se $\gcd(a, n) = 1$, então

$$
a^{\varphi(n)} \equiv 1 \pmod n.
$$

### Exemplo passo a passo

Verifique $3^4 \equiv 1 \pmod 8$.

Aqui $n = 8$, $\varphi(8) = 4$, e $\gcd(3, 8) = 1$. Pelo teorema,

$$
3^4 \equiv 1 \pmod 8.
$$

Conferindo: $3^4 = 81 = 10 \cdot 8 + 1$, então $81 \equiv 1 \pmod 8$ ✓.

### Propriedade multiplicativa

$\varphi$ é multiplicativa sobre coprimos: se $\gcd(m, n) = 1$, então

$$
\varphi(mn) = \varphi(m) \cdot \varphi(n).
$$

Exemplo: $\varphi(12) = \varphi(4)\cdot\varphi(3) = 2 \cdot 2 = 4$, conferindo o cálculo direto.

### Aplicação no RSA

O teorema de Euler é a base matemática do RSA: os expoentes público e privado são escolhidos de modo que a decodificação desfaz a cifragem graças a $a^{\varphi(n)} \equiv 1 \pmod n$.

### Erros comuns

- Esquecer a condição $\gcd(a, n) = 1$: o teorema não vale se $a$ e $n$ compartilham fatores.
- Confundir $\varphi(n)$ com o número de primos menores que $n$: $\varphi$ conta coprimos, não primos.
- Achar que $\varphi$ é sempre multiplicativa: só é quando os argumentos são coprimos (ex. $\varphi(4) = 2$, $\varphi(2) = 1$, mas $\varphi(8) = 4 \neq \varphi(4)\cdot\varphi(2) = 2$).
