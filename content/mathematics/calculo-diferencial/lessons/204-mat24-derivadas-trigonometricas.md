---
skill: mat24-derivadas-trigonometricas
title: "Derivadas trigonométricas"
---

As funções seno, cosseno e tangente aparecem em todo lugar (ondas, oscilações, movimento circular). Suas derivadas formam um par clássico que vale a pena decorar, e a regra da cadeia as estende para ângulos compostos.

**Neste tópico:** calcular derivadas de funções trigonométricas. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **intermediário**.

### Notação

$$
(\sin x)' = \cos x
$$

$$
(\cos x)' = -\sin x
$$

$$
(\tan x)' = \sec^2 x = \frac{1}{\cos^2 x}
$$

Repare no **sinal negativo** do cosseno: ele reflete que o cosseno decresce após $x=0$.

### Exemplo passo a passo

Derive $f(x) = \sin(3x)$.

Aqui há composição: função externa $\sin(u)$ e interna $u = 3x$. Pela regra da cadeia:

$$
f'(x) = \cos(3x) \cdot (3x)' = \cos(3x) \cdot 3 = 3\cos(3x)
$$

$$
f'(x) = 3\cos(3x)
$$

### Erros comuns

- **Esquecer o sinal negativo na derivada do cosseno:** $(\cos x)' = -\sin x$, não $\sin x$.
- **Esquecer a cadeia em ângulos compostos:** $(\sin(3x))' \neq \cos(3x)$; o fator $3$ de dentro deve multiplicar.
- **Confundir derivada da tangente:** $(\tan x)' = \sec^2 x$, não $\tan x$ nem $\sec x$.

### Conexão com o próximo tópico

Depois das trigonométricas vêm as funções **exponenciais e logarítmicas** (skill 205), cuja derivada também segue padrões simples ($e^x$ e $\ln x$).
