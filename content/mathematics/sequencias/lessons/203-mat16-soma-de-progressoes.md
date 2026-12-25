---
skill: mat16-soma-de-progressoes
title: "Soma de progressões"
---

Nesta lição você aprenderá a somar muitos termos de uma progressão aritmética (PA) ou geométrica (PG) sem ter que adicionar um por um. Isso é útil, por exemplo, para somar os números de 1 a 100, ou os primeiros termos de uma PG.

A ideia é usar fórmulas que agrupam termos simétricos. Pressupõe que você já saiba calcular o termo geral de PA e PG (skills anteriores).

### Notação

- $a_1$: primeiro termo.
- $a_n$: último (ou $n^\circ$) termo.
- $n$: quantidade de termos.
- $r$: razão da PA.
- $q$: razão da PG.
- $S_n$: soma dos $n$ primeiros termos.

Fórmulas:

Para PA:

$$
S_n = \frac{n(a_1 + a_n)}{2}
$$

Para PG finita ($q \ne 1$):

$$
S_n = a_1\,\frac{q^n - 1}{q - 1}
$$

### Exemplo passo a passo

Some os 10 primeiros números pares: $2 + 4 + 6 + \ldots + 20$.

1. Trata-se de uma PA com $a_1 = 2$, último termo $a_{10} = 20$ e $n = 10$.
2. Aplique a fórmula da soma da PA:
   $$
   S_{10} = \frac{10(2 + 20)}{2} = \frac{10 \times 22}{2} = 110
   $$

Portanto, $2 + 4 + \ldots + 20 = 110$.

Outro exemplo, PG finita: $1 + 3 + 9$ (3 termos, $a_1 = 1$, $q = 3$, $n = 3$):

$$
S_3 = 1\,\frac{3^3 - 1}{3 - 1} = \frac{27 - 1}{2} = \frac{26}{2} = 13
$$

Confirmação direta: $1 + 3 + 9 = 13$.

### Erros comuns

- **Usar a fórmula de PG infinita quando $|q| \ge 1$.** A fórmula $S = a_1/(1-q)$ vale apenas quando $|q| < 1$; caso contrário a soma infinita não existe (diverge).
- **Esquecer a condição $q \ne 1$ na PG finita.** Se $q = 1$, a soma é simplesmente $n \cdot a_1$.
- **Confundir $n$ com o último termo.** $n$ é a quantidade de termos, não o valor do último.
