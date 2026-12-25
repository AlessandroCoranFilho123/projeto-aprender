---
skill: mat26-dominio-e-imagem-multivariaveis
title: "Domínio e imagem multivariáveis"
---

Depois de entender o que é uma função de duas variáveis, o próximo passo é saber onde ela está definida e quais valores ela pode assumir. O **domínio** é o conjunto dos pares $(x, y)$ de entrada para os quais a expressão faz sentido; a **imagem** é o conjunto dos valores de saída $f(x, y)$.

Esta lição está no nível **básico** do tema Cálculo multivariável. Pressupõe o skill anterior (`mat26-funcoes-de-duas-variaveis`) e prepara o estudo de limites (`mat26-limites-de-varias-variaveis`), que precisa saber a região onde a função é válida.

### Domínio

O domínio de $f(x, y)$ é um subconjunto do plano $\mathbb{R}^2$. As restrições mais comuns são:

- Denominador diferente de zero: para $f(x, y) = \frac{1}{x - y}$, exige-se $x - y \neq 0$, ou seja, $x \neq y$.
- Radicando não negativo: para $f(x, y) = \sqrt{x + y}$, exige-se $x + y \geq 0$.
- Argumento do logaritmo positivo: para $f(x, y) = \ln(x^2 + y^2 - 1)$, exige-se $x^2 + y^2 - 1 > 0$.

**Exemplo.** Encontre o domínio de $f(x, y) = \frac{1}{x - y}$.

A única restrição é o denominador não se anular:

$$
x - y \neq 0 \quad \Longleftrightarrow \quad x \neq y
$$

Portanto, o domínio é todo o plano $\mathbb{R}^2$ exceto a reta $x = y$:

$$
D = \{(x, y) \in \mathbb{R}^2 \mid x \neq y\}
$$

### Imagem

A imagem é o conjunto de todos os valores $f(x, y)$ quando $(x, y)$ percorre o domínio.

**Exemplo.** Imagem de $f(x, y) = x^2 + y^2$.

Como $x^2 \geq 0$ e $y^2 \geq 0$, temos $x^2 + y^2 \geq 0$. Reciprocamente, qualquer número não negativo $c \geq 0$ é atingido (por exemplo, com $x = \sqrt{c}$, $y = 0$). Logo:

$$
\text{Imagem} = [0, \infty) = \{z \in \mathbb{R} \mid z \geq 0\}
$$

### Erros comuns

- Esquecer de excluir os pontos que anulam o denominador (funções racionais).
- Escrever $x + y > 0$ quando o correto é $x + y \geq 0$ (raiz quadrada aceita zero).
- Achar que o domínio de todo polinômio de duas variáveis é "um ponto"; na verdade é todo o plano $\mathbb{R}^2$.
