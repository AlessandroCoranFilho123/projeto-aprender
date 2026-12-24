---
skill: mat10-classificacao-de-sistemas-lineares
title: "Classificação de sistemas lineares"
---

Um sistema linear pode ser classificado de acordo com a quantidade de soluções que tem: uma solução única, infinitas soluções ou nenhuma solução. Essa classificação é feita comparando as equações entre si, sem precisar resolvê-las completamente.

### Notação

Para um sistema $2\times2$

$$
\begin{cases}
a_1x + b_1y = c_1\\
a_2x + b_2y = c_2
\end{cases}
$$

compare as razões dos coeficientes:

- Se $\dfrac{a_1}{a_2} \neq \dfrac{b_1}{b_2}$: as retas têm inclinações diferentes → se cruzam em um ponto → **possível e determinado** (solução única).
- Se $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2}$: as equações são proporcionais (mesma reta) → **possível e indeterminado** (infinitas soluções).
- Se $\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} \neq \dfrac{c_1}{c_2}$: retas paralelas distintas → **impossível** (sem solução).

Um sistema é **compatível** quando tem pelo menos uma solução (determinado ou indeterminado) e **incompatível** quando não tem nenhuma.

### Exemplo passo a passo

Classifique

$$
\begin{cases}
2x + 3y = 6\\
4x + 6y = 12
\end{cases}
$$

Calcule as razões:

$$
\frac{a_1}{a_2} = \frac{2}{4} = \frac{1}{2}, \qquad
\frac{b_1}{b_2} = \frac{3}{6} = \frac{1}{2}, \qquad
\frac{c_1}{c_2} = \frac{6}{12} = \frac{1}{2}
$$

Todas as razões são iguais ($\frac{1}{2}$): a segunda equação é o dobro da primeira, ou seja, descrevem a **mesma reta**. O sistema é **possível e indeterminado**, com infinitas soluções.

### Erros comuns

- Comparar apenas $a_1/a_2$ e $b_1/b_2$ e esquecer de verificar $c_1/c_2$ (é esse terceiro quociente que distingue indeterminado de impossível).
- Acreditar que todo sistema tem solução; sistemas impossíveis existem (retas paralelas).
- Confundir "indeterminado" com "não tem solução": indeterminado significa infinitas soluções, não nenhuma.

Em seguida vem o **escalonamento**, que resolve sistemas maiores por operações elementares entre linhas.
