---
skill: mat03-fracoes-algebricas
title: "Frações algébricas"
---

Uma **fração algébrica** é uma fração em que numerador e/ou denominador contêm variáveis, como $\frac{x+1}{x-2}$. As regras são as mesmas do cálculo com frações numéricas — somar, subtrair, multiplicar, dividir e simplificar — com uma exigência extra: **cuidar das condições de existência**, pois denominador não pode ser zero.

### Condições de existência

Antes de operar, determine para quais valores das variáveis o denominador zera — nesses valores a fração não existe.

- Em $\frac{x+1}{x-3}$, a condição é $x \neq 3$.
- Em $\frac{1}{x(x-2)}$, as condições são $x \neq 0$ e $x \neq 2$.

### Simplificação (o passo mais importante)

Simplifica-se apenas **fatores comuns** ao numerador e ao denominador — nunca parcelas:

$$\frac{x^2-1}{x+1} = \frac{(x-1)(x+1)}{x+1} = x-1 \quad (x \neq -1)$$

$$\frac{2x+2}{2} = \frac{2(x+1)}{2} = x+1$$

**Não vale**: $\frac{x+1}{x+2} \neq \frac{1}{2}$ (os $x$ do numerador e do denominador são parcelas, não fatores).

Para simplificar, fatore primeiro: diferença de quadrados ($a^2-b^2$), quadrado perfeito ($a^2 \pm 2ab + b^2$) ou fator comum.

### Operações

**Adição e subtração** — denominador comum (MMC dos denominadores), como com números:

$$\frac{1}{x} + \frac{1}{x+1} = \frac{(x+1) + x}{x(x+1)} = \frac{2x+1}{x(x+1)}$$

**Subtração:**

$$\frac{3}{x} - \frac{1}{x-1} = \frac{3(x-1) - x}{x(x-1)} = \frac{2x-3}{x(x-1)}$$

**Multiplicação** — multiplica numeradores e denominadores, simplificando cruzado antes:

$$\frac{x^2}{x+2} \cdot \frac{x+2}{x} = \frac{x^2(x+2)}{x(x+2)} = x \quad (x \neq 0,\ -2)$$

**Divisão** — inverte a segunda fração:

$$\frac{\frac{x^2-1}{x}}{\frac{x-1}{x^2}} = \frac{x^2-1}{x} \cdot \frac{x^2}{x-1} = \frac{(x-1)(x+1) \cdot x^2}{x(x-1)} = x(x+1) = x^2+x$$

### Exemplos completos

**Exemplo 1.** Simplifique $\dfrac{x^2-4}{x^2+4x+4}$.

Fatorando: $\frac{(x-2)(x+2)}{(x+2)^2} = \frac{x-2}{x+2}$, com $x \neq -2$.

**Exemplo 2.** Some $\dfrac{1}{x-1} + \dfrac{2}{x^2-1}$.

$x^2 - 1 = (x-1)(x+1)$, então MMC $= (x-1)(x+1)$:

$$\frac{x+1 + 2}{(x-1)(x+1)} = \frac{x+3}{(x-1)(x+1)}, \quad x \neq \pm 1$$

**Exemplo 3.** Calcule para $x = 2$: $\dfrac{x^2-1}{x-1}$.

Simplifique antes: $\frac{(x-1)(x+1)}{x-1} = x+1 = 3$ (e a condição $x \neq 1$ está satisfeita).

### Erros comuns

- **Cortar parcelas**: $\frac{x+2}{x+4} \neq \frac{2}{4}$. Só se cortam **fatores**.
- **Esquecer a condição de existência**: simplificar $\frac{x^2-1}{x-1}$ para $x+1$ exige declarar $x \neq 1$.
- **Errar o MMC em polinômios**: $x^2 - 1$ e $x - 1$ não são primos entre si; o MMC é $(x-1)(x+1)$.
- **Sinal trocado na subtração**: $\frac{1}{a} - \frac{1}{b} = \frac{b - a}{ab}$, e não $\frac{1}{a-b}$.

### Conexões

Frações algébricas são a porta de entrada da álgebra racional: aparecem em equações fracionárias, funções racionais ($\frac{P(x)}{Q(x)}$), física (resistência equivalente) e em todo cálculo com funções. Dominar a simplificação e as condições de existência aqui evita os erros mais frequentes do ensino médio.
