---
skill: mat30-equacoes-diofantinas
title: "Equações diofantinas"
---

Uma equação diofantina busca soluções **inteiras**, não quaisquer números reais. Essa restrição simples torna problemas fáceis nos reais difíceis nos inteiros.

No nível intermediário, você deve combinar esse conceito com os anteriores (congruências, mdc), escolher o método adequado e justificar cada passagem.

**Neste tópico:** resolver equações cujas soluções precisam ser números inteiros.

### Equação diofantina linear

A forma mais importante é a linear em duas incógnitas:

$$
ax + by = c,
$$

com $a, b, c$ inteiros dados e se busca $x, y$ inteiros.

### Critério de existência

A equação $ax + by = c$ tem solução inteira **se e somente se** $\operatorname{mdc}(a, b)$ divide $c$.

Exemplo: $3x + 5y = 11$.

$\operatorname{mdc}(3, 5) = 1$, e 1 divide 11, então tem solução. Com $x = 2$:

$$
6 + 5y = 11 \implies 5y = 5 \implies y = 1.
$$

Logo $(2, 1)$ é uma solução: $3 \cdot 2 + 5 \cdot 1 = 6 + 5 = 11$ ✓.

Exemplo sem solução: $2x + 4y = 5$. Aqui $\operatorname{mdc}(2, 4) = 2$, mas 2 não divide 5, então **não há solução inteira**.

### Solução geral

Se $(x_0, y_0)$ é uma solução particular e $g = \operatorname{mdc}(a, b)$, então todas as soluções inteiras são

$$
x = x_0 + \frac{b}{g} \cdot t, \qquad y = y_0 - \frac{a}{g} \cdot t,
$$

para $t$ inteiro. Ou seja: uma solução particular somada às soluções da equação homogênea associada $ax + by = 0$.

### Exemplos não-lineares

Equações diofantinas podem ser não-lineares. O triplo pitagórico $(3, 4, 5)$ satisfaz $x^2 + y^2 = z^2$:

$$
3^2 + 4^2 = 9 + 16 = 25 = 5^2.
$$

Para $x^2 + y^2 = 25$ com $x = 3$:

$$
9 + y^2 = 25 \implies y^2 = 16 \implies y = 4 \text{ (valor positivo)}.
$$

### Erros comuns

- Achar que toda equação linear tem solução inteira: $2x + 4y = 5$ não tem, porque o lado esquerdo é sempre par.
- Esquecer que, com uma solução, há infinitas (somando múltiplos de $b/g$ e $-a/g$).
- Confundir equação diofantina com equação comum: a restrição à integeralidade é o que define o problema.
