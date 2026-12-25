---
skill: mat22-complementar-de-conjuntos
title: "Complementar de conjuntos"
---

Todas as operações vistas até agora comparam dois conjuntos. O **complementar** introduz uma ideia nova: um **universo** $U$ definido de antemão, dentro do qual tudo se passa. O complementar de $A$ é tudo o que está em $U$ mas não está em $A$.

### Complementar $A^c$

Dado um universo $U$ e um conjunto $A \subseteq U$, o **complementar** de $A$ (em relação a $U$) é:

$$A^c = \{x \in U \mid x \notin A\}$$

Lê-se: "todos os elementos de $U$ que não pertencem a $A$". O complementar só faz sentido depois que o universo $U$ está fixo.

### Propriedades fundamentais

$$A \cup A^c = U \qquad A \cap A^c = \emptyset \qquad (A^c)^c = A$$

Dentro e fora cobrem tudo ($A \cup A^c = U$); nada está dentro e fora ao mesmo tempo ($A \cap A^c = \emptyset$); sair e voltar restaura o conjunto ($(A^c)^c = A$).

### Leis de De Morgan

O complementar "distribui" trocando união por interseção e vice-versa:

$$(A \cup B)^c = A^c \cap B^c \qquad (A \cap B)^c = A^c \cup B^c$$

Intuição: ficar fora da união significa estar fora de $A$ **e** fora de $B$; ficar fora da interseção significa estar fora de $A$ **ou** fora de $B$.

### Exemplo passo a passo

Seja $U = \{1, 2, 3, 4, 5\}$ e $A = \{1, 3\}$.

**Complementar de $A$:**
Quem está em $U$ mas não em $A$? $2, 4, 5$.

$$A^c = \{2, 4, 5\}$$

**Contagem:** $|U| = 5$, $|A| = 2$, então $|A^c| = 5 - 2 = 3$. Confere.

**Involução:** $(A^c)^c = \{1, 3\} = A$.

### Erros comuns

- **Esquecer o universo $U$:** sem um $U$ definido, não se fala em complementar. "O complementar de $A$" é incompleto; é preciso dizer "em relação a $U$".
- **Acreditar que $A \cup A^c = \emptyset$:** a união de um conjunto com seu complementar é o universo $U$, não o vazio.
- **Acreditar que $(A^c)^c$ é diferente de $A$:** sair e voltar restaura o conjunto original.

### Conexão com o próximo skill

Complementar e diferença preparam o terreno para comparar **conjuntos numéricos** (naturais, inteiros, racionais, reais) como subconjetos uns dos outros dentro do universo dos reais. Esse é o conteúdo da lição **Conjuntos numéricos**.
