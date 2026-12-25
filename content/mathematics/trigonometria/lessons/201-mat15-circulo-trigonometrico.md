---
skill: mat15-circulo-trigonometrico
title: "Círculo trigonométrico"
---

O **círculo trigonométrico** (ou circunferência unitária) estende as razões trigonométricas a ângulos de qualquer medida, não apenas agudos. Nele, um ângulo $\theta$ parte do eixo $x$ positivo e gira no sentido anti-horário, intersectando a circunferência de raio 1 em um ponto $P$.

**Neste tópico:** representar ângulos e suas razões trigonométricas na circunferência unitária.

### Definição no ciclo unitário

Se o ponto $P$ da circunferência unitária corresponde ao ângulo $\theta$, suas coordenadas são:

$$
P(\cos\theta,\;\sin\theta)
$$

Ou seja:

- o **cosseno** é a **abscissa** (coordenada $x$) de $P$;
- o **seno** é a **ordenada** (coordenada $y$) de $P$.

Como o raio é 1, vale identidade fundamental:

$$
\sin^2\theta+\cos^2\theta=1
$$

### Quadrantes e sinais

O sinal de sen e cos depende do quadrante de $\theta$:

| Quadrante | Intervalo | sen | cos | tan |
|---|---|---|---|---|
| I | $0^\circ$ a $90^\circ$ | + | + | + |
| II | $90^\circ$ a $180^\circ$ | + | − | − |
| III | $180^\circ$ a $270^\circ$ | − | − | + |
| IV | $270^\circ$ a $360^\circ$ | − | + | − |

**Exemplo.** Onde fica o ângulo $210^\circ$ e qual é o sinal do seu cosseno?

$210^\circ = 180^\circ + 30^\circ$, então está no **quadrante III** (inferior esquerdo). No quadrante III, a abscissa é negativa, logo $\cos 210^\circ < 0$. De fato, $\cos 210^\circ = -\cos 30^\circ = -\frac{\sqrt3}{2}$.

### Ângulos co-terminais

Dois ângulos são co-terminais se diferem por múltiplos de $360^\circ$ (uma volta completa), pois caem no mesmo ponto do ciclo:

$$
\theta \text{ e } \theta + 360^\circ k \quad (k \in \mathbb{Z})
$$

têm as mesmas razões trigonométricas.

### Erros comuns

- Trocar seno e cosseno no ciclo: sen é a coordenada $y$ (vertical), cos é a coordenada $x$ (horizontal).
- Esquecer o sinal no quadrante: em II, sen é positivo mas cos é negativo.
- Achar que $360^\circ$ e $0^\circ$ são ângulos diferentes: são co-terminais e dão o mesmo ponto $(1,0)$.
