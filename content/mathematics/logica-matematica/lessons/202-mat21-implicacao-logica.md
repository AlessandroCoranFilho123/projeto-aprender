---
skill: mat21-implicacao-logica
title: "Implicação lógica"
---

A condicional $p \to q$ ("se $p$, então $q$") expressa uma relação de consequência: se a hipótese $p$ se cumpre, então a tese $q$ segue. É o núcleo de quase toda demonstração matemática.

Neste tópico (nível intermediário): compreender relações de consequência entre proposições.

### Notação e papéis

- $p \to q$: "$p$ implica $q$" ou "se $p$, então $q$".
- $p$: hipótese (antecedente).
- $q$: tese (consequente).

### Tabela-verdade da condicional

| $p$ | $q$ | $p \to q$ |
|---|---|---|
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

A única linha falsa é $p = \mathrm{V}$ e $q = \mathrm{F}$: a promessa se quebrou. Quando $p$ é falsa, a condicional é **vazia** e vale V (a promessa não é testada, então não é quebrada).

### Exemplo passo a passo

Considere: "Se chove, então o trânsito fica lento" ($p \to q$).

- Chove ($p = \mathrm{V}$) e o trânsito fica lento ($q = \mathrm{V}$): a promessa se cumpriu → V.
- Chove ($p = \mathrm{V}$) e o trânsito NÃO fica lento ($q = \mathrm{F}$): a promessa se quebrou → F.
- Não chove ($p = \mathrm{F}$): não testamos a promessa → V (implicação vazia), o trânsito esteja lento ou não.

Portanto, a afirmação é **falsificada somente quando chove e o trânsito não fica lento**.

### Recíproca, inversa e contrapositiva

- **Condicional:** $p \to q$.
- **Recíproca:** $q \to p$ — não é equivalente à original.
- **Inversa:** $\neg p \to \neg q$ — não é equivalente à original.
- **Contrapositiva:** $\neg q \to \neg p$ — **é equivalente** a $p \to q$.

### Condição suficiente e necessária

Em $p \to q$:

- $p$ é **condição suficiente** de $q$: verificar $p$ garante $q$ ($p$ já basta).
- $q$ é **condição necessária** de $p$: sem $q$, não ocorre $p$ (pelo contrapositivo $\neg q \to \neg p$).

### Erros comuns

- Achar que a recíproca vale porque a condicional vale ("é mamífero, logo é gato" — inválido).
- **Afirmação do consequente:** de "$q$" e "$p \to q$" concluir "$p$" é uma falácia; o trânsito lento não prova que choveu.
- Acham que $p \to q$ é falsa quando $p$ é falsa (na verdade, vale V por implicação vazia).

### Conexão

A implicação é o pano de fundo das leis de De Morgan e dos métodos de demonstração (direta, contraposição, contradição) que vêm a seguir.
