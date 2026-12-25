---
skill: mat26-campos-vetoriais
title: "Campos vetoriais"
---

Um campo vetorial associa a cada ponto de uma região do espaço um vetor. Exemplos típicos são o campo de velocidade do vento, o campo gravitacional e o campo elétrico: em cada ponto há uma grandeza com direção e sentido.

Esta lição está no nível **avançado** do tema Cálculo multivariável. Pressupõe a matriz Hessiana (`mat26-matriz-hessiana`) e prepara o cálculo vetorial (`mat26-calculo-vetorial`).

### Definição e exemplos

Um campo vetorial no plano tem a forma

$$
F(x, y) = (P(x, y), Q(x, y))
$$

onde $P$ e $Q$ são funções escalares (componentes do vetor).

**Exemplo.** O campo $F(x, y) = (x, y)$ é radial: em cada ponto $(x, y)$, o vetor aponta para fora da origem, na direção do próprio ponto. Em $(2, 3)$, $F(2, 3) = (2, 3)$.

### Campo conservativo

Um campo $F$ é **conservativo** se existe uma função escalar $\varphi$ (chamada **potencial**) tal que

$$
F = \nabla \varphi
$$

ou seja, $P = \varphi_x$ e $Q = \varphi_y$. Em um domínio simplesmente conexo, um campo $C^1$ é conservativo se e somente se seu rotacional escalar se anula:

$$
Q_x - P_y = 0
$$

Uma consequência importante é que a integral de linha de um campo conservativo depende apenas dos pontos inicial e final (não do caminho), e o trabalho ao longo de qualquer caminho fechado é zero.

**Exemplo.** Para $F(x, y) = (y, x)$, verifique se é conservativo.

Aqui $P = y$ e $Q = x$. Então $Q_x = 1$ e $P_y = 1$, logo $Q_x - P_y = 0$. O campo é conservativo. De fato, $F = \nabla(xy)$, pois $\nabla(xy) = (y, x)$.

### Erros comuns

- Achar que todo campo radial é conservativo: campos radiais da forma $F = g(r)\,\hat r$ são conservativos (têm potencial), mas "ser radial" não é a definição nem é necessário.
- Confundir "apontar para a origem" com conservatividade: não é a condição definidora.
- Esquecer que o teste $Q_x - P_y = 0$ exige domínio simplesmente conexo.
