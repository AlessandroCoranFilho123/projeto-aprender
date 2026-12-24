---
skill: mat10-sistemas-sobredeterminados-e-subdeterminados
title: "Sistemas sobredeterminados e subdeterminados"
---

Nem todo sistema tem o mesmo número de equações e incógnitas. Quando há **mais equações que incógnitas**, dizemos que o sistema é **sobredeterminado** (ou superdeterminado). Quando há **menos equações que incógnitas**, é **subdeterminado**.

Esses casos aparecem na prática com frequência: medições experimentais geram mais equações do que incógnitas (sobredeterminado), e modelos com folga têm mais incógnitas do que restrições (subdeterminado).

### Notação

Para um sistema $m\times n$ (m equações, n incógnitas):

- **Sobredeterminado:** $m > n$. O posto da matriz é no máximo $n$ (número de colunas). Geralmente é incompatível; quando é, usa-se **mínimos quadrados** para encontrar a solução mais próxima.
- **Subdeterminado:** $m < n$. Há graus de liberdade; a solução geral, quando existe, contém parâmetros livres (variáveis livres).

O número de parâmetros livres é $n - \text{posto}(A)$.

### Exemplo passo a passo

Considere o sistema sobredeterminado $3\times2$

$$
\begin{cases}
x + y = 2\\
x - y = 0\\
2x + y = 5
\end{cases}
$$

As duas primeiras equações dão $x = 1, y = 1$, mas a terceira pede $2(1) + 1 = 3 \neq 5$: o sistema é **incompatível** (as três retas não se encontram em um único ponto).

Como não há solução exata, o método dos **mínimos quadrados** procura o par $(x, y)$ que minimiza o somatório dos erros ao quadrado, dando a melhor aproximação possível.

Para o caso subdeterminado, veja

$$
\begin{cases}
x + y + z = 9
\end{cases}
$$

Uma equação, três incógnitas: há $3 - 1 = 2$ parâmetros livres. Escolha $y = s$ e $z = t$ livremente; então $x = 9 - s - t$. A solução geral é $(9 - s - t, s, t)$, uma família de soluções.

### Erros comuns

- Acreditar que todo sistema sobredeterminado é impossível; ele pode ser consistente se as equações forem redundantes.
- Esquecer que, em um sistema subdeterminado, variáveis livres geram infinitas soluções (uma família, não um ponto único).
- Confundir "poucas equações" com "sem solução": subdeterminado consistente tem infinitas soluções, não nenhuma.

Este é o último skill do tema de sistemas lineares.
