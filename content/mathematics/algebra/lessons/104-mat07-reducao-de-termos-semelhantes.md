---
skill: mat07-reducao-de-termos-semelhantes
title: "Redução de termos semelhantes"
---

No skill anterior você aprendeu a identificar termos semelhantes. Este skill usa essa identificação para **simplificar** expressões: juntar o que pode ser somado e deixar o que não pode como está. É a operação mais básica (e mais cobrada) da álgebra.

### A ideia: só somamos "da mesma espécie"

Na aritmética, $3 \text{ maçãs} + 5 \text{ maçãs} = 8 \text{ maçãs}$, mas $3 \text{ maçãs} + 5 \text{ laranjas}$ não vira nada contável. Na álgebra é igual:

$$
3x + 5x = 8x \qquad \text{mas} \qquad 3x + 5y \text{ não reduz}
$$

**Reduzir** (ou "reduzir termos semelhantes") significa somar ou subtrair apenas termos com a **mesma parte literal**.

### Por que funciona: a distributiva

A justificativa é a propriedade distributiva, vista em Fundamentos:

$$
3x + 5x = (3 + 5)x = 8x
$$

O $x$ é "o mesmo em todos": o que muda são os coeficientes. Por isso a regra é curtíssima:

> **Some (ou subtraia) os coeficientes. A parte literal fica intacta.**

### Exemplos passo a passo

**Exemplo 1.** Reduza $3x + 2x - 4 + 5$.

1. Termos com $x$: $3x + 2x = 5x$.
2. Termos constantes: $-4 + 5 = 1$.
3. Resultado: $5x + 1$.

**Exemplo 2.** Reduza $9y - 4y + y$.

1. O $y$ "sozinho" tem coeficiente $1$: ele conta como $1y$.
2. Coeficientes: $9 - 4 + 1 = 6$.
3. Resultado: $6y$.

**Exemplo 3.** Reduza $3x^2 + 5x^2$.

1. Partes literais idênticas ($x^2$): são semelhantes.
2. Coeficientes: $3 + 5 = 8$. O expoente **não** se soma: continua $x^2$.
3. Resultado: $8x^2$.

**Exemplo 4.** $4x + 3y$ pode reduzir?

Não: $x$ e $y$ são letras diferentes. A expressão já está na forma mais simples.

### Reduzir × multiplicar: não confunda

Somar termos semelhantes **não** é multiplicar monômios:

- Soma: $3x + 5x = 8x$ (coeficientes somam, expoente não aparece).
- Multiplicação: $3x \times 5x = 15x^2$ (coeficientes multiplicam e expoentes somam).

Essa diferença será aprofundada no skill de Monômios; por enquanto, guarde a regra: **na adição, a parte literal não muda**.

### Erros comuns

- **Somar expoentes na adição:** $3x + 5x$ **não** é $8x^2$. Expoente só muda na multiplicação.
- **Juntar termos de espécies diferentes:** $4x + 3y \ne 7xy$ e $\ne 7x$.
- **Esquecer o $x$ "sozinho":** em $9y - 4y + y$, o último termo vale $1y$ — a conta dos coeficientes é $9 - 4 + 1$.
- **Perder o sinal:** $3x - 5x = -2x$, não $2x$. O coeficiente resultado carrega o sinal de quem "vencia".

### E agora?

Com expressões já reduzidas, podemos operar com expressões de **um termo só** — os monômios — incluindo multiplicação e divisão, onde os expoentes finalmente mudam. É o próximo skill da trilha (nível intermediário).
