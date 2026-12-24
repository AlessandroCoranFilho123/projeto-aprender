---
skill: mat10-sistemas-de-duas-equacoes
title: "Sistemas de duas equações"
---

Um **sistema linear de duas equações** reúne duas equações que devem ser satisfeitas ao mesmo tempo pelos mesmos valores de $x$ e $y$. Por exemplo, se você compra 3 maçãs e 2 bananas por 7 reais e, noutro dia, 2 maçãs e 4 bananas por 10 reais, cada compra é uma equação e o preço de cada fruta é a solução do sistema — o par $(x, y)$ que faz as duas valerem juntas.

Neste nível básico, o objetivo é entender o que significa "resolver um sistema", reconhecer os elementos envolvidos e resolver casos diretos com segurança.

### Notação

Um sistema $2\times2$ se escreve como

$$
\begin{cases}
ax + by = e\\
cx + dy = f
\end{cases}
$$

onde $a, b, c, d$ são os coeficientes das variáveis e $e, f$ são os termos independentes (lados direitos). A solução é o par $(x, y)$ que satisfaz **ambas** as equações ao mesmo tempo.

### Exemplo passo a passo

Resolva o sistema

$$
\begin{cases}
x + y = 10\\
x - y = 2
\end{cases}
$$

Some as duas equações membro a membro para eliminar $y$:

$$
(x + y) + (x - y) = 10 + 2 \quad\Longrightarrow\quad 2x = 12 \quad\Longrightarrow\quad x = 6
$$

Substitua $x = 6$ na primeira equação:

$$
6 + y = 10 \quad\Longrightarrow\quad y = 4
$$

A solução é $(6, 4)$. Conferindo na segunda equação: $6 - 4 = 2$ ✓.

### Erros comuns

- Acreditar que bastar satisfazer **uma** das equações. A solução precisa satisfazer **as duas**.
- Esquecer de substituir o valor encontrado de volta para obter a outra variável.
- Confundir a ordem do par: a solução é $(x, y)$, não $(y, x)$.

Este tópico prepara o próximo: o **método da substituição**, que isola uma variável antes de substituí-la.
