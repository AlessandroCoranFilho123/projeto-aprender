---
skill: mat29-algoritmos-combinatorios
title: "Algoritmos combinatórios"
---

**Algoritmos combinatórios** resolvem problemas de contagem, enumeração e busca sobre espaços de soluções discretos e finitos. Como esses espaços crescem rapidamente (fatorial ou exponencial), a escolha da estratégia (força bruta, backtracking com poda, heurística) determina se o problema é tratável na prática.

### Estratégias principais

- **Busca exhaustiva (força bruta)**: testa todas as possibilidades. Garante encontrar a solução se existir, mas é lenta (custo proporcional ao tamanho do espaço de busca).
- **Backtracking (retrocessão)**: constrói candidaturas passo a passo e abandona (faz backtrack) assim que detecta que um ramo parcial não pode levar a solução. Poda árvores enormes de possibilidades.
- **Poda (pruning)**: descarta ramos parciais que já violam uma restrição, evitando explorar todos os seus descendentes.
- **Heurísticas**: trocam a garantia de solução ótima por velocidade na prática ("quase ótimo, quase rápido").

### Exemplo passo a passo

Quantas permutações de 4 elementos distintos $\{1,2,3,4\}$ existem? Usando busca exhaustiva:

1. Escolha o primeiro elemento: 4 opções.
2. Para cada uma, escolha o segundo entre os 3 restantes: $4 \times 3 = 12$.
3. Escolha o terceiro entre os 2 restantes: $12 \times 2 = 24$.
4. O quarto é forçado: $24 \times 1 = 24$.

Total: $4! = 4 \times 3 \times 2 \times 1 = 24$ permutações. Para $n = 12$ já são $479.001.600$, mostrando por que a busca exhaustiva inviabiliza para entradas grandes.

### Erros comuns

- Achar que backtracking testa "todas as soluções de uma vez": ele constrói passo a passo e abandona ramos inviáveis cedo.
- Acreditar que heurística garante ótimo: ela oferece boa solução rapidamente, sem garantia de otimalidade.
- Confundir combinação (ordem não importa) com permutação (ordem importa): $C(5,2) = 10$ pares, mas $P(5,2) = 20$ pares ordenados.
- Subestimar o crescimento fatorial: $n!$ cresce mais rápido que qualquer exponencial $c^n$.

### Conexões

Pré-requisito: Indução matemática (mat29-inducao-matematica), que fundamenta a correção de algoritmos recursivos. É requisito de Grafos ponderados (mat29-grafos-ponderados).

---

> **Nota de consistência:** esta lição foi reescrita com conteúdo próprio do skill (busca exhaustiva, backtracking, poda, heurística, permutações), substituindo o boilerplate genérico que aparecia em todas as 13 lições do tema.
