---
skill: mat22-diferenca-de-conjuntos
title: "Diferença de conjuntos"
---

União e interseção reúnem ou filtram elementos. A **diferença** faz o contrário: tira de um conjunto o que ele compartilha com outro, guardando só o que é exclusivo do primeiro.

### Diferença $A - B$

A diferença de $A$ por $B$, escrita $A - B$ (ou $A \setminus B$), é o conjunto dos elementos que estão em $A$ e **não** estão em $B$:

$$A - B = \{x \mid x \in A \text{ e } x \notin B\}$$

Equivalentemente, $A - B = A \cap B^c$ (veja a lição Complementar): tirar $B$ de $A$ é ficar com quem está fora de $B$ dentro de $A$.

### A diferença não é comutativa

Em geral:

$$A - B \neq B - A$$

$A - B$ guarda os exclusivos de $A$; $B - A$ guarda os exclusivos de $B$. Trocar a ordem troca o resultado.

### Diferença simétrica $A \Delta B$

A **diferença simétrica** reúne os elementos que estão em **exatamente um** dos dois conjuntos (sai o que se repete, fica o resto):

$$A \Delta B = (A - B) \cup (B - A) = (A \cup B) - (A \cap B)$$

### Exemplo passo a passo

Seja $A = \{1, 2, 3, 4\}$ e $B = \{3, 4, 5\}$.

**Diferença $A - B$:**
Tire de $A$ o que está em $B$ ($3$ e $4$). Sobra $\{1, 2\}$.

$$A - B = \{1, 2\}$$

**Diferença $B - A$:**
Tire de $B$ o que está em $A$ ($3$ e $4$). Sobra $\{5\}$.

$$B - A = \{5\}$$

Como $\{1, 2\} \neq \{5\}$, confirma-se que a diferença não é comutativa.

**Diferença simétrica $A \Delta B$:**
Reúna os exclusivos de cada lado: $\{1, 2\} \cup \{5\} = \{1, 2, 5\}$.

$$A \Delta B = \{1, 2, 5\}$$

### Erros comuns

- **Acreditar que a diferença é comutativa:** $A - B$ e $B - A$ são diferentes em geral.
- **Confundir diferença simétrica com união:** a união pega tudo dos dois; a diferença simétrica exclui o que está nos dois (fica só o exclusivo de cada um).
- **Escrever $A - B = B - A$ como regra geral:** só vale em casos especiais (quando $A = B$, por exemplo, dando conjunto vazio).

### Conexão com o próximo skill

A diferença de $A$ em relação a um **universo** $U$ é justamente o complementar de $A$. Isso leva à lição **Complementar de conjuntos**, onde exploramos $A^c$ e as leis de De Morgan.
