---
skill: mat20-arranjo-simples
title: "Arranjo simples"
---

O **arranjo simples** conta seleções **ordenadas** de $p$ elementos escolhidos entre $n$ elementos distintos, sem repetição (cada elemento usado no máximo uma vez). A ordem importa: escolher A depois de B é diferente de escolher B depois de A.

Neste nível intermediário, você deve usar a fórmula $A(n,p) = \frac{n!}{(n-p)!}$ e distinguir arranjo (ordem importa) de combinação (ordem não importa).

### Notação

O número de arranjos de $n$ elementos tomados $p$ a $p$ é:

$$
A(n,p) = \frac{n!}{(n-p)!}
$$

Você preenche $p$ posições em cadeia: $n$ opções para a primeira, $(n-1)$ para a segunda, ..., até $(n-p+1)$ para a última. São exatamente $p$ fatores.

### Exemplo passo a passo

De quantas maneiras 8 atletas podem disputar ouro, prata e bronze?

1. Primeira posição (ouro): 8 atletas à escolha.
2. Segunda posição (prata): restam 7.
3. Terceira posição (bronze): restam 6.

São 3 posições, então:

$$
A(8,3) = \frac{8!}{(8-3)!} = \frac{8!}{5!} = 8 \times 7 \times 6 = 336
$$

Há **336** pódios ordenados possíveis.

### Erros comuns

- **Dividir por $p!$.** Dividir por $p!$ elimina a ordem e transforma o arranjo em combinação. Como o pódio tem ordem (ouro ≠ prata ≠ bronze), não se divide por $3!$.
- **Confundir com permutação.** $A(n,n) = n!$ é a permutação simples (usa todos os elementos). Quando $p < n$, é arranjo.

---

Este tópico pertence ao tema **Análise combinatória — contagem e possibilidades** e está no nível **intermediário**.
