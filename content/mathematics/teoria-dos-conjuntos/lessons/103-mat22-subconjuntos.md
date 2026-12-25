---
skill: mat22-subconjuntos
title: "Subconjuntos"
---

Após saber o que é um conjunto e como representá-lo, perguntamos: **quando um conjunto está contido em outro?** Essa relação de inclusão é o que chamamos de subconjunto. Ela permite comparar conjuntos, dizer qual é "maior" ou "menor" e construir demonstrações passo a passo.

### O que é subconjunto

Dizemos que $A$ é **subconjunto** de $B$, escrito $A \subseteq B$, quando **todo elemento de $A$ também é elemento de $B$**:

$$A \subseteq B \iff \forall x, (x \in A \implies x \in B)$$

Se $A$ é subconjunto de $B$ mas $A \neq B$ (falta pelo menos um elemento de $B$ em $A$), dizemos que $A$ é **subconjunto próprio** de $B$, escrito $A \subset B$ (ou $A \subsetneq B$).

### Conjunto vazio

O conjunto vazio, $\emptyset$ (ou $\{\}$), não tem nenhum elemento. Por não ter elementos que possam "violar" a inclusão, vale para **qualquer** conjunto $A$:

$$\emptyset \subseteq A$$

Em particular, $\emptyset \subseteq \emptyset$.

### Regras fundamentais da inclusão

- **Reflexividade:** todo conjunto é subconjunto de si mesmo: $A \subseteq A$.
- **Igualdade por inclusão mútua:** se $A \subseteq B$ e $B \subseteq A$, então $A = B$.

### Exemplo passo a passo

Seja $A = \{1, 2\}$ e $B = \{1, 2, 3\}$.

1. Todo elemento de $A$ ($1$ e $2$) está em $B$? Sim. Então **$A \subseteq B$**.
2. $A \neq B$ (o $3$ está em $B$ mas não em $A$), então **$A \subset B$** (subconjunto próprio).
3. $\emptyset \subseteq A$? Sim, o vazio é subconjunto de todo conjunto.
4. $\{1, 2\} \subseteq \{1, 2\}$? Sim, reflexividade: todo conjunto é subconjunto de si mesmo.

### Erros comuns

- **Confundir $\in$ com $\subseteq$:** $1 \in A$ diz que 1 é elemento de $A$; $\{1\} \subseteq A$ diz que o conjunto $\{1\}$ está contido em $A$. São ideias diferentes: um fala de elemento, o outro de conjunto.
- **Acreditar que o vazio não é subconjunto de si mesmo:** $\emptyset \subseteq \emptyset$ é verdadeiro (reflexividade).
- **Acreditar que $A \subseteq B$ significa "A é menor que B":** significa inclusão, não comparação de tamanho numérico.

### Conexão com o próximo skill

Com a inclusão entendida, podemos combinar conjuntos: reunir os elementos de dois conjuntos (união) ou ficar só com os que estão nos dois (interseção). Esse é o conteúdo da lição **União e interseção**.
