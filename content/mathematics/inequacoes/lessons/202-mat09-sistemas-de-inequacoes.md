---
skill: mat09-sistemas-de-inequacoes
title: "Sistemas de inequações"
---

Um **sistema de inequações** é um conjunto de duas ou mais desigualdades que devem ser satisfeitas **ao mesmo tempo** pela mesma incógnita (ou incógnitas). A solução do sistema não é a união das soluções de cada uma, mas a **interseção**: os valores que funcionam para todas as inequações simultaneamente. Isso aparece, por exemplo, quando um produto precisa custar entre R$ 20 e R$ 50 (duas restrições ao mesmo tempo: preço $\geq 20$ e preço $\leq 50$).

### Notação e método de resolução

Para um sistema de inequações em uma variável:

1. Resolva cada inequação separadamente, obtendo um conjunto-solução (geralmente um intervalo).
2. Faça a **interseção** dos conjuntos: fique apenas com o que é comum a todos.
3. Se a interseção for vazia, o sistema não tem solução.

A interseção de intervalos da reta real é sempre um intervalo (possivelmente vazio ou um único ponto).

### Exemplo passo a passo

Resolva o sistema:

$$
\begin{cases}
x > 1 \\
x < 5
\end{cases}
$$

1. Primeira inequação: $x > 1$ → intervalo $(1, +\infty)$.
2. Segunda inequação: $x < 5$ → intervalo $(-\infty, 5)$.
3. Interseção: valores maiores que 1 **e** menores que 5:

$$
1 < x < 5
$$

Intervalo: $(1, 5)$.

Exemplo de sistema sem solução:

$$
\begin{cases}
x < 2 \\
x > 5
\end{cases}
$$

Nenhum número é ao mesmo tempo menor que 2 e maior que 5. A interseção é vazia: $(-\infty, 2) \cap (5, +\infty) = \varnothing$.

Exemplo com limites incluídos:

$$
\begin{cases}
x \geq -2 \\
x < 3
\end{cases}
$$

Interseção: $[-2, 3)$ — fecha em $-2$, abre em 3.

### Erros comuns

- Fazer a **união** em vez da interseção: "ou" entre condições ampliaria a solução; "e" (sistema) restringe.
- Acreditar que todo sistema tem solução: sistemas incompatíveis (como $x < 2$ e $x > 5$) têm conjunto vazio.
- Esquecer se o extremo entra ou sai ($\leq$/$\geq$ vs $<$/$>$) ao formar o intervalo final.

### Conexão com o próximo skill

Com sistemas em uma variável dominados, o tema avança para inequações **fracionárias**, onde o denominador impõe restrições de domínio e a tabela de sinais se torna a ferramenta principal.
