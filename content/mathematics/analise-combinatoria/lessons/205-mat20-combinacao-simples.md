---
skill: mat20-combinacao-simples
title: "Combinação simples"
---

A **combinação simples** conta seleções em que a ordem dos elementos **não importa**. Você escolhe $p$ elementos entre $n$ distintos, sem repetição, e o grupo $\{A, B\}$ é o mesmo que $\{B, A\}$.

Neste nível intermediário, você deve usar a fórmula $C(n,p) = \frac{n!}{p!(n-p)!}$ e reconhecer situações de grupo/comissão (sem ordem) em vez de pódio/fila (com ordem).

### Notação

O número de combinações de $n$ elementos tomados $p$ a $p$ é:

$$
C(n,p) = \binom{n}{p} = \frac{n!}{p! \, (n-p)!}
$$

Você começa pelo arranjo $A(n,p)$ (ordem importa) e divide por $p!$, porque as $p!$ ordens do mesmo grupo colapsam em um único grupo.

### Exemplo passo a passo

De quantas maneiras se forma uma comissão de 3 pessoas entre 6?

1. Se a ordem importasse, seriam $A(6,3) = 6 \times 5 \times 4 = 120$ arranjos.
2. Mas a comissão não tem ordem: cada grupo de 3 pessoas foi contado $3! = 6$ vezes (todas as ordens das mesmas 3 pessoas).
3. Divida por $3!$:

$$
C(6,3) = \frac{6!}{3! \, 3!} = \frac{120}{6} = 20
$$

Há **20** comissões distintas.

### Erros comuns

- **Tratar ordem como importante.** Em combinação, $\{A, B\}$ e $\{B, A\}$ são o mesmo grupo. Usar arranjo em vez de combinação superestima o resultado por um fator de $p!$.
- **Esquecer de dividir por $p!$.** O arranjo conta ordens; a combinação conta grupos. A diferença é exatamente o fator $p!$.

---

Este tópico pertence ao tema **Análise combinatória — contagem e possibilidades** e está no nível **intermediário**.
