---
skill: mat28-transformacoes-lineares
title: "Transformações lineares"
---

Uma transformação linear é uma função entre espaços vetoriais que "respeita" as operações do espaço: soma de vetores e multiplicação por escalar. Elas são o objeto central da álgebra linear porque modelam fenômenos como rotações, reflexos e projeções, e porque toda transformação linear entre espaços finitos pode ser representada por uma matriz. Esta lição define o que significa ser linear, mostra exemplos e contraexemplos, e explica como uma transformação é completamente determinada pelos valores que assume em uma base.

### Definição

Seja $V$ e $W$ espaços vetoriais sobre $\mathbb{R}$. Uma função $T : V \to W$ é uma **transformação linear** quando, para todo $\mathbf{u}, \mathbf{v} \in V$ e todo escalar $\alpha \in \mathbb{R}$, vale:

$$
T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}) \qquad\text{(aditividade)}
$$

$$
T(\alpha\mathbf{v}) = \alpha\,T(\mathbf{v}) \qquad\text{(homogeneidade)}
$$

Essas duas condições podem ser escritas em uma só: $T(\alpha\mathbf{u} + \beta\mathbf{v}) = \alpha T(\mathbf{u}) + \beta T(\mathbf{v})$ para todo $\alpha, \beta \in \mathbb{R}$.

Uma consequência imediata é que uma transformação linear preserva a origem:

$$
T(\mathbf{0}) = T(\mathbf{0} + \mathbf{0}) = T(\mathbf{0}) + T(\mathbf{0}) \;\Longrightarrow\; T(\mathbf{0}) = \mathbf{0}.
$$

A notação $\mathbf{0}$ indica o vetor nulo de cada espaço (domínio e contradomínio), que pode ser o mesmo símbolo mas viver em espaços diferentes.

### Exemplos lineares e não lineares

**Rotações, reflexos e projeções são lineares.** Por exemplo, a projeção sobre o eixo $x$ em $\mathbb{R}^2$, dada por $T(x,y) = (x, 0)$, é linear: a soma de duas projeções é a projeção da soma, e escalar antes ou depois de projetar dá o mesmo resultado.

**Translação não é linear.** Seja $T(x,y) = (x+1, y)$. Então $T(0,0) = (1,0) \ne (0,0)$, o que viola a preservação da origem. Logo $T$ não é uma transformação linear. Translações "deslocam" o espaço e não podem ser escritas como uma transformação linear pura em $\mathbb{R}^2$ (precisariam de coordenadas homogêneas para serem representadas por matrizes).

**Função quadrática não é linear.** Seja $T(x,y) = (x^2, y)$. Tome $\mathbf{v} = (1,0)$ e $\alpha = 2$: $T(2\cdot(1,0)) = T(2,0) = (4,0)$, enquanto $2\cdot T(1,0) = 2\cdot(1,0) = (2,0)$. Como $(4,0) \ne (2,0)$, a homogeneidade falha. Logo não é linear.

### Determinada por uma base e matriz associada

Uma transformação linear $T : \mathbb{R}^n \to \mathbb{R}^m$ é completamente determinada pelas imagens dos vetores da base canônica $\mathbf{e}_1, \dots, \mathbf{e}_n$: para qualquer $\mathbf{v} = (v_1, \dots, v_n)$,

$$
T(\mathbf{v}) = T(v_1\mathbf{e}_1 + \cdots + v_n\mathbf{e}_n) = v_1 T(\mathbf{e}_1) + \cdots + v_n T(\mathbf{e}_n).
$$

Se $A$ é a matriz $m \times n$ cuja coluna $j$ é $T(\mathbf{e}_j)$, então $T(\mathbf{v}) = A\mathbf{v}$ para todo $\mathbf{v} \in \mathbb{R}^n$. Chamamos $A$ de **matriz associada** a $T$.

### Exemplo passo a passo

Seja $T(x,y) = (2x, 3y)$. Calcule $T(1,2)$ e verifique a linearidade.

**Cálculo de $T(1,2)$:**
$$
T(1,2) = (2\cdot 1, 3\cdot 2) = (2, 6).
$$

**Verificação da aditividade.** Sejam $(x_1, y_1), (x_2, y_2) \in \mathbb{R}^2$. Então

$$
\begin{aligned}
T\big((x_1,y_1) + (x_2,y_2)\big) &= T(x_1+x_2,\; y_1+y_2)\\
&= \big(2(x_1+x_2),\; 3(y_1+y_2)\big)\\
&= (2x_1 + 2x_2,\; 3y_1 + 3y_2)\\
&= (2x_1, 3y_1) + (2x_2, 3y_2)\\
&= T(x_1,y_1) + T(x_2,y_2) \quad \checkmark
\end{aligned}
$$

**Verificação da homogeneidade.** Seja $\alpha \in \mathbb{R}$:

$$
\begin{aligned}
T(\alpha(x,y)) &= T(\alpha x, \alpha y)\\
&= (2\alpha x,\; 3\alpha y)\\
&= \alpha(2x,\; 3y)\\
&= \alpha\,T(x,y) \quad \checkmark
\end{aligned}
$$

Como ambas as propriedades valem, $T(x,y) = (2x,3y)$ é uma transformação linear. Sua matriz associada, usando a base canônica, é
$$
\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix},
$$
pois $T(1,0) = (2,0)$ e $T(0,1) = (0,3)$.

**Contraexemplo: $T(x,y) = (x+1, y)$ não é linear.**

Apenas calcule a imagem da origem:

$$
T(0,0) = (0+1,\; 0) = (1,0) \ne (0,0).
$$

Como $T(\mathbf{0}) \ne \mathbf{0}$, a transformação não preserva a origem e, portanto, não é uma transformação linear.

### Erros comuns

- Achar que toda função com fórmula "parecida com linear" é linear: $T(x,y) = (x^2, y)$ e $T(x,y) = (x+1, y)$ não são lineares.
- Esquecer de verificar ambas as propriedades (aditividade e homogeneidade); uma delas sozinha não basta.
- Achar que toda transformação linear é uma rotação: projeções, por exemplo, são lineares mas não são bijetivas.
- Confundir a matriz associada com a transformação em si: a matriz depende da base escolhida (aqui usamos a base canônica).
- Acreditar que $T(\mathbf{0}) = \mathbf{0}$ é suficiente para linearidade: é necessário, mas não é suficiente.

### Para aprofundar

O próximo skill deste tema é **núcleo e imagem**, que descreve os vetores enviados a zero e os resultados possíveis de uma transformação linear, e está ligado à injetividade pelo teorema posto-núcleo. Depois vêm conteúdos avançados (autovalores, autovetores, diagonalização, SVD), que não são desenvolvidos neste nível intermediário.
