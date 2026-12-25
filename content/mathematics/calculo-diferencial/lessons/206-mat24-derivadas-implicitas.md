---
skill: mat24-derivadas-implicitas
title: "Derivadas implícitas"
---

Nem toda relação entre $x$ e $y$ pode ser escrita como $y = f(x)$. Por exemplo, a circunferência $x^2 + y^2 = 25$ mistura as duas variáveis. A **derivação implícita** permite calcular $\dfrac{dy}{dx}$ sem isolar $y$, tratando $y$ como uma função de $x$.

**Neste tópico:** derivar relações entre variáveis sem isolar explicitamente uma delas. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **intermediário**.

### Notação

Ao derivar um termo com $y$ em relação a $x$, aparece o fator $y' = \dfrac{dy}{dx}$ (regra da cadeia):

$$
(y^2)' = 2y \cdot y'
$$

$$
(y^3)' = 3y^2 \cdot y'
$$

### Exemplo passo a passo

Derive $x^2 + y^2 = 25$ em relação a $x$ e encontre $y'$ no ponto $(3, 4)$.

Derive termo a termo:

- $(x^2)' = 2x$.
- $(y^2)' = 2y \cdot y'$ (cadeia: $y$ é função de $x$).
- $(25)' = 0$.

$$
2x + 2y \cdot y' = 0
$$

Isolando $y'$:

$$
2y \cdot y' = -2x \quad \Rightarrow \quad y' = -\frac{x}{y}
$$

No ponto $(3, 4)$:

$$
y' = -\frac{3}{4}
$$

A tangente à circunferência nesse ponto tem coeficiente angular $-\frac{3}{4}$.

### Erros comuns

- **Esquecer o fator $y'$ nos termos com $y$:** $(y^2)' \neq 2y$; é $2y \cdot y'$.
- **Esquecer a cadeia em funções de $y$:** $(\ln y)' = \dfrac{1}{y} \cdot y'$.
- **Confundir o sinal:** $2x + 2y\,y' = 0$ leva a $y' = -\dfrac{x}{y}$ (sinal negativo).

### Conexão com o próximo tópico

Com a derivada em mãos, passamos a **aplicações** (skill 301): velocidade, aceleração e taxas de variação em problemas reais.
