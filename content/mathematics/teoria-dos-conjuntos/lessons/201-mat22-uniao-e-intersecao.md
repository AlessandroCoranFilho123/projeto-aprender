---
skill: mat22-uniao-e-intersecao
title: "União e interseção"
---

Saber quando um conjunto está contido em outro é o primeiro passo para compará-los. O segundo passo é **combinar** conjuntos: reunir todos os elementos de dois conjuntos, ou ficar apenas com o que eles têm em comum. Essas operações são a união e a interseção.

### União

A **união** de $A$ e $B$, escrita $A \cup B$, reúne os elementos que estão em $A$ ou em $B$ (ou em ambos). O "ou" aqui é **inclusivo**: quem está nos dois entra uma única vez.

$$A \cup B = \{x \mid x \in A \text{ ou } x \in B\}$$

### Interseção

A **interseção** de $A$ e $B$, escrita $A \cap B$, guarda apenas os elementos que estão **em ambos** ao mesmo tempo.

$$A \cap B = \{x \mid x \in A \text{ e } x \in B\}$$

### Conjuntos disjuntos

Quando $A \cap B = \emptyset$, dizemos que $A$ e $B$ são **disjuntos**: não têm nenhum elemento em comum.

### Fórmula da contagem

Se $|A|$ e $|B|$ são as cardinalidades (número de elementos), então:

$$|A \cup B| = |A| + |B| - |A \cap B|$$

Subtraímos $|A \cap B|$ porque os elementos comuns foram contados duas vezes (uma em $|A|$ e outra em $|B|$).

### Exemplo passo a passo

Seja $A = \{1, 2, 3\}$ e $B = \{3, 4\}$.

**União $A \cup B$:**
Junte $\{1, 2, 3\}$ com $\{3, 4\}$ sem repetir: $\{1, 2, 3, 4\\}.

$$A \cup B = \{1, 2, 3, 4\}$$

Logo, $|A \cup B| = 4$.

**Interseção $A \cap B$:**
Quem está nos dois? Só o $3$.

$$A \cap B = \{3\}, \qquad |A \cap B| = 1$$

**Confere pela fórmula:** $|A| = 3$, $|B| = 2$, $|A \cap B| = 1$.

$$|A \cup B| = 3 + 2 - 1 = 4 \quad \checkmark$$

### Erros comuns

- **Contar o elemento comum duas vezes:** na união, o $3$ entra uma só vez, não duas.
- **Confundir "ou" inclusivo com "ou" exclusivo:** em $A \cup B$, quem está nos dois conjuntos entra (ou inclusivo).
- **Acreditar que disjuntos podem ter interseção não vazia:** disjuntos, por definição, têm $A \cap B = \emptyset$.

### Conexão com o próximo skill

Com união e interseção dominadas, resta a operação que "tira" elementos de um conjunto: a diferença. Esse é o conteúdo da lição **Diferença de conjuntos**.
