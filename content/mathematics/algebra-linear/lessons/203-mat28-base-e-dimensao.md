---
skill: mat28-base-e-dimensao
title: "Base e dimensão"
---

Após saber quando um conjunto de vetores é linearmente independente, surge a próxima pergunta: qual é o menor conjunto capaz de gerar todo um espaço vetorial por combinações lineares? Esse conjunto mínimo e sem redundâncias chama-se **base**, e o número de vetores que ela tem define a **dimensão** do espaço. A base é, portanto, a ferramenta que mede o "tamanho" de um espaço vetorial e permite descrever qualquer vetor dele de forma única por coordenadas.

### O que é uma base

Seja $V$ um espaço vetorial sobre $\mathbb{R}$. Um conjunto $B = \{\mathbf{v}_1, \dots, \mathbf{v}_n\} \subseteq V$ é uma **base** de $V$ quando satisfaz duas condições ao mesmo tempo:

1. **$B$ gera $V$:** todo vetor $\mathbf{v} \in V$ pode ser escrito como combinação linear dos vetores de $B$:
   $$
   \mathbf{v} = \alpha_1\mathbf{v}_1 + \cdots + \alpha_n\mathbf{v}_n
   $$
   para alguns escalares $\alpha_1, \dots, \alpha_n \in \mathbb{R}$.
2. **$B$ é linearmente independente:** a única combinação linear dos vetores de $B$ que resulta no vetor nulo $\mathbf{0}$ é a trivial ($\alpha_1 = \cdots = \alpha_n = 0$).

A independência evita redundância (nenhum vetor da base é combinação dos outros), e a geração garante que nenhum vetor do espaço fica de fora. Juntas, as duas propriedades implicam que **cada vetor de $V$ tem uma representação única** como combinação linear dos vetores da base; os coeficientes $\alpha_i$ são chamados de **coordenadas** do vetor na base $B$.

### Dimensão

Um teorema fundamental da álgebra linear garante que **todas as bases de um mesmo espaço vetorial finito têm o mesmo número de vetores**. Esse número é bem-definido e chama-se **dimensão** de $V$, denotada $\dim(V)$.

Consequências diretas:

- $\dim(\mathbb{R}^n) = n$. A **base canônica** de $\mathbb{R}^n$ é
  $$
  \{\mathbf{e}_1, \dots, \mathbf{e}_n\}, \quad \mathbf{e}_i = (0,\dots,0,1,0,\dots,0),
  $$
  com o $1$ na posição $i$. Em $\mathbb{R}^2$, a base canônica é $\{(1,0), (0,1)\}$.
- O espaço $\mathcal{P}_k$ dos polinômios de grau no máximo $k$ tem dimensão $k+1$, com base $\{1, x, x^2, \dots, x^k\}$.
- O espaço $M_{2\times2}(\mathbb{R})$ das matrizes $2 \times 2$ reais tem dimensão $4$; uma base é formada pelas quatro matrizes com um $1$ em cada posição e zeros nas demais.
- Se $V$ tem dimensão $n$ e $\{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ é um conjunto de $n$ vetores linearmente independentes de $V$, então ele é uma base de $V$.

Como contraexemplo, $\{(1,0), (2,0)\}$ **não** é base de $\mathbb{R}^2$: os vetores são colineares (logo dependentes) e só geram o eixo das abscissas, não todo o plano.

### Exemplo passo a passo

Mostrar que $B = \{(1,1), (1,-1)\}$ é base de $\mathbb{R}^2$.

1. **Independência linear:** formamos a matriz com os vetores como colunas e calculamos o determinante:
   $$
   \det\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = 1\cdot(-1) - 1\cdot 1 = -1 - 1 = -2 \ne 0.
   $$
   Como o determinante é diferente de zero, os vetores são linearmente independentes.
2. **São 2 vetores em $\mathbb{R}^2$:** como $\dim(\mathbb{R}^2) = 2$ e temos 2 vetores independentes, eles formam uma base de $\mathbb{R}^2$.

Portanto $B$ é base de $\mathbb{R}^2$.

Agora encontrar as coordenadas do vetor $(3,5)$ na base $B$. Buscamos escalares $a, b$ tais que

$$
a\cdot(1,1) + b\cdot(1,-1) = (3,5).
$$

Igualando coordenadas, obtemos o sistema:

1. $a + b = 3$ (primeira coordenada).
2. $a - b = 5$ (segunda coordenada).

Somando as duas equações: $(a+b) + (a-b) = 3 + 5$, logo $2a = 8$, então $a = 4$. Substituindo na primeira: $4 + b = 3$, então $b = -1$.

Verificação: $4\cdot(1,1) + (-1)\cdot(1,-1) = (4,4) + (-1,1) = (3,5)$. Conferido.

Assim, as coordenadas de $(3,5)$ na base $B$ são $(4, -1)$, ou seja, $(3,5) = 4\cdot(1,1) - 1\cdot(1,-1)$.

### Erros comuns

- Achar que qualquer conjunto de $n$ vetores em um espaço de dimensão $n$ é base: eles também precisam ser linearmente independentes (ou geradores).
- Esquecer que a base deve gerar **todo** o espaço, não apenas uma parte.
- Confundir coordenadas de um vetor com o próprio vetor: as coordenadas dependem da base escolhida.
- Achar que o conjunto $\{(1,0),(2,0)\}$ gera $\mathbb{R}^2$: ele só gera vetores da forma $(x,0)$.
- Acreditar que duas bases diferentes de um mesmo espaço podem ter números diferentes de vetores: todas as bases de um espaço finito têm a mesma cardinalidade (a dimensão).

### Para aprofundar

O próximo skill deste tema trata de **transformações lineares**, que são funções entre espaços vetoriais que preservam adição e escala; a matriz associada a uma transformação linear é obtida justamente aplicando-a aos vetores de uma base. Depois vem **núcleo e imagem**, ligados à injetividade e à postalagem via o teorema posto-núcleo. Autovalores, autovetores e SVD pertencem aos níveis avançados e não são desenvolvidos aqui.
