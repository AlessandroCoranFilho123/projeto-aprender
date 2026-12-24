---
skill: mat09-inequacoes-com-multiplas-variaveis
title: "Inequações com múltiplas variáveis"
---

Uma **inequação com múltiplas variáveis** envolve duas ou mais incógnitas, como $x + y < 5$ ou $2x + y \leq 6$. Diferente de uma inequação em uma variável, cuja solução é um intervalo na reta numérica, a solução aqui é uma **região do plano cartesiano**: todos os pares $(x, y)$ que tornam a desigualdade verdadeira. Essa é a base da programação linear e de restrições em problemas de otimização.

### Notação e método de resolução

Dada uma inequação em $x$ e $y$:

1. Trace a **reta fronteira**, obtida trocando o sinal de desigualdade por igualdade (ex.: $x + y < 5$ tem fronteira $x + y = 5$).
2. Decida se a fronteira pertence à solução:
   - Inequação estrita ($<$ ou $>$): a fronteira **não** pertence (traçado tracejado).
   - Inequação não estrita ($\leq$ ou $\geq$): a fronteira pertence (traçado sólido).
3. Escolha um ponto de teste não sobre a reta (geralmente a origem $(0,0)$) e verifique se ele satisfaz a inequação. O lado que contém o ponto de teste é a região-solução.
4. Para um **sistema**, a solução é a interseção das regiões de cada inequação.

### Exemplo passo a passo

Represente a solução de $x + y < 5$ no plano.

1. A fronteira é a reta $x + y = 5$ (intercepta os eixos em $(5, 0)$ e $(0, 5)$).
2. A desigualdade é estrita ($<$), então a fronteira **não** pertence: traçado tracejado.
3. Teste a origem $(0, 0)$: $0 + 0 = 0 < 5$, verdadeiro. Então a região que contém a origem é a solução: o semiplano **abaixo e à esquerda** da reta $x + y = 5$.

Resolva o sistema:

$$
\begin{cases}
x + y \leq 6 \\
x \geq 0 \\
y \geq 0
\end{cases}
$$

1. $x + y \leq 6$: semiplano abaixo da reta $x + y = 6$, fronteira incluída (sólida).
2. $x \geq 0$: à direita do eixo $y$ (inclusive o eixo).
3. $y \geq 0$: acima do eixo $x$ (inclusive o eixo).
4. A interseção das três regiões é um **triângulo no primeiro quadrante**, com vértices em $(0, 0)$, $(6, 0)$ e $(0, 6)$.

### Erros comuns

- Falar de **intervalos na reta** quando há duas variáveis: a solução é uma região do plano, não um semieixo.
- Esquecer que em inequações estritas a fronteira não pertence à solução: o traçado deve ser tracejado.
- Confundir qual lado da reta é a solução: sempre teste um ponto (como a origem) para confirmar.

### Conexão com o tema

Com isso, o tema de inequações é fechado: do básico (primeiro grau e reta numérica) ao avançado (múltiplas variáveis e regiões no plano), cada skill adiciona uma camada de modelagem de restrições do mundo real.
