---
skill: mat29-teoria-dos-grafos
title: "Teoria dos grafos"
---

A **teoria dos grafos** estuda vértices (pontos) e arestas (ligações entre pares de vértices) para modelar relações entre objetos. É uma das ferramentas centrais da matemática discreta e aparece em redes, circuitos, mapas e algoritmos.

### Notação

- Grafo $G = (V, E)$: conjunto $V$ de vértices e conjunto $E$ de arestas (pares de vértices).
- Grau $\deg(v)$: número de arestas incidentes no vértice $v$.
- **Lema do aperto de mãos**: $\sum_{v \in V} \deg(v) = 2|E|$, pois cada aresta contribui com 1 para o grau de cada uma de suas duas pontas.
- Grafo completo $K_n$: todo par de vértices ligado; tem $\frac{n(n-1)}{2}$ arestas.
- Grafo simples: sem laços (aresta de um vértice para ele mesmo) nem múltiplas arestas entre o mesmo par de vértices.
- Caminho e ciclo: sequência de vértices ligados por arestas; ciclo retorna ao vértice de partida.
- Conexo: existe caminho entre quaisquer dois vértices.
- Circuito euleriano: passeio que percorre cada aresta exatamente uma vez e volta ao início. Um grafo conexo tem circuito euleriano se e somente se todos os graus são pares.

### Exemplo passo a passo

Considere o grafo completo $K_4$ (4 vértices, todos ligados a todos).

1. Cada vértice se liga aos outros 3, então $\deg(v) = 3$ para todos os 4 vértices.
2. Soma dos graus: $3 + 3 + 3 + 3 = 12$.
3. Pelo lema do aperto de mãos: $2|E| = 12$, logo $|E| = 6$.
4. Conferindo pela fórmula do grafo completo: $\frac{4 \times 3}{2} = 6$ arestas. Bate.

### Erros comuns

- Esquecer que cada aresta conta duas vezes na soma dos graus (uma em cada ponta).
- Achar que todo grafo conexo tem circuito euleriano: exige todos os graus pares.
- Confundir grafo completo $K_n$ com grafo bipartido completo $K_{n,m}$ (arestas apenas entre dois lados).
- Acreditar que grafo simples pode ter laços: por definição, não pode.

### Conexões

Pré-requisito: Princípios de contagem (mat29-principios-de-contagem), usado para contar arestas de grafos completos. É requisito de Árvores (mat29-arvores).

---

> **Nota de consistência:** esta lição foi reescrita com conteúdo próprio do skill (vértices, arestas, grau, lema do aperto de mãos, grafo completo, circuito euleriano), substituindo o boilerplate genérico que aparecia em todas as 13 lições do tema.
