---
skill: mat02-numeros-complexos
title: "Números complexos (ℂ)"
---

Os números reais fecham a reta numérica, mas não fecham tudo: a equação

$$
x^2 + 1 = 0
$$

não tem solução real, pois nenhum número real ao quadrado dá $-1$. Os **números complexos** são a ampliação que resolve esse caso (e muitos outros). Nesta lição você vai ver a motivação histórica, a definição da unidade imaginária $i$, as partes real e imaginária de um complexo e o plano de Argand, onde cada complexo vira um ponto.

### A motivação: uma equação sem solução real

Reescrevendo a equação problemática: $x^2 = -1$. Na reta real isso é impossível — quadrados são sempre $\ge 0$. A saída histórica (século XVI, depois consolidada no XVIII) foi **definir** um novo número, a **unidade imaginária**, com a propriedade exata:

$$
i^2 = -1
$$

Com ela, a equação ganha soluções: $x = i$ e $x = -i$, pois $i^2 = -1$ e $(-i)^2 = (-1)^2 i^2 = i^2 = -1$. Note que "$i$" não é "menos real que zero": é só mais um número, com uma regra de multiplicação nova.

### A forma algébrica: $z = a + bi$

Um **número complexo** na forma algébrica é

$$
z = a + bi, \qquad a, b \in \mathbb{R}
$$

- $a = \operatorname{Re}(z)$ é a **parte real** de $z$.
- $b = \operatorname{Im}(z)$ é a **parte imaginária** de $z$ — e atenção: a parte imaginária é o número $b$, **sem** o $i$. Em $3 + 4i$, a parte imaginária é $4$, não "$4i$".

Dois complexos são **iguais** quando parte real e parte imaginária coincidem:

$$
a + bi = c + di \iff a = c \text{ e } b = d
$$

Classificações úteis (casos-limite dentro de ℂ):

- Se $b = 0$, então $z = a$ é **real**. Exemplo: $2 + 0i = 2$. Logo $\mathbb{R} \subset \mathbb{C}$.
- Se $a = 0$ e $b \ne 0$, então $z = bi$ é **imaginário puro**. Exemplo: $5i = 0 + 5i$.
- Caso geral ($a \ne 0$ e $b \ne 0$): complexo "próprio", como $3 + 4i$.

### O plano de Argand: complexos como pontos

Se $z = a + bi$ tem **dois** componentes reais, ele merece **dois** eixos. O **plano complexo** (ou plano de Argand) faz isso: eixo horizontal para a parte real, eixo vertical para a parte imaginária. Cada complexo $a + bi$ vira o ponto $(a, b)$:

- $3 + 4i$ → ponto $(3, 4)$;
- $-2 - 7i$ → ponto $(-2, -7)$ (terceiro quadrante: parte real e imaginária negativas);
- Reais vivem sobre o eixo horizontal: $5 = 5 + 0i$ → ponto $(5, 0)$.

Essa leitura geométrica é a ponte com o próximo skill: no plano, todo complexo tem uma **distância à origem** (o módulo) e uma **direção** (o argumento) — as coordenadas da forma polar.

### Raízes de números negativos

A definição $i^2 = -1$ permite extrair raízes quadradas de negativos. Exemplo:

$$
\sqrt{-4} = \sqrt{4} \cdot \sqrt{-1} = 2i
$$

Conferindo: $(2i)^2 = 2^2 \cdot i^2 = 4 \cdot (-1) = -4$ ✓. Em ℂ, todo número não nulo tem raízes quadradas — em ℝ, só os não negativos tinham.

### Exemplos

**Exemplo 1.** Dê a parte real e a parte imaginária de $-2 - 7i$.

Escreva na forma $a + bi$: $-2 + (-7)i$. Então $\operatorname{Re}(z) = -2$ e $\operatorname{Im}(z) = -7$. Os sinais fazem parte dos números — a parte imaginária **não** é $7$.

**Exemplo 2.** Resolva $x^2 + 4 = 0$ em ℂ.

$x^2 = -4$. Como $\sqrt{-4} = 2i$, as soluções são $x = 2i$ e $x = -2i$. (Conferindo: $(\pm 2i)^2 = 4i^2 = -4$ ✓.)

**Exemplo 3.** Classifique $2 + 0i$, $5i$ e $-7$.

- $2 + 0i = 2$: parte imaginária zero → **real** (e complexo, pois ℝ ⊂ ℂ).
- $5i = 0 + 5i$: parte real zero → **imaginário puro**.
- $-7 = -7 + 0i$: **real**.

### Erros comuns

- **Responder a parte imaginária com o $i$ junto**: em $3 + 4i$, $\operatorname{Im} = 4$, não $4i$.
- **Perder o sinal**: em $-2 - 7i$, as partes são $-2$ e $-7$; o sinal pertence ao número.
- **Esquecer que $i^2 = -1$** (e não $1$, nem "$i^2$ não dá nada"): é essa troca que viabiliza tudo.
- **Achar que complexo "não é número de verdade"**: ℝ ⊂ ℂ; todo real é complexo com parte imaginária $0$, e as operações novas se aplicam a todos.
- **Calcular $(2i)^2 = 4i$**: potência distribui sobre o produto: $(2i)^2 = 4i^2 = -4$.
- **Supor que $i$ é maior que $-i$ ou comparável**: em ℂ não há ordem compatível com as operações ("maior que" só faz sentido no eixo real).

### E agora?

Com a forma algébrica $z = a + bi$ em mãos, o plano de Argand convida a uma segunda coordenada: distância e ângulo. O próximo skill traduz cada complexo entre a forma **algébrica** e a forma **trigonométrica/polar** — módulo e argumento.
