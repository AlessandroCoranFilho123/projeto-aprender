---
skill: mat21-leis-de-de-morgan
title: "Leis de De Morgan"
---

As leis de De Morgan dizem como "distribuir" uma negação sobre uma conjunção ou uma disjunção: ao negar, troca-se o conectivo ($\land$ vira $\lor$ e vice-versa) e nega-se cada parcela. Levam o nome do matemático Augustus De Morgan (século XIX).

Neste tópico (nível intermediário): aplicar regras de negação de conjunções e disjunções.

### Notação

- $\neg(p \land q) \equiv \neg p \lor \neg q$
- $\neg(p \lor q) \equiv \neg p \land \neg q$

### Exemplo passo a passo: negação de uma conjunção

Negue a frase "Ana estuda e Beto trabalha" ($p \land q$):

1. Aplique a primeira lei de De Morgan: $\neg(p \land q) \equiv \neg p \lor \neg q$.
2. Traduza de volta: "Ana não estuda ou Beto não trabalha."

Verificação por tabela-verdade:

| $p$ | $q$ | $p \land q$ | $\neg(p \land q)$ | $\neg p$ | $\neg q$ | $\neg p \lor \neg q$ |
|---|---|---|---|---|---|---|
| V | V | V | F | F | F | F |
| V | F | F | V | F | V | V |
| F | V | F | V | V | F | V |
| F | F | F | V | V | V | V |

As colunas de $\neg(p \land q)$ e $\neg p \lor \neg q$ coincidem nas 4 linhas → a lei está correta.

### Exemplo passo a passo: negação de uma disjunção

Negue "Ana estuda ou Beto trabalha" ($p \lor q$):

1. Aplique a segunda lei: $\neg(p \lor q) \equiv \neg p \land \neg q$.
2. Tradução: "Ana não estuda **e** Beto não trabalha."

Note o ponto que costuma errar: negar "ou" exige **ambas** negadas ("não p E não q"), não "não p ou não q".

### Generalização para três parcelas

As leis valem para qualquer número de parcelas conectadas:

- $\neg(p \lor q \lor r) \equiv \neg p \land \neg q \land \neg r$
- $\neg(p \land q \land r) \equiv \neg p \lor \neg q \lor \neg r$

### Cuidado com a "dualidade"

A dual de uma **identidade booleana válida** também é válida (por exemplo, $x \lor \neg x = 1$ dualiza em $x \land \neg x = 0$). Mas a dual de uma **tautologia-forma** não é necessariamente uma tautologia: $p \lor \neg p$ é tautologia, e sua dual $p \land \neg p$ é uma **contradição**. Por isso, "se uma composta é tautologia, sua dual também é tautologia" é **falso**.

### Erros comuns

- Negar só uma parcela e esquecer de trocar o conectivo (escrever $\neg p \land q$ em vez de $\neg p \lor \neg q$).
- Achar que "não ($p$ ou $q$)" é "não $p$ ou não $q$" — o correto é "não $p$ **e** não $q$".
- Confundir a dual de uma tautologia com identidade booleana: $p \land \neg p$ é contradição, não tautologia.

### Conexão

De Morgan é usada para negar afirmações com quantificadores (próxima lição) e aparece em demonstrações por contraposição e contradição.
