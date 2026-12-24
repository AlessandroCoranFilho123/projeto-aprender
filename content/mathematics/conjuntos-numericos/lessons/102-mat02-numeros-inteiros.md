---
skill: mat02-numeros-inteiros
title: "Números inteiros (ℤ)"
---

Os números naturais resolvem a contagem, mas não resolvem dívidas, temperaturas abaixo de zero nem "$3$ menos $8$". Os **números inteiros** são a primeira ampliação dos naturais: incluem os negativos e o zero. Nesta lição você vai ver a definição de ℤ, o que são oposto e módulo, e como comparar negativos sem cair nos erros clássicos.

### A definição de ℤ

$$
\mathbb{Z} = \{\ldots, -3, -2, -1, 0, 1, 2, 3, \ldots\}
$$

- Todos os naturais continuam dentro: $\mathbb{N} \subset \mathbb{Z}$ (pois $7 = 7$).
- O acréscimo são os **negativos**: $-1, -2, -3, \ldots$, os "opostos" dos naturais.
- O **zero** é o neutro: nem positivo nem negativo.

Onde os negativos aparecem no cotidiano: temperatura ($-5$ °C), saldo bancário ($-120$ reais de dívida), altitude abaixo do mar ($-40$ m), andares de um subsolo ($-2$ = segundo subsolo).

### Oposto e módulo

Para cada inteiro $a$:

- O **oposto** de $a$ é $-a$: o número que somado a $a$ dá zero. Exemplo: o oposto de $7$ é $-7$; o oposto de $-3$ é $3$. Na reta, opostos são simétricos em relação a $0$.
- O **módulo** (ou valor absoluto) de $a$, escrito $|a|$, é a **distância** de $a$ até $0$ — sempre sem sinal. Exemplos: $|-7| = 7$ e $|7| = 7$.

Regra de ouro: **módulo é distância, e distância nunca é negativa**. Número e oposto têm sempre o mesmo módulo: $|-6| = |6| = 6$.

### A reta numérica e a comparação

Na reta, vale a regra única: **à direita é maior, à esquerda é menor**.

$$
-5 \quad -4 \quad -3 \quad -2 \quad -1 \quad 0 \quad 1 \quad 2 \quad 3 \quad \rightarrow
$$

Com ela, comparações que parecem estranhas ficam evidentes:

- $-3 > -8$: na reta, $-3$ está à direita de $-8$. Em termos de dívida: dever $3$ reais é "melhor" do que dever $8$.
- Todo negativo é menor que todo positivo, e todo negativo é menor que $0$.
- Cuidado com o módulo: entre negativos, **o de maior módulo é o menor**. $|-9| = 9 > |-4| = 4$, mas $-9 < -4$.

### Operar com inteiros (o essencial)

- **Soma de sinais iguais:** soma os módulos e mantém o sinal. $(-3) + (-4) = -7$.
- **Soma de sinais diferentes:** subtrai os módulos e fica com o sinal do número de **maior módulo**. Exemplo: $3 + (-8)$ → módulos $3$ e $8$; $8 - 3 = 5$; o maior módulo é o de $-8$, logo o resultado é $-5$. Isso é justamente $3 - 8 = -5$.
- **Multiplicação e divisão:** sinais iguais dão positivo, sinais diferentes dão negativo. $(-3) \times (-4) = 12$ e $(-12) \div 4 = -3$.

### Exemplos

**Exemplo 1.** A temperatura era $-2$ °C e caiu $5$ °C. Qual é a nova temperatura?

Cair é subtrair: $-2 - 5 = -7$. Resposta: $-7$ °C. (Pense na reta: parta em $-2$ e ande $5$ unidades para a esquerda.)

**Exemplo 2.** Ordene crescentemente: $3$, $-5$, $0$, $-1$.

Da esquerda para a direita na reta: $-5 < -1 < 0 < 3$.

**Exemplo 3.** Quanto é $|-7|$?

Distância de $-7$ até $0$: **7 unidades**. Resposta: $7$.

### Erros comuns

- **Achar que $-8 > -3$** porque $8 > 3$: entre negativos, o de maior módulo é o **menor**.
- **Trocar o sinal na soma de módulos diferentes**: em $3 + (-8)$ o resultado é $-5$, não $5$ — o sinal vem do número de maior módulo.
- **Esquecer que o zero é inteiro** (e que todo inteiro é racional, pois $-5 = \frac{-5}{1}$).
- **Somar dois negativos e obter positivo**: $(-3) + (-4) = -7$, nunca $7$.
- **Confundir oposto com módulo**: o oposto de $7$ é $-7$ (com sinal); o módulo de $-7$ é $7$ (sem sinal).

### E agora?

ℤ fecha a subtração, mas a divisão ainda escapa: $1 \div 2$ não é inteiro. Para "repartir" de verdade, precisamos das frações — o próximo skill são os **números racionais (ℚ)**.
