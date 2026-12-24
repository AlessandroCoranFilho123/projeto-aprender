---
skill: mat10-sistemas-de-tres-incognitas
title: "Sistemas de três incógnitas"
---

Um **sistema de três incógnitas** tem três variáveis (geralmente $x, y, z$) e, no caso mais comum, três equações. A solução é um triplo $(x, y, z)$ que satisfaz as três equações ao mesmo tempo.

Geometricamente, cada equação linear em três variáveis representa um **plano** no espaço; a solução é o ponto onde os três planos se encontram (quando há solução única).

### Notação

Um sistema $3\times3$ se escreve como

$$
\begin{cases}
a_1x + b_1y + c_1z = d_1\\
a_2x + b_2y + c_2z = d_2\\
a_3x + b_3y + c_3z = d_3
\end{cases}
$$

A estratégia geral é eliminar uma variável por vez, reduzindo o sistema $3\times3$ a um sistema $2\times2$ (que já sabemos resolver), e depois a uma equação só.

### Exemplo passo a passo

Resolva

$$
\begin{cases}
x + y = 5\\
y + z = 7\\
x + z = 6
\end{cases}
$$

Some as três equações membro a membro:

$$
(x + y) + (y + z) + (x + z) = 5 + 7 + 6 \\
2x + 2y + 2z = 18 \\
2(x + y + z) = 18 \\
x + y + z = 9
$$

Agora subtraia cada equação original dessa soma total:

- $z = (x + y + z) - (x + y) = 9 - 5 = 4$
- $x = (x + y + z) - (y + z) = 9 - 7 = 2$
- $y = (x + y + z) - (x + z) = 9 - 6 = 3$

Solução: $(2, 3, 4)$. Conferindo: $2 + 3 = 5$ ✓, $3 + 4 = 7$ ✓, $2 + 4 = 6$ ✓.

### Erros comuns

- Tentar resolver as três equações de uma vez, sem eliminar nenhuma variável primeiro.
- Esquecer que, com três incógnitas, são necessárias (em geral) três equações independentes para determinar um ponto único.
- Confundir a ordem do triplo $(x, y, z)$.

Em seguida vem a **interpretação geométrica**, que conecta soluções a interseções de retas e planos.
