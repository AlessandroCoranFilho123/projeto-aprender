---
skill: mat10-metodo-da-substituicao
title: "Método da substituição"
---

O **método da substituição** resolve um sistema isolando uma variável em uma equação e substituindo seu valor na outra equação. Assim, o sistema de duas equações vira uma única equação com uma só variável, que já sabemos resolver.

É especialmente útil quando alguma variável já aparece com coeficiente 1 (ou isolada), como em $x = \dots$ ou $y = \dots$.

### Notação

Dado um sistema

$$
\begin{cases}
ax + by = e\\
cx + dy = f
\end{cases}
$$

o método consiste em:

1. Isolar uma variável (por exemplo, $x$) em uma das equações.
2. Substituir essa expressão na outra equação.
3. Resolver a equação resultante (uma variável só).
4. Substituir o valor achado de volta para obter a outra variável.

### Exemplo passo a passo

Resolva

$$
\begin{cases}
x + y = 10\\
2x - y = 4
\end{cases}
$$

**Passo 1 — Isolar $x$ na primeira equação:**

$$
x = 10 - y
$$

**Passo 2 — Substituir na segunda equação:**

$$
2(10 - y) - y = 4
$$

**Passo 3 — Resolver para $y$:**

$$
20 - 2y - y = 4 \\
20 - 3y = 4 \\
-3y = -16 \\
y = \frac{16}{3}
$$

Hmm, esse exemplo dá fração. Vamos usar um exemplo que dê inteiro para clareza no nível básico. Refaça com

$$
\begin{cases}
x + y = 10\\
2x - y = 5
\end{cases}
$$

Isolar $x$ na primeira: $x = 10 - y$. Substituir na segunda:

$$
2(10 - y) - y = 5 \\
20 - 2y - y = 5 \\
20 - 3y = 5 \\
-3y = -15 \\
y = 5
$$

Substituir de volta: $x = 10 - 5 = 5$. Solução: $(5, 5)$. Conferindo: $5 + 5 = 10$ ✓ e $2\cdot5 - 5 = 5$ ✓.

### Erros comuns

- Isolar a variável errada e complicar a conta sem necessidade.
- Esquecer de colocar parênteses ao substituir uma expressão (ex.: $2(10 - y)$, não $2 \cdot 10 - y$).
- Substituir na mesma equação de onde isolou, em vez de na outra.

A seguir vem o **método da adição**, que elimina uma variável somando ou subtraindo as equações.
