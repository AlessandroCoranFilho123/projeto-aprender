---
skill: mat22-produto-cartesiano
title: "Produto cartesiano"
---

Com os conceitos de conjunto, inclusão e conjunto das partes, falta uma construção essencial: formar **pares ordenados** de elementos de dois conjuntos. Isso é o produto cartesiano, base para relações (próxima lição), funções e o plano cartesiano.

### O que é o produto cartesiano

O **produto cartesiano** de $A$ por $B$, escrito $A \times B$, é o conjunto de todos os pares ordenados $(a, b)$ com $a \in A$ e $b \in B$:

$$A \times B = \{(a, b) \mid a \in A,\ b \in B\}$$

Em um par ordenado $(a, b)$, a **ordem importa**: $(a, b) \neq (b, a)$ em geral, porque $a$ ocupa a primeira coordenada e $b$ a segunda.

### Tamanho

Se $A$ e $B$ são finitos:

$$|A \times B| = |A| \cdot |B|$$

Cada um dos $|A|$ elementos de $A$ combina com cada um dos $|B|$ elementos de $B$.

### A ordem dos conjuntos importa

Em geral:

$$A \times B \neq B \times A$$

pois $(a, b)$ não é o mesmo que $(b, a)$. Uma exceção é quando $A = B$ ou quando um dos conjuntos é vazio.

### Exemplo passo a passo

Seja $A = \{1, 2\}$ e $B = \{3, 4\}$.

Liste todos os pares $(a, b)$ com $a \in A$ e $b \in B$:

- Com $a = 1$: $(1, 3)$ e $(1, 4)$.
- Com $a = 2$: $(2, 3)$ e $(2, 4)$.

$$A \times B = \{(1, 3), (1, 4), (2, 3), (2, 4)\}$$

Contagem: $|A \times B| = 2 \cdot 2 = 4$. Confere.

**Não comutatividade:** $B \times A = \{(3, 1), (3, 2), (4, 1), (4, 2)\}$, que é diferente de $A \times B$.

**Interpretação geométrica:** $\mathbb{R} \times \mathbb{R}$ é o plano cartesiano: cada par $(x, y)$ é um ponto do plano.

### Erros comuns

- **Acreditar que $(a, b) = (b, a)$:** só é verdade quando $a = b$. A ordem das coordenadas define o par.
- **Acreditar que $A \times B = B \times A$:** em geral são conjuntos diferentes de pares ordenados.
- **Esquecer que o produto de finitos é finito:** $|A \times B|$ é produto de dois finitos, logo finito.

### Conexão com o próximo skill

O produto cartesiano é o palco das **relações binárias**: uma relação entre $A$ e $B$ é justamente um subconjunto de $A \times B$. Isso leva à lição **Relações matemáticas**, onde estudamos reflexividade, simetria e transitividade.
