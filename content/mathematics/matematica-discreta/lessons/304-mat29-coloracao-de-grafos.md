---
skill: mat29-coloracao-de-grafos
title: "Coloração de grafos"
---

A **coloração de grafos** atribui cores a vértices (ou arestas) de um grafo de modo que vértices adjacentes (ligados por uma aresta) recebam cores diferentes. O número mínimo de cores necessárias chama-se **número cromático**, denotado $\chi(G)$. Modela problemas de alocação de recursos, agendamento e coloração de mapas.

### Notação

- $G = (V, E)$: grafo com vértices $V$ e arestas $E$.
- $\chi(G)$: número cromático de $G$ (mínimo de cores numa coloração válida).
- Clique: conjunto de vértices todos ligados dois a dois. Uma clique de tamanho $k$ exige ao menos $k$ cores, então $\chi(G) \ge \omega(G)$ (tamanho da maior clique).
- Grafo bipartido: vértices divididos em dois lados, com arestas apenas entre lados diferentes. Se tem arestas, $\chi(G) = 2$.

### Exemplo passo a passo

Considere o ciclo $C_4$ com vértices $1-2-3-4-1$ (4 vértices, 4 arestas).

1. Pinte o vértice 1 com cor A.
2. O vizinho 2 não pode ser A: pinte com cor B.
3. O vizinho 3 de 2 não pode ser B: pode ser A (não é vizinho de 1, que tem A).
4. O vizinho 4 de 3 não pode ser A, e também é vizinho de 1 (cor A): pinte com cor B.

A coloração A–B–A–B é válida com 2 cores. Como $C_4$ tem arestas, $\chi(C_4) \ge 2$, então $\chi(C_4) = 2$.

### Erros comuns

- Achar que todo grafo precisa de tantas cores quantos vértices: apenas o grafo completo $K_n$ exige $n$ cores.
- Confundir "número cromático" com "número de cores usadas por um algoritmo guloso": o guloso pode usar mais que o mínimo.
- Acreditar que grafo bipartido sempre usa 1 cor: se não tem arestas, $\chi = 1$; se tem arestas, $\chi = 2$.
- Esquecer que ciclo ímpar (ex.: triângulo, $C_5$) não é bipartido e exige 3 cores.

### Conexões

Pré-requisito: Caminhos mínimos (mat29-caminhos-minimos), que lida com estrutura de grafos. Prepara a Teoria da complexidade computacional (mat29-teoria-da-complexidade-computacional), onde coloração de grafos aparece como exemplo clássico de problema NP-completo.

---

> **Nota de consistência:** esta lição foi reescrita com conteúdo próprio do skill (número cromático, bipartido, clique, ciclo ímpar), substituindo o boilerplate genérico que aparecia em todas as 13 lições do tema.
