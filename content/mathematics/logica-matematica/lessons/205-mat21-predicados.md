---
skill: mat21-predicados
title: "Predicados"
---

Um **predicado** é uma sentença aberta: contém uma variável livre e só se torna uma proposição (com valor lógico definido) quando atribuímos um valor a essa variável ou a quantificamos.

Neste tópico (nível intermediário): analisar proposições cujo valor lógico depende de variáveis.

### Notação

- $P(x)$: predicado com variável livre $x$.
- O **domínio** é o conjunto de valores que $x$ pode assumir; deve ser declarado antes de avaliar.
- A **extensão** de um predicado é o conjunto dos elementos do domínio que o satisfaz.
- A **intensão** é a condição que define o predicado (o que ele diz).

### Exemplo passo a passo: extensão

Predicado "$x^2 = 4$" no domínio $\{-2, 2\}$:

1. Teste $x = -2$: $(-2)^2 = 4$ → satisfaz.
2. Teste $x = 2$: $2^2 = 4$ → satisfaz.

Extensão = $\{-2, 2\}$, com 2 elementos.

Predicado "$x < 0$" no domínio $\{-3, -2, -1, 0, 1\}$:

- Satisfazem: $-3$, $-2$, $-1$ → extensão de 3 elementos.
- $0$ e $1$ não satisfazem.

### Intensão versus extensão

- Intensão = a condição que define o predicado (ex.: "$x$ é par").
- Extensão = o conjunto de quem cumpre (ex.: $\{\ldots, -2, 0, 2, \ldots\}$).

A mesma intenção pode ter extensões diferentes em domínios diferentes.

### Erros comuns

- Achar que um predicado com variável livre tem valor lógico definido. Não tem: é uma sentença aberta; o valor só surge ao atribuir $x$ ou quantificar ($\forall$ ou $\exists$).
- Confundir intenção (a condição) com extensão (a lista de elementos).
- Esquecer de declarar o domínio antes de avaliar se o predicado é satisfeito.

### Conexão

Predicados e quantificadores se combinam na lógica de predicados (nível avançado), que trata de variáveis, relações e quantificadores aninhados.
