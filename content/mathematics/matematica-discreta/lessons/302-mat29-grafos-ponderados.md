---
skill: mat29-grafos-ponderados
title: "Grafos ponderados"
---

Um **grafo ponderado** é um grafo em que cada aresta recebe um número (peso) representando custo, distância, capacidade ou latência da ligação entre dois vértices. Modela redes rodoviárias, redes de fibra ótica, circuitos e qualquer problema em que "nem toda ligação custa o mesmo".

### Notação

- Grafo ponderado $G = (V, E, w)$: $V$ vértices, $E$ arestas, e função peso $w: E \to \mathbb{R}$ (geralmente $w(e) \ge 0$).
- Peso de um caminho: soma dos pesos das arestas que o compõem.
- Árvore geradora mínima (AGM): árvore que conecta todos os vértices minimizando a soma dos pesos das arestas escolhidas.

### Algoritmos de AGM

- **Kruskal**: ordena as arestas pelo peso crescente e adiciona cada uma se não formar ciclo (usa união-find). É guloso do mais barato.
- **Prim**: cresce a árvore a partir de um vértice inicial, adicionando sempre a aresta mais barata que sai da árvore já construída.

### Exemplo passo a passo

Grafo com 4 vértices $\{A,B,C,D\}$ e arestas: $A-B$ peso 1, $B-C$ peso 2, $C-D$ peso 3, $A-D$ peso 4, $B-D$ peso 5. Queremos a AGM.

Com Kruskal:
1. Ordene arestas: $A-B$ (1), $B-C$ (2), $C-D$ (3), $A-D$ (4), $B-D$ (5).
2. Adicione $A-B$ (1): conecta A e B.
3. Adicione $B-C$ (2): conecta C ao grupo.
4. Adicione $C-D$ (3): conecta D. Todos os 4 vértices estão conectados com 3 arestas ($n-1$).

Peso total da AGM: $1 + 2 + 3 = 6$. A aresta $A-D$ (4) e $B-D$ (5) são descartadas por fechar ciclo.

### Erros comuns

- Achar que AGM minimiza o maior peso individual: ela minimiza a soma dos pesos das arestas escolhidas.
- Aplicar Prim como se ordenasse todas as arestas de uma vez (isso é Kruskal).
- Acreditar que todo grafo tem AGM: apenas grafos conexos possuem árvore geradora.
- Confundir AGM com caminho mínimo: a AGM conecta todos os vértices; o caminho mínimo liga dois vértices específicos.

### Conexões

Pré-requisito: Algoritmos combinatórios (mat29-algoritmos-combinatorios), que trata guloso e backtracking. É requisito de Caminhos mínimos (mat29-caminhos-minimos).

---

> **Nota de consistência:** esta lição foi reescrita com conteúdo próprio do skill (peso da aresta, AGM, Kruskal, Prim), substituindo o boilerplate genérico que aparecia em todas as 13 lições do tema.
