---
skill: mat21-conectivos-logicos
title: "Conectivos lógicos"
---

Os conectivos lógicos combinam proposições simples em proposições compostas, e cada conectivo tem sua própria regra de verdade. Conhecer essas regras é o que permite avaliar qualquer expressão lógica com segurança.

Neste tópico (nível básico): compreender negação, conjunção, disjunção, condicional e bicondicional.

### Notação dos conectivos

Escrevemos proposições com letras como $p$, $q$, $r$ e usamos os símbolos:

| Conectivo | Símbolo | Significado | Só é falso quando |
|---|---|---|---|
| Negação | $\neg p$ | "não $p$" | quando $p$ é verdadeira |
| Conjunção | $p \land q$ | "$p$ e $q$" | quando ao menos uma é falsa |
| Disjunção | $p \lor q$ | "$p$ ou $q$" (inclusivo) | quando ambas são falsas |
| Condicional | $p \to q$ | "se $p$, então $q$" | quando $p$ é V e $q$ é F |
| Bicondicional | $p \leftrightarrow q$ | "$p$ se e somente se $q$" | quando têm valores diferentes |

Na lógica clássica o "ou" é **inclusivo**: "$p$ ou $q$" é verdadeiro se $p$ for V, se $q$ for V ou se ambos forem V.

### Tabela-verdade da conjunção

A conjunção $p \land q$ exige as duas proposições verdadeiras:

| $p$ | $q$ | $p \land q$ |
|---|---|---|
| V | V | V |
| V | F | F |
| F | V | F |
| F | F | F |

### Tabela-verdade da condicional

A condicional $p \to q$ só se rompe quando a hipótese se cumpre ($p = \mathrm{V}$) e a tese falha ($q = \mathrm{F}$):

| $p$ | $q$ | $p \to q$ |
|---|---|---|
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

Quando $p$ é falsa, a condicional é dita **vazia** e vale V: a promessa "se $p$, então $q$" não é testada, então não é quebrada.

### Exemplo passo a passo

Avalie "$p \to q$" para $p = \text{"hoje chove"}$ e $q = \text{"a rua está molhada"}$:

1. Se chove ($p = \mathrm{V}$) e a rua está molhada ($q = \mathrm{V}$): a promessa se cumpriu → $p \to q$ é V.
2. Se chove ($p = \mathrm{V}$) e a rua NÃO está molhada ($q = \mathrm{F}$): a promessa se quebrou → $p \to q$ é F.
3. Se não chove ($p = \mathrm{F}$): não testamos a promessa → $p \to q$ é V (implicação vazia), não importa se a rua está molhada ou não.

### Erros comuns

- Acham que o "ou" lógico é exclusivo (um ou outro, mas não ambos). Na lógica clássica, "$p \lor q$" vale quando ambos são verdadeiros.
- Acham que $p \to q$ é falsa quando $p$ é falsa. É o contrário: quando $p$ é falsa, a condicional vale V (vazia).
- Inverter a condicional: a recíproca ($q \to p$) **não** é equivalente a $p \to q$.

### Conexão

Estes conectivos são a matéria-prima das tabelas-verdade (próxima lição) e das equivalências lógicas que virão a seguir.
