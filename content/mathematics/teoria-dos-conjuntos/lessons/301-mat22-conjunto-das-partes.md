---
skill: mat22-conjunto-das-partes
title: "Conjunto das partes"
---

Após aprender o que é um conjunto e suas operações, perguntamos: **quantos subconjuntos um conjunto pode ter?** O conjunto das partes (ou conjunto potência) responde exatamente isso: é o conjunto formado por todos os subconjuntos de um dado conjunto.

### O que é o conjunto das partes

O **conjunto das partes** de $A$, escrito $P(A)$ (ou $\mathcal{P}(A)$, ou $\wp(A)$), é o conjunto de todos os subconjuntos de $A$:

$$P(A) = \{X \mid X \subseteq A\}$$

Note um detalhe importante de tipo: os **elementos** de $P(A)$ são **subconjuntos** de $A$ (conjuntos), não os elementos de $A$ diretamente.

### Tamanho do conjunto das partes

Se $|A| = n$ (conjunto finito com $n$ elementos), então:

$$|P(A)| = 2^n$$

Cada elemento de $A$ tem duas opções: entra ou não entra em um dado subconjunto. São $n$ escolhas independentes, dando $2 \times 2 \times \cdots \times 2 = 2^n$.

Sempre estão em $P(A)$ os dois "extremos": o conjunto vazio $\emptyset$ e o próprio $A$.

### Exemplo passo a passo

Seja $A = \{1, 2\}$. Seus subconjuntos são:

- $\emptyset$
- $\{1\}$
- $\{2\}$
- $\{1, 2\}$

Logo:

$$P(A) = \{\emptyset, \{1\}, \{2\}, \{1, 2\}\}$$

e $|P(A)| = 4 = 2^2$. Confere.

**Verificação do tipo:** o elemento $1$ pertence a $A$, mas $1 \notin P(A)$ — o que pertence a $P(A)$ é $\{1\}$, que é um subconjunto.

### Erros comuns

- **Confundir elementos de $A$ com elementos de $P(A)$:** $1 \in A$, mas $1 \notin P(A)$; $\{1\} \in P(A)$. São níveis diferentes.
- **Esquecer $\emptyset$ e $A$:** eles sempre fazem parte de $P(A)$.
- **Acreditar que $|P(A)| = n$ ou $n!$:** a fórmula é $2^n$, não linear nem fatorial.

### Conexão com o próximo skill

O conjunto das partes nos leva a estruturas de pares ordenados: se podemos formar subconjuntos, também podemos formar pares $(a, b)$ de dois conjuntos. Esse é o **produto cartesiano**, conteúdo da próxima lição.
