---
skill: mat15-identidades-trigonometricas-fundamentais
title: "Identidades trigonométricas fundamentais"
---

As **identidades trigonométricas** são igualdades válidas para todo valor do ângulo (no domínio das funções envolvidas). Elas permitem simplificar expressões, resolver equações e calcular uma razão a partir de outra.

**Neste tópico:** utilizar a identidade fundamental, suas derivadas, arcos duplos e a fórmula de adição do cosseno.

### Identidade fundamental

Pitágoras na circunferência unitária ($x^2+y^2=1$, com $x=\cos\theta$, $y=\sin\theta$):

$$
\sin^2\theta+\cos^2\theta=1
$$

Dela derivam, dividindo por $\cos^2\theta$ ou $\sin^2\theta$:

$$
1+\tan^2\theta=\sec^2\theta,\qquad
1+\cot^2\theta=\csc^2\theta
$$

**Exemplo.** Se $\sin x=\frac35$ e $x$ é agudo, qual é $\cos x$?

$$
\cos^2x=1-\sin^2x=1-\left(\frac35\right)^2=1-\frac9{25}=\frac{16}{25}
$$

Como $x$ é agudo, $\cos x>0$, então $\cos x=\frac45$.

### Arcos duplos

$$
\sin(2x)=2\sin x\cos x
$$

$$
\cos(2x)=\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1
$$

**Exemplo.** Calcule $\sin(2x)$ sabendo que $\sin x=\frac35$ e $\cos x=\frac45$ ($x$ agudo).

$$
\sin(2x)=2\cdot\frac35\cdot\frac45=\frac{24}{25}
$$

### Fórmula de adição para o cosseno

$$
\cos(x+y)=\cos x\cos y-\sin x\sin y
$$

Note o sinal de menos: contrasta com a fórmula do seno, $\sin(x+y)=\sin x\cos y+\cos x\sin y$.

### Erros comuns

- Acreditar que $\cos(x+y)=\cos x+\cos y$: o cosseno de uma soma **não** é a soma dos cossenos.
- Escrever $\sin^2x+\cos^2x=0$ ou qualquer valor diferente de 1.
- Esquecer o sinal ao tirar a raiz quadrada de $\cos^2x$: o quadrante do ângulo decide o sinal de $\cos x$.
