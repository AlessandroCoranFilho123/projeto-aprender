---
skill: mat30-fatoracao-em-primos
title: "Fatoração em primos"
---

Todo inteiro maior que 1 pode ser quebrado de forma única em um produto de números primos. Essa é a **fatoração em primos**, a "identidade" de cada número, e depende da noção de primo aprendida antes.

No nível básico, a prioridade é compreender o significado, reconhecer os elementos envolvidos e resolver casos diretos com segurança.

**Neste tópico:** decompor inteiros em produtos de fatores primos.

### Fatoração em primos

Escrever um número como produto de potências de primos:

$$
n = p_1^{e_1} \cdot p_2^{e_2} \cdots p_k^{e_k},
$$

onde cada $p_i$ é primo e $e_i \ge 1$ é a multiplicidade.

Pelo **teorema fundamental da aritmética**, essa fatoração é única, a menos da ordem dos fatores.

Exemplo: fatorar 84.

1. 84 é par: $84 = 2 \cdot 42$.
2. 42 é par: $42 = 2 \cdot 21$, então $84 = 2^2 \cdot 21$.
3. 21 = 3 · 7, ambos primos.

Logo,

$$
84 = 2^2 \cdot 3 \cdot 7.
$$

### Contar divisores pela fatoração

Se $n = p_1^{e_1} \cdots p_k^{e_k}$, o número de divisores positivos de $n$ é

$$
(e_1 + 1)(e_2 + 1)\cdots(e_k + 1).
$$

Exemplo: quantos divisores tem $360 = 2^3 \cdot 3^2 \cdot 5$?

$$
(3+1)(2+1)(1+1) = 4 \cdot 3 \cdot 2 = 24.
$$

### Erros comuns

- Escrever fatores que não são primos: $84 = 2 \times 3 \times 14$ não é fatoração em primos porque 14 é composto.
- Esquecer a multiplicidade: em $120 = 2^3 \cdot 3 \cdot 5$, o primo 2 aparece três vezes.
- Confundir "número de fatores primos" (com repetição) com "número de divisores": $360 = 2^3 \cdot 3^2 \cdot 5$ tem $3+2+1=6$ fatores primos contando multiplicidades, mas 24 divisores.
