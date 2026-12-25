---
skill: mat29-conjuntos-finitos
title: "Conjuntos finitos"
---

Um **conjunto finito** é uma coleção de elementos distintos com quantidade limitada. A cardinalidade $|A|$ é o número de elementos do conjunto. Conjuntos finitos são a base da contagem discreta e de praticamente toda a matemática discreta.

### Notação

- $A = \{1, 2, 3\}$: conjunto com elementos 1, 2 e 3.
- $|A|$: cardinalidade de $A$ (quantos elementos tem).
- $\varnothing$: conjunto vazio, $|\varnothing| = 0$.
- $A \subseteq B$: $A$ é subconjunto de $B$ (todo elemento de $A$ está em $B$).
- $A \cup B$: união (elementos que estão em $A$ ou em $B$).
- $A \cap B$: interseção (elementos que estão em ambos).
- $A \times B$: produto cartesiano (pares ordenados $(a,b)$ com $a \in A$, $b \in B$).
- $\mathcal{P}(A)$: conjunto das partes (todos os subconjuntos de $A$); $|\mathcal{P}(A)| = 2^{|A|}$.
- Princípio da inclusão-exclusão: $|A \cup B| = |A| + |B| - |A \cap B|$.

### Exemplo passo a passo

Sejam $A = \{1, 2, 3\}$ e $B = \{2, 3, 4\}$.

1. Cardinalidades: $|A| = 3$, $|B| = 3$.
2. Interseção: $A \cap B = \{2, 3\}$, então $|A \cap B| = 2$.
3. União: $A \cup B = \{1, 2, 3, 4\}$, então $|A \cup B| = 4$.
4. Confira pela inclusão-exclusão: $|A| + |B| - |A \cap B| = 3 + 3 - 2 = 4$. Bate.
5. Conjunto das partes de $A$: $\mathcal{P}(A) = \{\varnothing, \{1\}, \{2\}, \{3\}, \{1,2\}, \{1,3\}, \{2,3\}, \{1,2,3\}\}$, com $2^3 = 8$ subconjuntos.
6. Produto cartesiano $A \times B$: $3 \times 3 = 9$ pares ordenados.

### Erros comuns

- Achar que a cardinalidade da união é sempre $|A| + |B|$: só se os conjuntos forem disjuntos; caso geral usa inclusão-exclusão.
- Esquecer o conjunto vazio ao contar subconjuntos: $\mathcal{P}(A)$ sempre inclui $\varnothing$ e $A$ próprio.
- Confundir subconjunto ($\subseteq$) com elemento ($\in$): $\{1\} \subseteq \{1,2,3\}$, mas $1 \in \{1,2,3\}$.
- Acreditar que $|\mathcal{P}(A)| = |A|^2$: o correto é $2^{|A|}$ (cada elemento entra ou não).

### Conexões

Sem pré-requisitos (primeira lição do tema). É requisito de Relações e funções discretas (mat29-relacoes-e-funcoes-discretas), que constrói relações sobre produtos cartesianos de conjuntos.

---

> **Nota de consistência:** esta lição foi reescrita com conteúdo próprio do skill (cardinalidade, união, interseção, produto cartesiano, conjunto das partes), substituindo o boilerplate genérico que aparecia em todas as 13 lições do tema.
