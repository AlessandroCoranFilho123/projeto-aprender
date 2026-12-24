---
skill: mat10-interpretacao-geometrica-de-sistemas
title: "Interpretação geométrica de sistemas"
---

Cada equação linear em duas variáveis representa uma **reta** no plano cartesiano. Resolver o sistema é encontrar o ponto (ou pontos) que pertencem a todas as retas ao mesmo tempo — ou seja, a **interseção** delas.

Essa visão geográfica ajuda a entender por que um sistema pode ter uma, nenhuma ou infinitas soluções.

### Notação

No plano, uma reta se escreve como $y = mx + b$ (ou $ax + by = c$). Para um sistema

$$
\begin{cases}
y = m_1x + b_1\\
y = m_2x + b_2
\end{cases}
$$

a coordenada $x$ do ponto de encontro é obtida igualando as duas expressões de $y$:

$$
m_1x + b_1 = m_2x + b_2
$$

### Exemplo passo a passo

Onde se encontram as retas

$$
y = 2x \qquad\text{e}\qquad y = 6 - x
$$

?

Iguale as expressões de $y$:

$$
2x = 6 - x \\
3x = 6 \\
x = 2
$$

Substitua $x = 2$ em qualquer uma das equações:

$$
y = 2\cdot 2 = 4
$$

O ponto de encontro é $(2, 4)$. Conferindo na segunda reta: $y = 6 - 2 = 4$ ✓.

### Os três casos geométricos

| Configuração das retas | Solução do sistema | Classificação |
|---|---|---|
| Retas concorrentes (cruzam em um ponto) | Um ponto | Possível e determinado |
| Retas paralelas distintas | Nenhum ponto | Impossível |
| Retas coincidentes (a mesma reta) | Infinitos pontos | Possível e indeterminado |

No espaço, a analogia usa planos: três planos podem se encontrar em um ponto (solução única), em uma reta (infinitas soluções) ou não se encontrar em ponto comum (nenhuma solução).

### Erros comuns

- Acreditar que duas retas sempre se cruzam; retas paralelas distintas não se encontram.
- Confundir "paralelas" com "coincidentes": ambas não cruzam em um único ponto, mas as coincidentes têm infinitas soluções.
- Esquecer que, no espaço, dois planos não paralelos se intersectam em uma reta, não em um ponto.

A seguir vem a **classificação formal** dos sistemas (possível determinado, possível indeterminado, impossível).
