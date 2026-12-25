---
skill: mat15-lei-dos-cossenos
title: "Lei dos cossenos"
---

A **lei dos cossenos** generaliza o teorema de Pitágoras para triângulos de qualquer tipo. Relaciona os três lados com o cosseno do ângulo incluído entre dois deles.

**Neste tópico:** resolver triângulos não retângulos usando a lei dos cossenos, nos casos LAL e LLL.

### Fórmula

Para o lado $a$, oposto ao ângulo $A$:

$$
a^2=b^2+c^2-2bc\cos A
$$

Análogamente para $b$ e $c$, permutando os vértices.

### Quando usar

- **LAL**: dois lados e o ângulo entre eles — determina o triângulo de forma única (sem ambiguidade);
- **LLL**: os três lados — também determina o triângulo de forma única.

Se $A=90^\circ$, então $\cos A=0$ e a fórmula se reduz a $a^2=b^2+c^2$ (Pitágoras).

**Exemplo.** Com $b=c=2$ e $A=60^\circ$, qual é $a^2$?

$$
a^2=2^2+2^2-2(2)(2)\cos60^\circ
=4+4-8\cdot\frac12
=8-4=4
$$

Logo $a=2$: o triângulo é equilátero de lado 2.

### Erros comuns

- Esquecer o termo $-2bc\cos A$ e aplicar Pitágoras diretamente a um triângulo não retângulo.
- Usar o ângulo não incluído na fórmula da lei dos cossenos (ela exige o ângulo entre os dois lados conhecidos).
- Confundir o sinal do termo do cosseno: é sempre menos ($-2bc\cos A$).
