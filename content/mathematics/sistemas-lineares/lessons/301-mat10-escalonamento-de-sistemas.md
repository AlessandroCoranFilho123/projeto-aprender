---
skill: mat10-escalonamento-de-sistemas
title: "Escalonamento de sistemas"
---

O **escalonamento** (eliminação gaussiana) resolve sistemas de qualquer tamanho aplicando **operações elementares entre linhas** da matriz ampliada até deixá-la em forma escalonada (escada). Depois, usa-se a **retrosubstituição** para achar as incógnitas de baixo para cima.

As operações elementares não alteram o conjunto-solução do sistema:

1. Trocar duas linhas de lugar.
2. Multiplicar uma linha por uma constante não nula.
3. Somar a uma linha um múltiplo de outra linha.

### Notação

A matriz ampliada de um sistema reúne os coeficientes e os lados direitos:

$$
\left[\begin{array}{cc|c}
a_{11} & a_{12} & b_1\\
a_{21} & a_{22} & b_2
\end{array}\right]
$$

Na forma escalonada, os pivôs (primeiro elemento não nulo de cada linha) avançam para a direita à medida que descemos as linhas, criando zeros abaixo de cada pivô.

### Exemplo passo a passo

Resolva

$$
\begin{cases}
x + y = 5\\
x - y = 1
\end{cases}
$$

A matriz ampliada é

$$
\left[\begin{array}{cc|c}
1 & 1 & 5\\
1 & -1 & 1
\end{array}\right]
$$

**Passo 1 — Eliminar $x$ da segunda linha:** subtraia a 1ª linha da 2ª ($L_2 \leftarrow L_2 - L_1$):

$$
\left[\begin{array}{cc|c}
1 & 1 & 5\\
0 & -2 & -4
\end{array}\right]
$$

**Passo 2 — Retrosubstituição a partir da última linha:**

Da segunda linha: $-2y = -4 \Rightarrow y = 2$.

Substitua na primeira: $x + 2 = 5 \Rightarrow x = 3$.

Solução: $(3, 2)$.

### Erros comuns

- Esquecer de aplicar a operação em toda a linha, incluindo a coluna dos lados direitos (depois da barra vertical).
- Multiplicar uma linha por zero (não é operação elementar válida; destruiria a equação).
- Começar a retrosubstituição pela primeira linha em vez da última.

A seguir vem a **regra de Cramer**, que resolve sistemas quadrados por determinantes.
