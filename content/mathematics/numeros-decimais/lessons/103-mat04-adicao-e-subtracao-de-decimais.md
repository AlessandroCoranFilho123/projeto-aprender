---
skill: mat04-adicao-e-subtracao-de-decimais
title: "Adição e subtração de decimais"
---

Somar e subtrair decimais usa o mesmo algoritmo de colunas dos números naturais — transportes e empréstimos funcionam exatamente igual. Há apenas uma regra a mais, e ela é a chave de tudo: **alinhe os números pela vírgula**.

### Por que alinhar pela vírgula

Só somamos grandezas da mesma unidade: dezenas com dezenas, centenas com centenas. Nos decimais isso significa décimos com décimos, centésimos com centésimos. Alinhar as vírgulas é justamente o que garante isso — cada algarismo fica na coluna da sua casa:

$$
\begin{array}{r}
3{,}75\\
+ 1{,}20\\
\hline
4{,}95
\end{array}
$$

Se você alinhar pela direita sem igualar as casas (o caso clássico de $1{,}25 + 2{,}4$), vai somar décimos com centésimos — e o resultado sai errado.

### O método, passo a passo

Para calcular $a + b$ (ou $a - b$) com decimais:

1. **Iguale as casas decimais**: complete com zeros à direita o número que tem menos casas (isso não altera o valor).
2. **Alinhe as vírgulas** em colunas.
3. **Calcule como naturais**, com transporte (na adição) ou empréstimo (na subtração).
4. **Baixe a vírgula** no resultado, na mesma coluna das vírgulas de cima.

### Exemplo 1: adição

Calcule $3{,}75 + 1{,}2$.

1. Iguale as casas: $1{,}2 = 1{,}20$.
2. Colunas, da direita para a esquerda: centésimos $5 + 0 = 5$; décimos $7 + 2 = 9$; unidades $3 + 1 = 4$.

$$
\begin{array}{r}
3{,}75\\
+ 1{,}20\\
\hline
4{,}95
\end{array}
$$

$$
3{,}75 + 1{,}2 = 4{,}95
$$

### Exemplo 2: subtração com empréstimo em cascata

Calcule $10 - 3{,}75$.

Escreva $10$ como $10{,}00$ e subtraia da direita para a esquerda:

$$
\begin{array}{r}
10{,}00\\
- 3{,}75\\
\hline
6{,}25
\end{array}
$$

1. Centésimos: $0 - 5$ não dá. Os décimos também são $0$, então o empréstimo corre em cascata a partir das unidades: a casa das unidades "empresta" e a cadeia chega às centésimos, que valem $10$.
2. Centésimos: $10 - 5 = 5$. Décimos: $9 - 7 = 2$. Unidades: $9 - 3 = 6$.
3. Resultado: $6{,}25$.

Confira pela operação inversa: $6{,}25 + 3{,}75 = 10{,}00$. Sempre que possível, faça essa conferência — ela pega quase todo erro de vírgula.

### Exemplo 3: subtração que exige completar com zeros

Calcule $5{,}4 - 2{,}65$.

1. Iguale as casas: $5{,}4 = 5{,}40$.
2. Colunas: centésimos $10 - 5 = 5$ (com empréstimo); décimos $3 - 6$ não dá, empresta: $13 - 6 = 7$; unidades $4 - 2 = 2$.

$$
5{,}4 - 2{,}65 = 5{,}40 - 2{,}65 = 2{,}75
$$

### Estimativa: sua rede de segurança

Antes do cálculo exato, arredonde e faça uma conta "de ballpark": $3{,}75 + 1{,}2$ é "quase $4 + 1 = 5$", e $4{,}95$ está perto de $5$ — plausível. $10 - 3{,}75$ é "quase $10 - 4 = 6$", e $6{,}25$ confere. Se aparecesse $13{,}75$ ou $0{,}625$, você saberia na hora que a vírgula saiu do lugar.

### Erros comuns

- **Não alinhar pela vírgula** (ou alinhar pela direita quando as casas diferem): nisso, décimos são somados com centésimos.
- **Esquecer de completar com zeros antes de calcular**: $1{,}25 + 2{,}4$ precisa do $2{,}4 = 2{,}40$.
- **Posicionar a vírgula do resultado "contando dígitos"**: ela desce na mesma coluna das vírgulas de cima, nunca em outro lugar.
- **Errar o empréstimo** na subtração — e não conferir com a operação inversa (adição).

### E agora?

Com o algoritmo de colunas dominado, o próximo passo é a multiplicação — lá, em vez de alinhar a vírgula, você vai **contar** casas decimais para posicionar o ponto final.
