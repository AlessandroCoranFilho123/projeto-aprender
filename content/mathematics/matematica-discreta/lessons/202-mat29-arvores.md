---
skill: mat29-arvores
title: "Árvores"
---

Uma **árvore** é um grafo conexo e sem ciclos. É a estrutura mínima que conecta um conjunto de vértices: remover qualquer aresta desconecta, e adicionar qualquer aresta cria exatamente um ciclo. Árvores modelam hierarquias, sistemas de arquivos, árvores de decisão e árvores geradoras mínimas.

### Notação

- Árvore com $n$ vértices tem exatamente $n - 1$ arestas.
- Em uma árvore, existe um único caminho entre quaisquer dois vértices.
- Floresta: grafo acíclico, possivelmente desconexo (união disjunta de árvores).
- Árvore com raiz (rooted tree): um vértice distinto chamado raiz, a partir do qual se define a descendência (pai, filho, folha, ancestral).
- Árvore binária completa: cada nó interno tem exatamente 2 filhos; de profundidade $d$ (níveis $0$ a $d$) tem $2^{d+1} - 1$ nós.

### Exemplo passo a passo

Considere uma árvore com 6 vértices $\{A,B,C,D,E,F\}$ e arestas $\{A-B, A-C, B-D, B-E, C-F\}$.

1. Verifique conexão: partindo de A, alcança-se B, C; de B alcança D, E; de C alcança F. Todos os 6 vértices são alcançáveis → conexo.
2. Conte arestas: são 5 arestas.
3. Confira a regra $n - 1$: com $n = 6$, a árvore deve ter $6 - 1 = 5$ arestas. Bate.
4. Verifique ausência de ciclos: não há caminho que retorne a um vértice já visitado sem reutilizar aresta.

Logo é de fato uma árvore.

### Erros comuns

- Achar que "árvore" em teoria dos grafos é sempre uma árvore com raiz: a raiz é um conceito extra; a árvore básica apenas exige conexo e acíclico.
- Esquecer que árvore com $n$ vértices tem exatamente $n - 1$ arestas (nem mais, nem menos).
- Acreditar que adicionar uma aresta a uma árvore pode criar mais de um ciclo: cria exatamente um, porque já havia um caminho único entre as pontas.
- Confundir árvore geradora (qualquer subgrafo árvore que abrange todos os vértices) com árvore geradora mínima (a de menor peso total, em grafos ponderados).

### Conexões

Pré-requisito: Teoria dos grafos (mat29-teoria-dos-grafos), que introduz vértices, arestas e ciclos. É requisito de Recorrência (mat29-recorrencia), que analisa recursão sobre estruturas arborescentes.

---

> **Nota de consistência:** esta lição foi reescrita com conteúdo próprio do skill (árvore, floresta, raiz, $n-1$ arestas, caminho único), substituindo o boilerplate genérico que aparecia em todas as 13 lições do tema.
