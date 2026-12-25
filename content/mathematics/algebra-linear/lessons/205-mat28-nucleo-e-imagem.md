---
skill: mat28-nucleo-e-imagem
title: "Núcleo e imagem"
---

Uma transformação linear $T : V \to W$ associa a cada vetor do domínio um vetor do contradomínio. Dois conjuntos naturais surgem dessa associação: os vetores que são "enviados para zero" e os vetores que podem aparecer como resultado. Eles chamam-se **núcleo** e **imagem** de $T$, respectivamente, e são subespaços (do domínio e do contradomínio). A relação entre os tamanhos desses dois espaços é dada pelo teorema posto-núcleo, que também caracteriza quando uma transformação é injetiva.

### Núcleo

Seja $T : V \to W$ uma transformação linear. O **núcleo** de $T$, denotado $\ker(T)$, é o conjunto de todos os vetores do domínio que $T$ envia para o vetor nulo do contradomínio:

$$
\ker(T) = \{ \mathbf{v} \in V : T(\mathbf{v}) = \mathbf{0}_W \}.
$$

O núcleo é sempre um **subespaço de $V$**: contém o nulo (pois $T(\mathbf{0}_V) = \mathbf{0}_W$), é fechado sob soma (se $T(\mathbf{u}) = \mathbf{0}$ e $T(\mathbf{v}) = \mathbf{0}$, então $T(\mathbf{u}+\mathbf{v}) = \mathbf{0}+\mathbf{0} = \mathbf{0}$) e fechado por escala (se $T(\mathbf{v}) = \mathbf{0}$, então $T(\alpha\mathbf{v}) = \alpha\mathbf{0} = \mathbf{0}$). A notação $\mathbf{0}_V$ e $\mathbf{0}_W$ distingue o vetor nulo de cada espaço.

### Imagem

A **imagem** de $T$, denotada $\operatorname{Im}(T)$, é o conjunto de todos os vetores de $W$ que são imagem de algum vetor de $V$:

$$
\operatorname{Im}(T) = \{ T(\mathbf{v}) : \mathbf{v} \in V \} = \{ \mathbf{w} \in W : \exists \mathbf{v} \in V,\; T(\mathbf{v}) = \mathbf{w} \}.
$$

A imagem é sempre um **subespaço de $W$** (contradomínio): contém o nulo, é fechada sob soma e escala, pois essas propriedades valem para $T$ e para $W$.

### Teorema posto-núcleo e injetividade

O **teorema posto-núcleo** relaciona as dimensões do núcleo, da imagem e do domínio:

$$
\dim\big(\ker(T)\big) + \dim\big(\operatorname{Im}(T)\big) = \dim(V).
$$

Aqui $\dim(\operatorname{Im}(T))$ é chamado de **posto** (ou rank) de $T$, e $\dim(\ker(T))$ é a **nulidade** de $T$. O teorema diz que, quanto maior o conjunto de vetores anulados pela transformação, menor o espaço de resultados possíveis, e vice-versa, com a soma fixa igual à dimensão do domínio.

Uma consequência importante é a caracterização da injetividade:

$$
T \text{ é injetiva} \;\Longleftrightarrow\; \ker(T) = \{ \mathbf{0} \}.
$$

Ou seja, $T$ é injetiva exatamente quando o único vetor enviado para o zero é o próprio zero.

### Exemplos

**Núcleo de dimensão 1.** Seja $T(x,y) = x - y$ de $\mathbb{R}^2$ para $\mathbb{R}$. O núcleo é o conjunto de pares $(x,y)$ tais que $x - y = 0$, isto é, a reta $x = y$. Os vetores têm a forma $(t,t) = t\cdot(1,1)$, então o núcleo tem base $\{(1,1)\}$ e dimensão $1$. Como $\dim(\mathbb{R}^2) = 2$, a imagem tem dimensão $2 - 1 = 1$, ou seja, a imagem é todo $\mathbb{R}$.

**Da imagem para o núcleo.** Seja $T : \mathbb{R}^3 \to \mathbb{R}^2$ com imagem de dimensão $2$. Pelo teorema posto-núcleo, $\dim(\ker(T)) = \dim(\mathbb{R}^3) - \dim(\operatorname{Im}(T)) = 3 - 2 = 1$. Então o núcleo é uma reta pela origem em $\mathbb{R}^3$.

### Exemplo passo a passo

Seja $T(x,y) = x - y$, de $\mathbb{R}^2$ para $\mathbb{R}$. Determine o núcleo, a imagem e verifique o teorema posto-núcleo.

**1. Núcleo.** Resolva $T(x,y) = 0$:

$$
x - y = 0 \;\Longrightarrow\; x = y.
$$

Os vetores do núcleo são $(t,t)$ para $t \in \mathbb{R}$, e podem ser escritos como

$$
(t,t) = t\cdot(1,1).
$$

Logo o núcleo é gerado por $(1,1)$, que é um único vetor não nulo, portanto linearmente independente. Base do núcleo: $\{(1,1)\}$, e $\dim(\ker(T)) = 1$.

**2. Imagem.** Mostre que a imagem é todo $\mathbb{R}$. Seja $r \in \mathbb{R}$ qualquer. Escolha $\mathbf{v} = (r, 0)$. Então

$$
T(r,0) = r - 0 = r.
$$

Como todo número real $r$ é atingido, $\operatorname{Im}(T) = \mathbb{R}$, que tem dimensão $1$. Então $\dim(\operatorname{Im}(T)) = 1$.

**3. Verificação do teorema posto-núcleo.**

$$
\dim(\ker(T)) + \dim(\operatorname{Im}(T)) = 1 + 1 = 2 = \dim(\mathbb{R}^2) \quad \checkmark
$$

O teorema é satisfeito. Além disso, como o núcleo não é trivial (contém vetores além de $(0,0)$, por exemplo $(1,1)$), a transformação $T$ não é injetiva.

### Erros comuns

- Achar que o núcleo é apenas o vetor nulo por definição: o núcleo **sempre** contém o nulo, mas pode conter muitos outros vetores.
- Confundir imagem com contradomínio: a imagem é o conjunto dos valores **efetivamente atingidos**, que pode ser menor que o contradomínio.
- Esquecer que o teorema posto-núcleo usa a dimensão do **domínio**, e não do contradomínio.
- Acreditar que toda transformação linear é injetiva: injetividade vale somente quando o núcleo é trivial.
- Testar linearidade de $T$ apenas em um exemplo numérico: as propriedades devem valer para **todos** os vetores e escalares.

### Para aprofundar

O próximo skill deste tema (nível avançado) trata de **autovalores e autovetores**, que usam o núcleo para descrever direções preservadas por uma transformação ($T(\mathbf{v}) = \lambda\mathbf{v}$ significa $\mathbf{v} \in \ker(T - \lambda I)$). Outros tópicos avançados como diagonalização e SVD não são desenvolvidos aqui.
