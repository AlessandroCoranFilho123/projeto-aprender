---
skill: mat27-equacao-da-onda
title: "Equação da onda"
---

A equação da onda unidimensional modela fenômenos de propagação de ondas, como o som em uma corda vibrante ou uma perturbação viajando em um meio. Escreve-se $u_{tt} = c^2u_{xx}$, onde $u_{tt}$ é a segunda derivada temporal e $c$ é a velocidade de propagação da onda.

### Contexto

Diferente da equação do calor (difusão, que suaviza e tem sentido preferencial no tempo), a equação da onda é reversível no tempo e as perturbações viajam preservando seu formato. Pela solução de d'Alembert, toda solução da forma $u(t,x) = f(x - ct) + g(x + ct)$ representa uma onda se deslocando para a direita ($x - ct$) e outra para a esquerda ($x + ct$), sem dispersão em uma dimensão.

### Notação

- $u_{tt} = \partial^2u/\partial t^2$: segunda derivada parcial em relação ao tempo.
- $u_{xx} = \partial^2u/\partial x^2$: segunda derivada parcial em relação ao espaço.
- $c > 0$: velocidade de propagação (aparece como $c^2$ na equação).
- Características: $x - ct = \text{const}$ (onda à direita) e $x + ct = \text{const}$ (onda à esquerda).
- Solução de d'Alembert: $u(t,x) = f(x - ct) + g(x + ct)$, com $f$ e $g$ arbitrárias (determinadas pelas condições iniciais).
- Relação onda: $v = \lambda f$ (velocidade = comprimento de onda × frequência).

### Exemplo resolvido passo a passo

Para $u_{tt} = 9u_{xx}$, determine a velocidade de propagação $c$ e calcule o argumento da onda à direita $x - ct$ em $x = 10$, $t = 2$.

1. Compare com a forma padrão $u_{tt} = c^2u_{xx}$: aqui $c^2 = 9$.
2. Logo:
   $$
   c = \sqrt{9} = 3.
   $$
3. O argumento da onda à direita é $x - ct$. Com $x = 10$ e $t = 2$:
   $$
   x - ct = 10 - 3 \cdot 2 = 10 - 6 = 4.
   $$

### Erros comuns

- **Confundir $c$ com $c^2$.** Na equação $u_{tt} = 9u_{xx}$, o coeficiente é $c^2 = 9$, então a velocidade é $c = 3$, não 9.
- **Achar que a onda se dispersa em 1D.** Em uma dimensão, $f(x \pm ct)$ preserva o formato; a dispersão surge em dimensões maiores ou meios dispersivos.
- **Confundir com a equação do calor.** O calor é parabólico e difusivo; a onda é hiperbólica e propagativa (e reversível no tempo).

### Ligação com os pré-requisitos

Requisita a equação do calor (304): derivação parcial e regime estacionário vs. evolução temporal. Aqui o foco muda da difusão para a propagação, classificando a onda como hiperbólica ($\Delta > 0$) e introduzindo d'Alembert, que conecta à análise de Fourier (modos normais) usada também na equação de Laplace (306).
