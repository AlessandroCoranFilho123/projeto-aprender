---
skill: mat20-permutacao-simples
title: "Permutação simples"
---

A **permutação simples** conta de quantas maneiras é possível ordenar **todos** os $n$ elementos de um conjunto, usando cada elemento exatamente uma vez e em que a ordem importa. É o caso mais direto do fatorial aplicado à contagem de ordens.

Neste nível intermediário, você deve identificar quando todos os elementos são usados (permutação) e quando só uma parte é usada (arranjo), e calcular $P_n = n!$.

### Notação

O número de permutações de $n$ elementos distintos é:

$$
P_n = n!
$$

ou seja, o fatorial de $n$. Cada posição da fila é preenchida em cadeia: $n$ opções para a primeira, $(n-1)$ para a segunda, e assim por diante até a última.

### Exemplo passo a passo

De quantas maneiras 5 livros distintos podem ser ordenados numa prateleira?

1. Primeira posição: 5 livros à escolha.
2. Segunda posição: restam 4 livros.
3. Terceira posição: restam 3 livros.
4. Quarta posição: restam 2 livros.
5. Quinta posição: resta 1 livro.

$$
P_5 = 5! = 5 \times 4 \times 3 \times 2 \times 1 = 120
$$

Há **120** ordens possíveis.

### Erros comuns

- **Confundir permutação com arranjo.** Na permutação simples, **todos** os $n$ elementos são usados. Se você escolhe apenas $p$ de $n$ elementos e os ordena, isso é um arranjo $A(n,p)$, não uma permutação.
- **Achar que a ordem não importa.** Em permutação, trocar dois elementos de lugar gera uma ordem diferente e conta como uma nova permutação.

---

Este tópico pertence ao tema **Análise combinatória — contagem e possibilidades** e está no nível **intermediário**.
