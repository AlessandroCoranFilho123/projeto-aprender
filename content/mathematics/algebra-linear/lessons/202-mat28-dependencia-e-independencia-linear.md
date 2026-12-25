---
skill: mat28-dependencia-e-independencia-linear
title: "Dependência e independência linear"
---

Uma combinação linear de vetores $\mathbf{v}_1, \dots, \mathbf{v}_n$ é uma expressão da forma $\alpha_1\mathbf{v}_1 + \cdots + \alpha_n\mathbf{v}_n$, onde os $\alpha_i$ são escalares reais. Essa construção aparece o tempo todo na álgebra linear: ela diz como "construir" novos vetores a partir de um conjunto dado. A pergunta central desta lição é: dado um conjunto de vetores, algum deles é redundante, isto é, pode ser obtido a partir dos outros? Se sim, o conjunto é **linearmente dependente**; caso contrário, é **linearmente independente**.

### Definição formal

Seja $S = \{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ um conjunto de vetores de um espaço vetorial $V$ sobre $\mathbb{R}$. Dizemos que $S$ é **linearmente dependente** quando existem escalares $\alpha_1, \dots, \alpha_n \in \mathbb{R}$, **não todos nulos**, tais que

$$
\alpha_1\mathbf{v}_1 + \cdots + \alpha_n\mathbf{v}_n = \mathbf{0}.
$$

Uma combinação linear com pelo menos um coeficiente diferente de zero é chamada de **não trivial**. Portanto: $S$ é dependente se e somente se admite uma combinação linear não trivial que resulta no vetor nulo.

Se a única combinação linear que resulta em $\mathbf{0}$ é a **trivial** ($\alpha_1 = \cdots = \alpha_n = 0$), dizemos que $S$ é **linearmente independente**. A notação $\mathbf{0}$ indica o vetor nulo do espaço, distinto do escalar $0$.

### Caracterizações úteis

Dois fatos equivalentes ajudam a decidir a dependência na prática:

1. **Um vetor é combinação dos outros.** $S$ é dependente se e somente se algum vetor $\mathbf{v}_k$ pode ser escrito como combinação linear dos demais:
   $$
   \mathbf{v}_k = \beta_1\mathbf{v}_1 + \cdots + \beta_{k-1}\mathbf{v}_{k-1} + \beta_{k+1}\mathbf{v}_{k+1} + \cdots + \beta_n\mathbf{v}_n.
   $$
   De fato, basta mover esse termo para o lado esquerdo da equação da definição.

2. **Dois vetores em $\mathbb{R}^2$.** Dois vetores $\mathbf{u}, \mathbf{v} \in \mathbb{R}^2$ são dependentes se e somente se são **colineares**, isto é, se um é múltiplo escalar do outro: $\mathbf{u} = \alpha\mathbf{v}$ (ou $\mathbf{v} = \alpha\mathbf{u}$).

Outras consequências diretas da definição:

- Qualquer conjunto que contenha o vetor nulo é **dependente**: basta escolher o coeficiente do vetor nulo diferente de zero e os demais iguais a zero, obtendo $1\cdot\mathbf{0} + 0\cdot\mathbf{v}_2 + \cdots = \mathbf{0}$ com coeficientes não todos nulos.
- Um conjunto com um único vetor $\mathbf{v} \ne \mathbf{0}$ é **independente**: se $\alpha\mathbf{v} = \mathbf{0}$ com $\mathbf{v} \ne \mathbf{0}$, então $\alpha = 0$.
- Em $\mathbb{R}^n$, qualquer conjunto com **mais de $n$ vetores** é dependente (não é possível ter mais de $n$ vetores linearmente independentes em um espaço de dimensão $n$).
- Para dois vetores em $\mathbb{R}^2$, se a matriz formada por eles tem determinante diferente de zero, então são independentes:
  $$
  \det\begin{pmatrix} a & c \\ b & d \end{pmatrix} = ad - bc \ne 0 \;\Longrightarrow\; (a,b) \text{ e } (c,d) \text{ são independentes.}
  $$

### Exemplo passo a passo

Mostrar que $(2,4)$ e $(1,2)$ são linearmente dependentes em $\mathbb{R}^2$.

Observe que $(2,4) = 2 \cdot (1,2)$. Então podemos escrever

$$
1 \cdot (2,4) + (-2) \cdot (1,2) = (2,4) + (-2, -4) = (0,0).
$$

Os coeficientes $1$ e $-2$ não são todos nulos, e a combinação resulta no vetor nulo. Pela definição, o conjunto $\{(2,4), (1,2)\}$ é **linearmente dependente**. Geometricamente, os vetores são colineares: apontam na mesma direção.

Mostrar que $(1,2)$ e $(3,1)$ são linearmente independentes em $\mathbb{R}^2$.

Sejam $a, b \in \mathbb{R}$ tais que

$$
a\cdot(1,2) + b\cdot(3,1) = (0,0).
$$

Isso gera o sistema:

1. Primeira coordenada: $a + 3b = 0$.
2. Segunda coordenada: $2a + b = 0$.

Da primeira equação, $a = -3b$. Substituindo na segunda:

$$
2(-3b) + b = 0 \;\Longrightarrow\; -6b + b = 0 \;\Longrightarrow\; -5b = 0 \;\Longrightarrow\; b = 0.
$$

Logo $a = -3 \cdot 0 = 0$. A única solução é $a = b = 0$, a combinação trivial. Portanto o conjunto $\{(1,2), (3,1)\}$ é **linearmente independente**. Como check, o determinante é $1\cdot 1 - 2\cdot 3 = 1 - 6 = -5 \ne 0$, o que confirma a independência.

### Erros comuns

- Acreditar que "dependente" significa "todos os vetores são múltiplos uns dos outros": basta **um** vetor ser combinação dos outros para o conjunto ser dependente.
- Esquecer que o vetor nulo torna qualquer conjunto dependente: um único vetor nulo já basta.
- Testar apenas um par de coeficientes: a definição exige mostrar que **não existe** combinação não trivial (ou encontrar uma).
- Confundir colinearidade com "apontar para sentidos opostos apenas": vetores colineares podem ter o mesmo ou sentidos opostos, desde que um seja múltiplo escalar do outro.
- Achar que mais vetores que a dimensão podem ser independentes: em $\mathbb{R}^n$, no máximo $n$ vetores podem ser linearmente independentes.

### Para aprofundar

O próximo skill deste tema é **base e dimensão**, que usa a independência linear para definir o menor conjunto de geradores de um espaço e medir seu tamanho. Depois vêm **transformações lineares** e **núcleo e imagem**, onde a independência das colunas de uma matriz está diretamente ligada à injetividade. Autovalores e autovetores aparecem apenas nos níveis avançados e não são desenvolvidos aqui.
