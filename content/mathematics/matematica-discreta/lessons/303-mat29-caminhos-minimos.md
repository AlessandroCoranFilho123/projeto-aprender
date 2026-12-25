---
skill: mat29-caminhos-minimos
title: "Caminhos mínimos"
---

O problema de **caminhos mínimos** busca o trajeto de menor custo (soma dos pesos das arestas) entre dois vértices de um grafo ponderado, ou entre todos os pares de vértices. É a base de sistemas de roteamento, GPS e redes de comunicação.

### Notação

- Grafo ponderado $G = (V, E, w)$: cada aresta $(u,v)$ tem um peso $w(u,v) \ge 0$ (custo, distância ou tempo).
- $d(u,v)$: custo do caminho mínimo de $u$ até $v$.
- Caminho mínimo: trajeto cuja soma de pesos é a menor possível entre a origem e o destino.

### Algoritmos principais

- **Dijkstra**: caminhos mínimos de uma única origem para todos os vértices, exigindo pesos não negativos. Expande sempre o vértice de custo acumulado mínimo ainda não finalizado.
- **Bellman-Ford**: aceita pesos negativos e detecta ciclos de peso negativo; relaxa todas as arestas $|V|-1$ vezes.
- **Floyd-Warshall**: caminhos mínimos entre todos os pares de vértices, por programação dinâmica ($O(|V|^3)$).
- **BFS**: em grafos não ponderados, encontra o caminho mínimo em número de arestas (explorando camada por camada).

### Exemplo passo a passo

Grafo com vértices $\{1,2,3\}$ e arestas ponderadas: $1 \to 2$ peso 2, $2 \to 3$ peso 3, $1 \to 3$ peso 10. Queremos o caminho mínimo de 1 até 3.

1. Inicialize: $d(1)=0$, $d(2)=\infty$, $d(3)=\infty$.
2. Visite 1 (custo 0): relaxa vizinhos. $d(2) = \min(\infty, 0+2) = 2$; $d(3) = \min(\infty, 0+10) = 10$.
3. Visite 2 (custo 2, o menor não finalizado): relaxa $2 \to 3$. $d(3) = \min(10, 2+3) = 5$.
4. Visite 3 (custo 5). Fim.

O caminho mínimo de 1 até 3 é $1 \to 2 \to 3$, com custo $2 + 3 = 5$ (melhor que o direto de custo 10).

### Erros comuns

- Aplicar Dijkstra com pesos negativos: o algoritmo pressupõe que o prefixo mínimo já é final, o que falha com pesos negativos (use Bellman-Ford).
- Achar que o caminho mínimo é sempre único: dois trajetos podem ter o mesmo custo mínimo.
- Confundir caminho mínimo (menor custo acumulado) com caminho de menos arestas (BFS em não ponderado).
- Acreditar que Floyd-Warshall resolve só de uma origem: ele calcula todos contra todos.

### Conexões

Pré-requisito: Grafos ponderados (mat29-grafos-ponderados), que introduz pesos nas arestas. É requisito de Coloração de grafos (mat29-coloracao-de-grafos).

---

> **Nota de consistência:** esta lição foi reescrita com conteúdo próprio do skill (Dijkstra, Bellman-Ford, Floyd-Warshall, BFS, caminho mínimo), substituindo o boilerplate genérico que aparecia em todas as 13 lições do tema.
