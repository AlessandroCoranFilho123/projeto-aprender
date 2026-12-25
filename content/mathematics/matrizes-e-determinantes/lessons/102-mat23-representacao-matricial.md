---
skill: mat23-representacao-matricial
title: "Representação matricial"
---

Uma planilha de notas, uma imagem digital ou o mapa de um grafo têm algo em comum: seus dados se organizam naturalmente em linhas e colunas. Uma **matriz** é justamente essa grade de valores, e representar informações em matrizes é o primeiro passo para aplicar álgebra linear sobre elas — somar blocos inteiros, transformar imagens, resolver sistemas e muito mais.

### Linhas como registros, colunas como atributos

Imagine uma turma com 3 estudantes e 2 disciplinas. Cada linha representa um estudante e cada coluna, uma disciplina:

$$
\begin{pmatrix}
8 & 7\\
6 & 9\\
5 & 8
\end{pmatrix}
$$

Lendo a primeira linha, você tira o histórico completo do primeiro estudante (8 na disciplina 1, 7 na disciplina 2). O tamanho desta matriz é 3×2: 3 estudantes (linhas) por 2 disciplinas (colunas), totalizando $3\times2=6$ elementos.

### Outros exemplos de representação

**Imagem em tons de cinza:** cada elemento da matriz é o brilho de um pixel (0 = preto, 255 = branco). Uma imagem 100×100 vira uma matriz com $100\times100=10.000$ elementos.

**Matriz de adjacência de um grafo:** para um grafo com 4 vértices, a matriz 4×4 registra se existe aresta entre cada par de vértices (1 se há aresta, 0 se não há), totalizando $4\times4=16$ posições.

### Por que organizar em matrizes?

Uma vez que os dados estão em forma matricial, você pode aplicar operações sistemáticas sobre blocos inteiros: somar matrizes, multiplicar por escalares, calcular produtos matriciais e transformar dados com eficiência.

### Erros comuns

- Achar que linhas e colunas são intercambiáveis na representação: inverter-as muda o significado dos dados (estudantes × disciplinas ≠ disciplinas × estudantes).
- Esquecer que o tamanho da matriz depende do que cada linha e cada coluna representam.
- Achar que apenas números podem ser representados: a matriz armazena valores, mas as linhas e colunas podem representar pessoas, pixels, vértices ou qualquer entidade.
