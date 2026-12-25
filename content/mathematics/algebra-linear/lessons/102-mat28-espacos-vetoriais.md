---
skill: mat28-espacos-vetoriais
title: "Espaços vetoriais"
---

Um **espaço vetorial** é um conjunto de objetos chamados vetores, equipado com duas operações — adição de vetores e multiplicação de um vetor por um escalar — que obedecem a um conjunto de regras chamado axiomas. A ideia é capturar, de forma abstrata, o que faz com que conjuntos como $\mathbb{R}^2$ e $\mathbb{R}^3$ se comportem de modo parecido quando somamos elementos e multiplicamos por números.

Nesta lição você vai ver a definição de espaço vetorial, o exemplo principal $\mathbb{R}^n$, o vetor nulo, o inverso aditivo e por que $\mathbb{N}^2$ não é um espaço vetorial.

### O que é um espaço vetorial

Seja $V$ um conjunto de vetores e seja $\mathbb{R}$ o conjunto dos escalares (números reais). Dizemos que $V$ é um **espaço vetorial sobre $\mathbb{R}$** quando, para quaisquer $u, v, w \in V$ e quaisquer escalares $\alpha, \beta \in \mathbb{R}$, valem as seguintes regras:

**Adição:**
1. $u + v \in V$ (fechamento pela adição).
2. $u + v = v + u$ (comutatividade).
3. $(u + v) + w = u + (v + w)$ (associatividade).
4. Existe um **vetor nulo** $0 \in V$ tal que $u + 0 = u$.
5. Para cada $u \in V$, existe um **inverso aditivo** $-u \in V$ tal que $u + (-u) = 0$.

**Multiplicação por escalar:**
6. $\alpha \cdot u \in V$ (fechamento pela multiplicação escalar).
7. $(\alpha + \beta) \cdot u = \alpha \cdot u + \beta \cdot u$.
8. $\alpha \cdot (u + v) = \alpha \cdot u + \alpha \cdot v$.
9. $(\alpha\beta) \cdot u = \alpha \cdot (\beta \cdot u)$.
10. $1 \cdot u = u$.

Se falta qualquer uma dessas regras, o conjunto não é um espaço vetorial.

### Exemplo: $\mathbb{R}^n$

O conjunto $\mathbb{R}^n$ de todas as $n$-tuplas de números reais é o exemplo principal de espaço vetorial. A adição e a multiplicação por escalar são feitas **componente a componente**:

$$
u + v = (u_1 + v_1,\; \dots,\; u_n + v_n), \qquad
\alpha \cdot u = (\alpha u_1,\; \dots,\; \alpha u_n)
$$

O vetor nulo é $0 = (0,\; \dots,\; 0)$ e o inverso aditivo de $u = (u_1,\; \dots,\; u_n)$ é $-u = (-u_1,\; \dots,\; -u_n)$.

### Vetor nulo e inverso aditivo

O **vetor nulo** é o elemento neutro da adição: somá-lo a qualquer vetor não altera esse vetor. Em $\mathbb{R}^2$, o vetor nulo é $0 = (0,0)$.

O **inverso aditivo** de um vetor $u$ é o vetor $-u$ que, somado a $u$, resulta no vetor nulo. Em componentes, basta trocar o sinal de cada componente: se $u = (u_1, u_2)$, então $-u = (-u_1, -u_2)$.

### Por que $\mathbb{N}^2$ não é espaço vetorial

O conjunto $\mathbb{N}^2 = \{(x, y) \mid x, y \in \mathbb{N}\}$ de pares de números naturais não é espaço vetorial porque quebra dois requisitos essenciais:

- **Não tem inverso aditivo dentro do conjunto:** o vetor $(1,1)$ está em $\mathbb{N}^2$, mas seu inverso seria $(-1,-1)$, que não é um par de naturais.
- **Não é fechado pela multiplicação por escalar:** multiplicar $(1,1)$ por um escalar negativo, como $-2$, dá $(-2,-2)$, que não está em $\mathbb{N}^2$.

Sem inversos aditivos e sem fechamento por escalar, $\mathbb{N}^2$ não satisfaz os axiomas de espaço vetorial.

### Exemplo passo a passo

**1. Verificar que $\mathbb{R}^2$ é um espaço vetorial.**

A adição é componente a componente e o escalar multiplica cada componente. Tome $u = (1,2)$, $v = (3,4)$ e $\alpha = 2$:

$$
u + v = (1+3,\; 2+4) = (4,6) \in \mathbb{R}^2
$$

$$
\alpha \cdot u = 2 \cdot (1,2) = (2\cdot 1,\; 2\cdot 2) = (2,4) \in \mathbb{R}^2
$$

O vetor nulo $(0,0)$ está em $\mathbb{R}^2$, e o inverso de $(1,2)$ é $(-1,-2)$, também em $\mathbb{R}^2$. Todas as operações permanecem dentro de $\mathbb{R}^2$, então $\mathbb{R}^2$ é espaço vetorial.

**2. Mostrar que $\mathbb{N}^2$ não é espaço vetorial.**

O vetor $(1,1)$ pertence a $\mathbb{N}^2$, pois $1$ é natural. Seu inverso aditivo seria $(-1,-1)$, mas $-1$ não é natural, então $(-1,-1) \notin \mathbb{N}^2$. Como falta o inverso aditivo, $\mathbb{N}^2$ não é um espaço vetorial. O mesmo acontece com o escalar $-1$: $(-1)\cdot(1,1) = (-1,-1) \notin \mathbb{N}^2$.

### Erros comuns

- Acreditar que qualquer conjunto de vetores é espaço vetorial: é preciso verificar todos os axiomas.
- Esquecer o vetor nulo: um espaço vetorial sempre tem o vetor nulo $(0,\; \dots,\; 0)$.
- Confundir inverso aditivo com oposto de um escalar: o inverso de $u$ é o vetor $-u$ tal que $u + (-u) = 0$, não apenas "trocar o sinal do escalar".
- Achar que $\mathbb{N}^2$ é espaço vetorial: naturais não aceitam inversos aditivos nem escalares negativos.
- Tentar subtrair componentes e esperar ficar em $\mathbb{N}^2$: $(1,1) - (2,2) = (-1,-1)$ já saiu do conjunto.

### Para aprofundar

Na página do tema Álgebra linear — espaços vetoriais e transformações há exercícios para decidir se um conjunto é ou não espaço vetorial: tente verificar os axiomas para $\mathbb{R}^3$, para o conjunto dos polinômios de grau menor ou igual a 2 e para o conjunto dos vetores com componentes não negativos antes de avançar para subspaços e bases.
