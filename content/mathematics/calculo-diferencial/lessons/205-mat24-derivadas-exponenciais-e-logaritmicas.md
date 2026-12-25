---
skill: mat24-derivadas-exponenciais-e-logaritmicas
title: "Derivadas exponenciais e logarítmicas"
---

As funções exponencial $e^x$ e logaritmo natural $\ln x$ são centrais no cálculo. A exponencial é especial: é igual à sua própria derivada, o que a torna a base natural do crescimento e da taxa de variação.

**Neste tópico:** calcular derivadas de funções exponenciais e logarítmicas. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **intermediário**.

### Notação

$$
(e^x)' = e^x
$$

$$
(\ln x)' = \frac{1}{x}
$$

Para base geral $a > 0$:

$$
(a^x)' = a^x \ln a
$$

### Exemplo passo a passo

Derive $f(x) = \ln(3x)$.

Usando propriedades de logaritmo, $\ln(3x) = \ln 3 + \ln x$. Como $\ln 3$ é constante, sua derivada é zero:

$$
f'(x) = 0 + \frac{1}{x} = \frac{1}{x}
$$

Pela regra da cadeia diretamente: $(\ln(3x))' = \dfrac{1}{3x} \cdot 3 = \dfrac{1}{x}$, mesmo resultado.

### Erros comuns

- **Achar que $(e^x)' = x e^{x-1}$:** isso vale para potência $x^n$, não para exponencial $a^x$. $(e^x)' = e^x$.
- **Achar que $(\ln(3x))' = \frac{3}{x}$:** o $3$ de dentro se cancela com o $3$ do denominador da cadeia, dando $\frac{1}{x}$.
- **Esquecer o fator $\ln a$ na base geral:** $(2^x)' = 2^x \ln 2$, não apenas $2^x$.

### Conexão com o próximo tópico

Essas funções aparecem em relações onde $y$ não está isolado (skill 206, derivadas implícitas), e suas derivadas entram em aplicações de crescimento e decaimento.
