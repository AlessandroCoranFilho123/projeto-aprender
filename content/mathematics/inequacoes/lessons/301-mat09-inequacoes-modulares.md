---
skill: mat09-inequacoes-modulares
title: "Inequações modulares"
---

Uma **inequação modular** envolve o módulo (valor absoluto) de uma expressão, como $|x| < 5$ ou $|x - 2| \leq 3$. O módulo $|a|$ representa a distância de $a$ até a origem na reta numérica, e é sempre não negativo: $|a| \geq 0$ para todo real $a$. A resolução usa a definição em casos, dividindo o problema conforme a expressão dentro do módulo for positiva ou negativa.

### Notação e regras fundamentais

Para $a > 0$:

- $|x| < a$ é equivalente a $-a < x < a$ (distância menor que $a$: dentro do intervalo entre $-a$ e $a$).
- $|x| \leq a$ é equivalente a $-a \leq x \leq a$.
- $|x| > a$ é equivalente a $x < -a$ ou $x > a$ (distância maior que $a$: nos extremos da reta).
- $|x| \geq a$ é equivalente a $x \leq -a$ ou $x \geq a$.

Para uma expressão geral $|x - c|$, o ponto $c$ é o "centro" da distância:

- $|x - c| < a$ significa $c - a < x < c + a$.

### Exemplo passo a passo

Resolva $|x - 2| \leq 1$.

Pela regra do módulo:

$$
-1 \leq x - 2 \leq 1
$$

Some 2 em toda a cadeia:

$$
-1 + 2 \leq x - 2 + 2 \leq 1 + 1 \quad\Rightarrow\quad 1 \leq x \leq 3
$$

Solução: o intervalo $[1, 3]$. Geometricamente, são os pontos cuja distância até 2 é no máximo 1.

Outro exemplo: resolva $|x + 1| > 2$.

$$
x + 1 < -2 \quad\text{ou}\quad x + 1 > 2
$$

Resolvendo cada ramo:

$$
x < -3 \quad\text{ou}\quad x > 1
$$

Solução: $(-\infty, -3) \cup (1, +\infty)$.

### Erros comuns

- Esquecer que $|x| \geq 0$ sempre: uma inequação como $|x| < -3$ não tem solução.
- Confundir os dois ramos de $|x| > a$: a solução são os valores "fora" de $[-a, a]$, não o intervalo entre $-a$ e $a$.
- Esquecer de tratar o centro $c$ em $|x - c|$: o ponto de referência não é sempre 0.

### Conexão com o próximo skill

A análise por casos do módulo prepara para inequações **exponenciais e logarítmicas**, onde a base da potência (maior que 1 ou entre 0 e 1) determina se o sentido da desigualdade se preserva ou se inverte.
