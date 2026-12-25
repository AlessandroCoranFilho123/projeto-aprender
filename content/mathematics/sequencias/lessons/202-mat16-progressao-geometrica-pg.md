---
skill: mat16-progressao-geometrica-pg
title: "Progressão geométrica (PG)"
---

Uma **progressão geométrica (PG)** é uma sequência em que a divisão entre termos consecutivos é constante, chamada **razão** $q$ (ou razão comum). Diferente da PA, onde somamos sempre o mesmo valor, na PG multiplicamos sempre pelo mesmo valor.

Esta lição pressupõe que você já conheça a PA e o termo geral (skill anterior). Aqui você verá o termo geral da PG, quando ela cresce, decresce ou se mantém constante, e o caso especial $q = 1$.

### Notação

- $a_1$: primeiro termo.
- $q$: razão, calculada como $q = a_2/a_1 = a_3/a_2 = \ldots$ (exigindo $a_1 \ne 0$).
- $a_n$: termo na posição $n$ (termo geral).

Fórmula do termo geral:

$$
a_n = a_1 \cdot q^{n-1}
$$

### Exemplo passo a passo

Considere a PG $3, 6, 12, 24, \ldots$

1. Identifique $a_1 = 3$ e a razão $q = 6/3 = 2$ (confira: $12/6 = 2$).
2. Calcule o $5^\circ$ termo:
   $$
   a_5 = 3 \cdot 2^{5-1} = 3 \cdot 2^4 = 3 \cdot 16 = 48
   $$

Portanto, o $5^\circ$ termo é $48$.

### Casos especiais da razão

- Se $q > 1$ e $a_1 > 0$, a PG é crescente.
- Se $0 < q < 1$ e $a_1 > 0$, a PG decresce (ex.: $8, 4, 2, 1, \ldots$ com $q = 1/2$).
- Se $q = 1$, todos os termos são iguais: PG constante.
- Se $q < 0$, os termos alternam de sinal.

### Erros comuns

- **Confundir PG com PA.** Na PG multiplicamos por $q$; na PA somamos $r$. A fórmula $a_n = a_1 + (n-1)r$ não se aplica à PG.
- **Escrever $a_n = a_1 \cdot q^n$.** O correto é $q^{n-1}$: para $n=1$ devemos recuperar $a_1$, e $a_1\cdot q^0 = a_1$.
- **Esquecer que $q$ pode ser fração.** Uma razão $q = 1/2$ é perfeitamente válida e gera uma PG decrescente.
