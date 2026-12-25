---
skill: mat22-cardinalidade
title: "Cardinalidade"
---

A **cardinalidade** mede o "tamanho" de um conjunto: quantos elementos ele tem. Para conjuntos finitos é uma contagem direta; para infinitos, a ideia se sofistica: dois conjuntos têm a mesma cardinalidade quando seus elementos podem ser emparelhados um a um (bijeção).

### O que é cardinalidade

A cardinalidade de $A$ é escrita $|A|$. Para um conjunto finito, $|A|$ é o número de elementos.

Dois conjuntos $A$ e $B$ têm a **mesma cardinalidade** quando existe uma **bijeção** entre eles (uma função injetiva e sobrejetiva): cada elemento de $A$ emparelha com exatamente um de $B$, sem sobras.

### Conjuntos numeráveis e não contáveis

- Um conjunto é **numerável (contável)** quando é finito ou pode ser posto em bijeção com $\mathbb{N}$.
- $\mathbb{N}$ é numerável (infinito, mas enumerável).
- $\mathbb{R}$ **não é numerável** (não contável): a diagonal de Cantor mostra que entre 0 e 1 há "mais" reais do que naturais.

### Exemplos de cardinalidade

Os naturais pares $\{0, 2, 4, 6, \dots\}$ têm a mesma cardinalidade de $\mathbb{N}$: a aplicação $n \mapsto 2n$ é uma bijeção explícita (cada natural vira um par único). Mesmo sendo um subconjunto próprio, não é "menor" em cardinalidade.

### Exemplo passo a passo

Conjunto $\{1, \{2\}, 3\}$. Quais são seus elementos?

1. O número $1$.
2. O conjunto $\{2\}$ (que é um único elemento, um "pacote" contendo o 2).
3. O número $3$.

Logo $| \{1, \{2\}, 3\} | = 3$. O fato de um dos elementos ser um conjunto não aumenta a contagem: conta-se o que está diretamente entre as chaves externas.

### Erros comuns

- **Acreditar que subconjunto próprio de um infinito é "menor":** os pares são subconjunto próprio de $\mathbb{N}$ mas têm a mesma cardinalidade (bijeção $n \mapsto 2n$).
- **Acreditar que todo infinito é contável:** $\mathbb{R}$ não é contável (diagonal de Cantor).
- **Contar elementos aninhados separadamente:** em $\{1, \{2\}, 3\}$, o $\{2\}$ conta como um único elemento, não como dois.

### Conexão com o próximo skill

A cardinalidade nos leva aos conjuntos infinitos: quais são numeráveis, quais não são, e como a diagonal de Cantor separa $\mathbb{N}$ de $\mathbb{R}$. Esse é o conteúdo da lição **Conjuntos infinitos**.
