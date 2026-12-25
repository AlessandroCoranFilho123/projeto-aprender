---
skill: mat27-equacao-do-calor
title: "Equação do calor"
---

A equação do calor modela a difusão da temperatura em um meio ao longo do tempo e do espaço. Em uma dimensão espacial, escreve-se $u_t = k\,u_{xx}$, onde $u(t,x)$ é a temperatura no instante $t$ na posição $x$, $u_t$ é a taxa de variação temporal e $u_{xx}$ é a curvatura espacial da temperatura.

### Contexto

O calor flui das regiões quentes para as frias, e a equação diz que a taxa de aquecimento de um ponto é proporcional à curvatura da temperatura ao seu redor. O parâmetro $k$ é a **difusividade térmica**: quanto maior, mais rápido o calor se espalha. Com o tempo, a solução se suaviza (alta frequência decai mais rápido) e, se não houver fonte de calor, tende a um regime estacionário.

### Notação

- $u_t = \partial u/\partial t$: derivada parcial em relação ao tempo.
- $u_{xx} = \partial^2u/\partial x^2$: segunda derivada parcial em relação à posição.
- $k > 0$: difusividade térmica (controla a rapidez da difusão).
- **Regime estacionário**: $u_t = 0$, reduzindo a equação a $u_{xx} = 0$, cuja solução é uma reta $u(x) = ax + b$.
- Condições de contorno de Dirichlet: valor de $u$ na borda. De Neumann: valor da derivada normal (fluxo) na borda.

### Exemplo resolvido passo a passo

Encontre o regime estacionário em $[0,1]$ com $u(0) = 4$ e $u(1) = 16$, e calcule a temperatura no ponto médio $x = 1/2$.

1. No regime estacionário, não há variação temporal: $u_t = 0$.
2. A equação se reduz a $u_{xx} = 0$.
3. Integre duas vezes em $x$:
   $$
   u_x = a, \qquad u(x) = ax + b.
   $$
4. Aplique as condições de contorno:
   $$
   u(0) = b = 4, \qquad u(1) = a + b = 16.
   $$
   Com $b = 4$, obtemos $a = 12$.
5. Solução estacionária:
   $$
   u(x) = 4 + 12x.
   $$
6. No ponto médio $x = 1/2$:
   $$
   u(1/2) = 4 + 12 \cdot \dfrac{1}{2} = 4 + 6 = 10.
   $$

### Erros comuns

- **Achar que regime estacionário significa temperatura constante em todo lugar.** Não: significa ausência de variação temporal ($u_t = 0$); a temperatura pode variar com $x$ (aqui, é uma reta de 4 a 16).
- **Confundir $k$ com velocidade de onda.** $k$ é difusividade térmica; a velocidade de onda pertence à equação da onda ($c$).
- **Esquecer as condições de contorno.** Sem $u(0)$ e $u(1)$, as constantes $a$ e $b$ permanecem livres.

### Ligação com os pré-requisitos

Requisita equações diferenciais parciais (303): a classificação parabólica ($\Delta = 0$) e a noção de derivada parcial. Aqui se aplica o regime estacionário e as condições de contorno (Dirichlet/Neumann), preparando a equação da onda (305), que é hiperbólica e tem comportamento de propagação em vez de difusão.
