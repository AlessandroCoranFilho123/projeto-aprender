---
skill: mat08-discriminante
title: "Discriminante"
---

No skill anterior você aplicou a fórmula de Bhaskara sem se perguntar o que ela "odia" e o que ela "ama". A expressão sob o sinal de raiz,

$$
\Delta = b^2 - 4ac,
$$

chama-se **discriminante** — "discriminar" aqui é distinguir: é ela que **discrimina** os tipos de raiz de uma equação quadrática $ax^2 + bx + c = 0$ (com $a \neq 0$), **antes** de qualquer cálculo de raiz. Basta olhar o sinal de $\Delta$.

### Os três casos

Na fórmula de Bhaskara,

$$
x = \frac{-b \pm \sqrt{\Delta}}{2a},
$$

tudo depende de $\sqrt{\Delta}$:

- **$\Delta > 0$:** a raiz quadrada de um número positivo existe em dois valores ($\pm$), logo a equação tem **duas raízes reais distintas**.
- **$\Delta = 0$:** a raiz de zero é zero; o $\pm$ deixa de produzir nada e as duas raízes coincidem: **uma única raiz real (dupla)**, $x = \frac{-b}{2a}$.
- **$\Delta < 0$:** não existe raiz quadrada de número negativo nos reais: **nenhuma raiz real** (as duas raízes são complexas conjugadas).

### Leitura geométrica

O gráfico de $y = ax^2 + bx + c$ é uma **parábola**. As raízes da equação são os pontos onde ela **corta o eixo $x$**:

- $\Delta > 0$: a parábola atravessa o eixo $x$ em dois pontos;
- $\Delta = 0$: a parábola **toca** o eixo $x$ no vértice (um único ponto de contato);
- $\Delta < 0$: a parábola "voa" acima ou abaixo do eixo $x$ e nunca o toca.

Essa imagem mental ajuda a conferir qualquer resultado: se você calcular duas raízes para uma equação com $\Delta < 0$, algo deu errado.

### Exemplos passo a passo

**Exemplo 1.** Qual é o tipo de raiz de $x^2 - 5x + 6 = 0$?

1. Coeficientes: $a = 1$, $b = -5$, $c = 6$.
2. $\Delta = (-5)^2 - 4 \times 1 \times 6 = 25 - 24 = 1 > 0$.
3. Duas raízes reais distintas. De fato, Bhaskara dá $x = \frac{5 \pm 1}{2}$, ou seja, $x = 3$ e $x = 2$ ✓.

**Exemplo 2.** E $x^2 + x + 1 = 0$?

1. $\Delta = 1^2 - 4 \times 1 \times 1 = 1 - 4 = -3 < 0$.
2. **Nenhuma raiz real**: não existe $x$ real com $x^2 + x + 1 = 0$ (a parábola fica sempre acima do eixo $x$).

**Exemplo 3.** E $x^2 - 4x + 4 = 0$?

1. $\Delta = 16 - 16 = 0$.
2. **Raiz dupla**: $x = \frac{-(-4)}{2 \times 1} = 2$. E de fato $x^2 - 4x + 4 = (x - 2)^2$ ✓.

**Exemplo 4 (com $a \neq 1$ e $c$ negativo).** E $x^2 - 2x - 3 = 0$?

1. $\Delta = (-2)^2 - 4 \times 1 \times (-3) = 4 + 12 = 16 > 0$: duas raízes reais distintas.
2. Bhaskara: $x = \frac{2 \pm 4}{2}$, logo $x = 3$ e $x = -1$.
3. Conferência por Vieta: soma $= 3 + (-1) = 2 = -\frac{b}{a}$ ✓ e produto $= -3 = \frac{c}{a}$ ✓.

### Discriminante sem resolver

Uma aplicação típica: dada uma equação, **classificar** as raízes sem calculá-las. Exemplo: em $2x^2 - 4x + 2 = 0$, $\Delta = 16 - 16 = 0$ → raiz dupla ($x = 1$; note que $2x^2 - 4x + 2 = 2(x-1)^2$). Em $x^2 + 6x + 9 = 0$, $\Delta = 36 - 36 = 0$ → raiz dupla ($x = -3$; é $(x+3)^2$). Quadrados perfeitos no lado direito sempre dão $\Delta = 0$.

### Erros comuns

- **Esquecer o sinal dentro de $\Delta$.** Em $x^2 - 2x - 3$, o termo é $-4ac = -4 \times 1 \times (-3) = +12$: menos com menos dá mais. É o erro que mais troca o gabarito.
- **Elevar $b$ negativo ao quadrado com ressalva.** $(-5)^2 = 25$, sempre positivo: o quadrado de $b$ nunca contribui com sinal negativo.
- **Trocar a conclusão dos casos.** $\Delta > 0$ é duas raízes **distintas**; $\Delta = 0$ é raiz **única (dupla)** — não "uma raiz só" no sentido de "das duas uma se perde", mas sim duas raízes iguais.
- **Achar que $\Delta < 0$ significa "equação sem solução em todo o universo".** Em $\mathbb{C}$ sempre há duas raízes; a frase correta é "nenhuma raiz **real**".
- **Calcular $\Delta$ com coeficientes desalinhados.** Antes de tudo, escreva a equação na forma $ax^2 + bx + c = 0$ e leia $a$, $b$, $c$ **com os sinais**.

### E agora?

O discriminante é a ferramenta que você vai reutilizar em vários disfarces: nas **equações biquadradas** (próximo skill), a equação em $x^4$ se transforma, por substituição, numa equação do segundo grau em $y$ — e é o $\Delta$ dessa equação em $y$ que decide quantas raízes reais a biquadrada terá.