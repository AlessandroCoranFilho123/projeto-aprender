---
skill: mat11-funcao-modular
title: "Função modular"
---

O valor absoluto de um número é sua distância até a origem, sem importar o sinal. A **função modular** coloca essa ideia em uma função: $f(x) = |x|$ devolve sempre um resultado não negativo, transformando negativos em positivos e deixando os positivos inalterados. Seu gráfico tem formato de "V" e é um exemplo clássico de função definida por partes (estudada no skill anterior). Este tópico prepara as transformações de gráficos, como o deslocamento do vértice.

### Notação

O módulo de $x$ se escreve $|x|$ e vale:

$$|x| = \begin{cases} x & \text{se } x \geq 0 \\ -x & \text{se } x < 0 \end{cases}$$

Assim, $|-3| = 3$ e $|5| = 5$. Uma propriedade chave é $|-a| = |a|$: opostos estão à mesma distância da origem.

### Gráfico da função modular

O gráfico de $f(x) = |x|$ é um "V" com vértice na origem $(0, 0)$:

- Para $x \geq 0$: $f(x) = x$ (reta subindo para a direita).
- Para $x < 0$: $f(x) = -x$ (reta descendo da esquerda).

O valor mínimo é $|0| = 0$, e a imagem é $[0, +\infty)$.

### Exemplo passo a passo

Seja $f(x) = |x - 2|$. Calcule $f(0)$, $f(2)$ e $f(5)$, e localize o vértice.

1. $f(0) = |0 - 2| = |-2| = 2$.
2. $f(2) = |2 - 2| = |0| = 0$ — aqui o vértice toca o eixo x.
3. $f(5) = |5 - 2| = |3| = 3$.

O "V" encosta no eixo x onde $x - 2 = 0$, ou seja, em $x = 2$: o vértice é $(2, 0)$, o gráfico de $|x|$ deslocado 2 unidades para a direita.

### Erros comuns

- Acreditar que o valor absoluto pode ser negativo: $|x| \geq 0$ sempre.
- Esquecer que $|x - 2| = 0$ ocorre em $x = 2$ (e não em $x = -2$): resolva o que está **dentro** do módulo igual a zero.
- Confundir $|x - 2|$ com $|x| - 2$: são expressões diferentes (uma desloca o vértice, a outra desloca todo o gráfico para baixo).
