---
skill: mat20-teorema-binomial
title: "Teorema binomial"
---

O **teorema binomial** desenvolve potências de um binômio $(a+b)^n$ como uma soma cujos coeficientes são os coeficientes binomiais. Cada termo tem a forma $\binom{n}{k} a^{n-k} b^k$ e há exatamente $n+1$ termos.

Neste nível avançado, você deve enunciar o teorema, identificar o termo geral e calcular coeficientes de termos específicos.

### Notação

$$
(a+b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{\,n-k} b^k
$$

O **termo geral** (o termo que contém $b^k$) é:

$$
\binom{n}{k} a^{\,n-k} b^k
$$

A expansão tem $n+1$ termos, correspondentes a $k = 0, 1, \dots, n$.

### Exemplo passo a passo

Qual é o coeficiente de $a^3 b^2$ na expansão de $(a+b)^5$?

1. Aqui $n = 5$ e queremos o termo com $b^2$, então $k = 2$.
2. O termo geral é $\binom{5}{k} a^{5-k} b^k$. Com $k = 2$:

$$
\binom{5}{2} a^{3} b^{2} = \frac{5!}{2! \, 3!} a^3 b^2 = 10 \, a^3 b^2
$$

O coeficiente de $a^3 b^2$ é **10**.

Como verificação, a expansão completa de $(a+b)^5$ começa com coeficientes $1, 5, 10, 10, 5, 1$ — o termo do meio ($a^3 b^2$) tem coeficiente 10, coerente com o triângulo de Pascal.

### Erros comuns

- **Achar que $(a+b)^2 = a^2 + b^2$.** Faltaria o termo do meio $2ab$: $(a+b)^2 = a^2 + 2ab + b^2$.
- **Trocar os expoentes de $a$ e $b$.** No termo $\binom{n}{k} a^{n-k} b^k$, o expoente de $b$ é $k$ e o de $a$ é $n-k$ (somam $n$).

---

Este tópico pertence ao tema **Análise combinatória — contagem e possibilidades** e está no nível **avançado**.
