---
skill: mat30-divisibilidade
title: "Divisibilidade"
---

A teoria dos números investiga propriedades dos inteiros, e tudo começa por uma ideia simples: quando um número "cabe exato" dentro de outro. Essa noção de divisibilidade é o alicerce de primos, congruências e criptografia.

No nível básico, a prioridade é compreender o significado, reconhecer os elementos envolvidos e resolver casos diretos com segurança.

**Neste tópico:** estudar relações de divisibilidade entre números inteiros.

### O que significa "divide"

Dizemos que um inteiro não nulo $a$ **divide** um inteiro $b$, escrito $a \mid b$, se existe um inteiro $k$ tal que

$$
b = a \cdot k.
$$

Lendo: "$b$ é múltiplo de $a$" ou "$a$ é divisor de $b$". Se nenhum $k$ existe, escreve-se $a \nmid b$.

Por exemplo:

- $7 \mid 42$, pois $42 = 7 \cdot 6$.
- $5 \nmid 23$, pois não há inteiro $k$ com $23 = 5k$.

### Divisão euclidiana

Para inteiros $a$ e $b > 0$, existem um quociente $q$ e um resto $r$ únicos tais que

$$
a = b \cdot q + r, \qquad 0 \le r < b.
$$

O resto $r$ é o que "sobra" ao encaixar $b$ o maior número de vezes possível em $a$.

### MDC e MMC

O **mdc** (máximo divisor comum) de $a$ e $b$ é o maior inteiro positivo que divide ambos. O **mmc** (mínimo múltiplo comum) é o menor inteiro positivo múltiplo de ambos. Para $a, b > 0$ vale a identidade

$$
\operatorname{mdc}(a,b) \cdot \operatorname{mmc}(a,b) = a \cdot b.
$$

Dois números são **coprimos** quando seu mdc é 1.

### Algoritmo de Euclides (exemplo passo a passo)

Para achar $\operatorname{mdc}(56, 24)$, divida sucessivamente e guarde o resto:

1. $56 = 2 \cdot 24 + 8$ → o resto é 8.
2. $24 = 3 \cdot 8 + 0$ → o resto é 0.

Quando o resto vira zero, o último divisor é o mdc. Logo,

$$
\operatorname{mdc}(56, 24) = 8.
$$

Conferindo com o mmc: $\operatorname{mmc}(56, 24) = 56 \cdot 24 / 8 = 168$, e $8 \cdot 168 = 56 \cdot 24 = 1344$ ✓.

### Erros comuns

- Confundir "$a$ divide $b$" com "$b$ divide $a$": $3 \mid 12$ é verdadeiro, mas $12 \mid 3$ é falso.
- Achar que zero divide algum número: $0 \mid b$ não existe para $b \neq 0$ (divisão por zero não é definida).
- Achar que mmc é sempre o produto: $\operatorname{mmc}(4, 6) = 12$, não $24$; só vale o produto quando os números são coprimos.
