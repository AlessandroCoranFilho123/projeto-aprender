---
skill: mat09-inequacoes-de-segundo-grau
title: "Inequações de segundo grau"
---

Uma **inequação de segundo grau** tem a forma $ax^2 + bx + c < 0$ (ou $> 0$, $\leq 0$, $\geq 0$). O lado esquerdo é um polinômio de grau 2, cujo gráfico é uma **parábola**. A solução não é um único ponto, mas o conjunto de valores de $x$ para os quais a parábola fica acima ou abaixo do eixo $x$. Para encontrá-lo, usamos as **raízes** da equação associada $ax^2 + bx + c = 0$ e a **concavidade** da parábola.

### Notação e método de resolução

Dada $ax^2 + bx + c \mathrel{\square} 0$ (com $\square$ sendo $<$, $>$, $\leq$ ou $\geq$):

1. Resolva a equação associada $ax^2 + bx + c = 0$ para encontrar as raízes $r_1$ e $r_2$ (supondo $r_1 < r_2$).
2. Observe o sinal de $a$ (coeficiente líder):
   - Se $a > 0$, a parábola abre para **cima** (concava para cima): fica negativa **entre** as raízes e positiva fora delas.
   - Se $a < 0$, a parábola abre para **baixo**: fica positiva **entre** as raízes e negativa fora delas.
3. Escolha o intervalo de acordo com a desigualdade desejada.

### Exemplo passo a passo

Resolva $x^2 - x - 6 < 0$.

1. Encontre as raízes de $x^2 - x - 6 = 0$:

$$
x^2 - x - 6 = (x - 3)(x + 2) = 0
$$

Raízes: $x = 3$ e $x = -2$.

2. O coeficiente de $x^2$ é $1 > 0$, então a parábola abre para **cima**. Fica negativa (abaixo do eixo) **entre** as raízes.

3. A desigualdade é $< 0$, então a solução é o intervalo aberto entre as raízes:

$$
-2 < x < 3
$$

Intervalo: $(-2, 3)$.

Outro exemplo: resolva $x^2 - 4 \geq 0$.

1. Raízes de $x^2 - 4 = 0$: $x = 2$ e $x = -2$.
2. Coeficiente de $x^2$ é positivo → concava para cima, negativa entre as raízes, positiva fora.
3. Queremos $\geq 0$, então a solução é "fora" das raízes, incluindo-as:

$$
x \leq -2 \quad\text{ou}\quad x \geq 2
$$

Intervalo: $(-\infty, -2] \cup [2, +\infty)$.

### Erros comuns

- Escolher o lado errado das raízes: com $a > 0$ e desigualdade $< 0$, a solução fica **entre** as raízes, não fora.
- Esquecer que a concavidade depende do sinal de $a$: se $a < 0$, tudo se inverte.
- Confundir estrito com não estrito: com $<$ ou $>$, as raízes ficam de fora (parênteses); com $\leq$ ou $\geq$, entram (colchetes).

### Conexão com o próximo skill

Após dominar inequações individuais de segundo grau, o passo seguinte é resolver **sistemas** de inequações, onde várias desigualdades devem valer ao mesmo tempo e a solução é a interseção dos respectivos conjuntos.
