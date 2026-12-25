---
skill: mat24-regras-de-derivacao
title: "Regras de derivação"
---

Em vez de usar a definição da derivada (limite) a cada função, usamos **regras** que derivam diretamente dela. Elas tornam o cálculo rápido e confiável para polinômios, somas, produtos e quocientes.

**Neste tópico:** aplicar regras da potência, soma, produto e quociente. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **intermediário**.

### Notação e fórmulas

- Regra da potência: $(x^n)' = n\,x^{n-1}$.
- Regra da soma/diferença: $(f \pm g)' = f' \pm g'$.
- Múltiplo constante: $(c \cdot f)' = c \cdot f'$.
- Regra do produto: $(f \cdot g)' = f'\,g + f\,g'$.
- Regra do quociente: $\left(\dfrac{f}{g}\right)' = \dfrac{f'\,g - f\,g'}{g^2}$.

### Exemplo passo a passo

Derive $f(x) = x^3 + 2x$.

Aplique a regra da soma e da potência termo a termo:

- $(x^3)' = 3x^2$.
- $(2x)' = 2 \cdot (x)' = 2 \cdot 1 = 2$.

Somando:

$$
f'(x) = 3x^2 + 2
$$

### Erros comuns

- **Achar que $(f \cdot g)' = f' \cdot g'$:** o produto não deriva termo a termo; use $f'g + fg'$.
- **Esquecer o sinal de menos no quociente:** o numerador é $f'g - fg'$ (não $f'g + fg'$).
- **Esquecer o múltiplo constante:** $(4x^3)' = 4 \cdot 3x^2 = 12x^2$, não $3x^2$.

### Conexão com o próximo tópico

Com essas regras, você deriva funções elementares. A **regra da cadeia** (skill 203) estende o conjunto para funções compostas, como $(3x+1)^5$ e $\sin(2x)$.
