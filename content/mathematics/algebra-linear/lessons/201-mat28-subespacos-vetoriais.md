---
skill: mat28-subespacos-vetoriais
title: "Subespaços vetoriais"
---

Um espaço vetorial é um conjunto de vetores fechado sob adição e multiplicação por escalar, que contém o vetor nulo. Muitas vezes um subconjunto de um espaço vetorial herda essas mesmas operações e, por si só, já é um espaço vetorial. Quando isso acontece, chamamos esse subconjunto de **subespaço vetorial**. A ideia central é: em vez de verificar todos os axiomas de um espaço vetorial, basta confirmar três condições — contém o nulo, é fechado sob soma e é fechado por escala.

### O que é um subespaço

Seja $V$ um espaço vetorial sobre $\mathbb{R}$ e seja $W \subseteq V$ um subconjunto. Dizemos que $W$ é um **subespaço vetorial** de $V$ quando:

1. o vetor nulo $\mathbf{0} \in V$ pertence a $W$;
2. $W$ é fechado sob adição: se $\mathbf{u}, \mathbf{v} \in W$, então $\mathbf{u} + \mathbf{v} \in W$;
3. $W$ é fechado sob multiplicação por escalar: se $\mathbf{u} \in W$ e $\alpha \in \mathbb{R}$, então $\alpha\mathbf{u} \in W$.

Essas três condições são suficientes porque as demais propriedades (associatividade, comutatividade, elemento neutro aditivo etc.) são herdadas de $V$ automaticamente. A notação $\mathbf{0}$ destaca que estamos falando do vetor nulo, não do número escalar $0$.

### Exemplos concretos

**Reta pela origem em $\mathbb{R}^2$.** Seja $W = \{(x, 0) : x \in \mathbb{R}\}$, o eixo das abscissas.

- O vetor nulo $(0,0)$ pertence a $W$ (escolha $x = 0$).
- Se $(x_1, 0), (x_2, 0) \in W$, então $(x_1, 0) + (x_2, 0) = (x_1 + x_2, 0) \in W$.
- Se $(x, 0) \in W$ e $\alpha \in \mathbb{R}$, então $\alpha(x, 0) = (\alpha x, 0) \in W$.

Logo, $W$ é subespaço de $\mathbb{R}^2$.

**Reta que não passa pela origem.** Seja $W = \{(x, 1) : x \in \mathbb{R}\}$. O vetor nulo $(0,0)$ não pertence a $W$, pois todo vetor de $W$ tem segunda coordenada igual a $1$. Logo $W$ não é subespaço. É um exemplo de conjunto que "parece" uma reta, mas não é subespaço por não conter a origem.

**Plano $xy$ em $\mathbb{R}^3$.** Seja $W = \{(x, y, 0) : x, y \in \mathbb{R}\}$.

- $(0,0,0) \in W$ (escolha $x = y = 0$).
- $(x_1, y_1, 0) + (x_2, y_2, 0) = (x_1+x_2, y_1+y_2, 0) \in W$.
- $\alpha(x, y, 0) = (\alpha x, \alpha y, 0) \in W$.

Logo $W$ é subespaço de $\mathbb{R}^3$.

**Núcleo de um sistema homogêneo.** Seja $A$ uma matriz $m \times n$ e $W = \{\mathbf{x} \in \mathbb{R}^n : A\mathbf{x} = \mathbf{0}\}$, o conjunto de soluções de $A\mathbf{x} = \mathbf{0}$ (o núcleo de $A$).

- $A\mathbf{0} = \mathbf{0}$, então $\mathbf{0} \in W$.
- Se $A\mathbf{u} = \mathbf{0}$ e $A\mathbf{v} = \mathbf{0}$, então $A(\mathbf{u}+\mathbf{v}) = A\mathbf{u} + A\mathbf{v} = \mathbf{0} + \mathbf{0} = \mathbf{0}$, logo $\mathbf{u}+\mathbf{v} \in W$.
- Se $A\mathbf{u} = \mathbf{0}$ e $\alpha \in \mathbb{R}$, então $A(\alpha\mathbf{u}) = \alpha(A\mathbf{u}) = \alpha\mathbf{0} = \mathbf{0}$, logo $\alpha\mathbf{u} \in W$.

Portanto o núcleo de uma matriz é sempre um subespaço.

### Interseção e união de subespaços

Se $W_1$ e $W_2$ são subespaços de $V$, então a interseção $W_1 \cap W_2$ também é subespaço: o nulo está em ambos; a soma de dois vetores da interseção está em ambos (pois cada um é fechado); e o mesmo vale para escala.

Já a **união** $W_1 \cup W_2$, em geral, **não** é subespaço. Por exemplo, em $\mathbb{R}^2$, seja $W_1 = \{(x, 0) : x \in \mathbb{R}\}$ e $W_2 = \{(0, y) : y \in \mathbb{R}\}$. Os vetores $(1, 0) \in W_1$ e $(0, 1) \in W_2$ estão na união, mas sua soma $(1, 1)$ não pertence nem a $W_1$ nem a $W_2$, logo não está na união. A união fecha sob soma apenas em casos especiais (quando um subespaço contém o outro).

### Exemplo passo a passo

Mostrar que $W = \{(x, 0) : x \in \mathbb{R}\}$ é subespaço de $\mathbb{R}^2$.

1. **Contém o nulo:** para $x = 0$, temos $(0, 0) \in W$.
2. **Fechado sob soma:** seja $(x_1, 0), (x_2, 0) \in W$. Então $(x_1, 0) + (x_2, 0) = (x_1 + x_2, 0)$, que está em $W$ pois $x_1 + x_2$ é um número real.
3. **Fechado sob escala:** seja $(x, 0) \in W$ e $\alpha \in \mathbb{R}$. Então $\alpha(x, 0) = (\alpha x, 0)$, que está em $W$ pois $\alpha x$ é um número real.

Como as três condições são satisfeitas, $W$ é subespaço de $\mathbb{R}^2$.

Mostrar que $W = \{(x, y) : x \ge 0\}$ **não** é subespaço de $\mathbb{R}^2$.

O vetor $(1, 0)$ pertence a $W$ porque $1 \ge 0$. Escolha o escalar $\alpha = -1$. Então $-1 \cdot (1, 0) = (-1, 0)$. Como $-1 < 0$, o vetor $(-1, 0)$ não pertence a $W$. Portanto $W$ não é fechado sob multiplicação por escalar (escalares negativos saem do conjunto), logo não é subespaço de $\mathbb{R}^2$.

### Erros comuns

- Esquecer de verificar que o vetor nulo pertence ao conjunto: sem o nulo, não pode ser subespaço.
- Testar fechamento com apenas um exemplo numérico: a prova deve valer para **qualquer** vetor do conjunto e **qualquer** escalar real.
- Achar que qualquer reta no plano é subespaço: apenas retas que passam pela origem são subespaços de $\mathbb{R}^2$.
- Acreditar que a união de dois subespaços é sempre subespaço: geralmente não é (exceto quando um contém o outro).
- Confundir o vetor nulo $\mathbf{0}$ com o número escalar $0$.

### Para aprofundar

O próximo skill deste tema trata de **dependência e independência linear**, que permite escolher conjuntos mínimos de geradores de um subespaço. Depois vem **base e dimensão**, que mede o "tamanho" de um subespaço pelo número de vetores de uma base. Esses conceitos são pré-requisito para entender autovalores e autovetores nos níveis avançados.
