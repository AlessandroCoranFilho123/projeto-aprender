---
skill: mat21-equivalencias-logicas
title: "Equivalências lógicas"
---

Duas expressões lógicas são **equivalentes** quando têm o mesmo valor lógico em todas as linhas da tabela-verdade. Isso permite reescrever uma expressão em uma forma mais conveniente sem mudar seu significado — o que é a base de praticamente toda demonstração e simplificação lógica.

Neste tópico (nível intermediário): identificar expressões logicamente equivalentes.

### Notação

Escrevemos $p \equiv q$ para dizer que $p$ e $q$ são logicamente equivalentes (mesma coluna de V/F em toda tabela-verdade).

### Principais equivalências

- **Dupla negação:** $\neg\neg p \equiv p$
- **Comutatividade:** $p \land q \equiv q \land p$ e $p \lor q \equiv q \lor p$
- **Implicação:** $p \to q \equiv \neg p \lor q$
- **Contrapositiva:** $p \to q \equiv \neg q \to \neg p$
- **Bicondicional:** $p \leftrightarrow q \equiv (p \to q) \land (q \to p)$
- **De Morgan:** $\neg(p \land q) \equiv \neg p \lor \neg q$ e $\neg(p \lor q) \equiv \neg p \land \neg q$
- **Absorção:** $p \lor (p \land q) \equiv p$ e $p \land (p \lor q) \equiv p$

### Exemplo passo a passo: $p \to q \equiv \neg p \lor q$

Monte a tabela-verdade comparando as duas expressões:

| $p$ | $q$ | $p \to q$ | $\neg p$ | $\neg p \lor q$ |
|---|---|---|---|---|
| V | V | V | F | V |
| V | F | F | F | F |
| F | V | V | V | V |
| F | F | V | V | V |

As colunas de $p \to q$ e $\neg p \lor q$ coincidem nas 4 linhas, logo são equivalentes. Isso significa que "se $p$, então $q$" diz exatamente o mesmo que "não $p$, ou $q$".

### Recíproca, inversa e contrapositiva

A partir de $p \to q$:

- **Recíproca:** $q \to p$ — **não** é equivalente à original.
- **Inversa:** $\neg p \to \neg q$ — **não** é equivalente à original.
- **Contrapositiva:** $\neg q \to \neg p$ — **é** equivalente a $p \to q$.

Portanto, provar "se $p$, então $q$" é o mesmo que provar "se não $q$, então não $p$" — essa é a ideia da demonstração por contraposição.

### Erros comuns

- Achar que a recíproca ($q \to p$) vale porque a condicional ($p \to q$) vale. Exemplo: "se é gato, então é mamífero" é verdadeiro, mas a recíproca ("se é mamífero, então é gato") é falsa.
- Achar que a inversa ($\neg p \to \neg q$) é equivalente à condicional (não é; só a contrapositiva é).
- Confundir "equivalência" (ida e volta) com "implicação em um sentido só".

### Conexão

Estas equivalências são usadas nas leis de De Morgan (próxima lição) e nos métodos de demonstração, especialmente a contraposição.
