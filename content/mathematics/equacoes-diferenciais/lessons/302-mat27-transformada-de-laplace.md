---
skill: mat27-transformada-de-laplace
title: "Transformada de Laplace"
---

A transformada de Laplace converte uma função do tempo $y(t)$ em uma função da variável $s$, transformando derivadas em expressões algébricas. Assim, resolver uma EDO vira resolver uma equação algébrica para a transformada $Y(s)$ e, em seguida, inverter a transformada para obter $y(t)$.

### Contexto

É especialmente útil para problemas de valor inicial com coeficientes constantes e para entradas discontinuas ou impulsos (função degrau de Dirac). Como a transformada da derivada traz o valor inicial $y(0)$, as condições iniciais entram naturalmente no método, sem precisar encontrar a solução geral primeiro.

### Notação

- $\mathcal{L}\{y(t)\} = Y(s) = \int_0^\infty e^{-st}y(t)\,dt$.
- Derivada: $\mathcal{L}\{y'\} = sY(s) - y(0)$; mais geralmente $\mathcal{L}\{y''\} = s^2Y(s) - sy(0) - y'(0)$.
- $\mathcal{L}\{1\} = \dfrac{1}{s}$, $\mathcal{L}\{e^{at}\} = \dfrac{1}{s-a}$ (para $s > a$).
- $\mathcal{L}\{\sin(at)\} = \dfrac{a}{s^2 + a^2}$, $\mathcal{L}\{\cos(at)\} = \dfrac{s}{s^2 + a^2}$.
- $\mathcal{L}\{t^n\} = \dfrac{n!}{s^{n+1}}$.
- Linearidade: $\mathcal{L}\{c_1y_1 + c_2y_2\} = c_1\mathcal{L}\{y_1\} + c_2\mathcal{L}\{y_2\}$.

### Exemplo resolvido passo a passo

Calcule $\mathcal{L}\{t^3\}$.

1. Use a fórmula da potência: $\mathcal{L}\{t^n\} = \dfrac{n!}{s^{n+1}}$.
2. Com $n = 3$: $n! = 3! = 3 \times 2 \times 1 = 6$ e $s^{n+1} = s^4$.
3. Logo:
   $$
   \mathcal{L}\{t^3\} = \dfrac{6}{s^4}.
   $$

O numerador é $6$ e a potência de $s$ no denominador é $4$ (como pede a questão numérica associada).

### Erros comuns

- **Esquecer o valor inicial $y(0)$ em $\mathcal{L}\{y'\} = sY(s) - y(0)$.** O termo $-y(0)$ é essencial quando há condição inicial não nula.
- **Confundir seno e cosseno.** $\mathcal{L}\{\sin(at)\}$ tem $a$ no numerador; $\mathcal{L}\{\cos(at)\}$ tem $s$ no numerador.
- **Esquecer o domínio de convergência.** $\mathcal{L}\{e^{at}\} = 1/(s-a)$ vale apenas para $s > a$.
- **Achar que toda função tem transformada de Laplace.** Nem toda função tem transformada (precisa ser de ordem exponencial e integrável contra $e^{-st}$).

### Ligação com os pré-requisitos

Requisita sistemas de equações diferenciais (301): matriz exponencial e soluções do tipo $e^{\lambda t}$, que são justamente as funções cujas transformadas são racionais em $s$. Aqui a derivada vira álgebra, o que permite resolver EDOs (e sistemas) pelo caminho algébrico, antes de aplicar a EDP e suas equações clássicas (303).
