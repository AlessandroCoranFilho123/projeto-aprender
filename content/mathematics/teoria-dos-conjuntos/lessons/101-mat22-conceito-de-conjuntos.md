---
skill: mat22-conceito-de-conjuntos
title: "Conceito de conjuntos"
---

A teoria dos conjuntos nasceu para dar uma linguagem precisa a "coleções de objetos". Em vez de falar de forma vaga, define-se exatamente o que é um conjunto e quando um objeto pertence a ele. Essa precisão é a base de praticamente toda a matemática: funções, espaços numéricos e demonstrações são todos expressos em termos de conjuntos.

### O que é um conjunto

Um **conjunto** é uma coleção bem definida de objetos, chamados de **elementos**. "Bem definido" significa que, para qualquer objeto, é possível decidir — sem ambiguidade — se ele pertence ou não ao conjunto.

Conjuntos recebem letras maiúsculas ($A$, $B$, $C$...) e seus elementos, letras minúsculas ($a$, $b$, $x$...).

### Notação de pertencimento

O símbolo $\in$ lê-se "pertence a":

$$x \in A \quad\text{("x pertence a A")}$$

e o símbolo $\notin$ lê-se "não pertence a":

$$x \notin A \quad\text{("x não pertence a A")}$$

Um conjunto pode ser listado por extensão, colocando seus elementos entre chaves:

$$A = \{2, 4, 6, 8\}$$

### Exemplo passo a passo

Seja $A = \{2, 4, 6, 8\}$.

1. Verificar se $4 \in A$: o número $4$ aparece na listagem de $A$, então **$4 \in A$**.
2. Verificar se $5 \in A$: o número $5$ não aparece na listagem, então **$5 \notin A$**.
3. Verificar se $\{2, 4\} \in A$: $\{2, 4\}$ é um conjunto, não um número entre $2, 4, 6, 8$, então **$\{2, 4\} \notin A$** (este é um conjunto, não um elemento de $A$).

### Regras fundamentais

- **Ordem não importa:** $\{2, 4, 6\}$ e $\{6, 4, 2\}$ são o mesmo conjunto.
- **Repetição não conta:** $\{2, 2, 4\} = \{2, 4\}$; cada elemento aparece uma única vez.
- **Extensionalidade:** dois conjuntos são iguais se, e somente se, tiverem exatamente os mesmos elementos.

### Erros comuns

- **Confundir $\in$ com $\subseteq$:** $4 \in A$ diz que 4 é elemento de $A$; $A \subseteq B$ diz que $A$ é subconjunto de $B$ (veja a lição de subconjuntos). São ideias distintas.
- **Acreditar que a ordem muda o conjunto:** $\{1, 2\}$ e $\{2, 1\}$ são iguais.
- **Acreditar que repetição cria novos elementos:** $\{1, 1, 2\}$ tem dois elementos, não três.

### Conexão com o próximo skill

Pronto o conceito de conjunto e pertencimento, o próximo passo é representar conjuntos de formas diferentes (por extensão, por compreensão e diagramas de Venn), que é o conteúdo da lição **Representação de conjuntos**.
