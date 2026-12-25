---
skill: mat27-equacoes-de-primeira-ordem
title: "Equações de primeira ordem"
---

Uma equação diferencial de primeira ordem envolve apenas a derivada primeira $y' = dy/dx$. Os três métodos principais tratados aqui são: **equações separáveis**, **equações lineares** (fator integrante) e **equações exatas**. Cada uma tem uma forma reconhecível e um procedimento próprio.

### Contexto

Muitos fenômenos se modelam por uma equação de primeira ordem: crescimento exponencial ($y' = ky$), resfriamento de Newton, circuitos RC. O desafio nesta lição é identificar o tipo da equação e aplicar o método correto. Uma equação separável permite isolar $y$ de um lado e $x$ do outro; uma linear admite um fator integrante; uma exata vem de um potencial cuja diferencial é a equação.

### Notação

- $y' = \dfrac{dy}{dx}$: derivada primeira.
- **Separável**: $y' = g(x)h(y)$, ou seja, $\dfrac{dy}{h(y)} = g(x)\,dx$. Integra-se cada lado independentemente.
- **Linear de 1ª ordem**: $y' + P(x)y = Q(x)$. O **fator integrante** é $\mu(x) = e^{\int P(x)\,dx}$; multiplicando a equação por $\mu$, o lado esquerdo se torna $(\mu y)'$.
- **Exata**: $M(x,y)\,dx + N(x,y)\,dy = 0$ é exata quando $\dfrac{\partial M}{\partial y} = \dfrac{\partial N}{\partial x}$; então existe um potencial $\Psi$ com $\Psi_x = M$ e $\Psi_y = N$.

### Exemplo resolvido passo a passo

Resolva $y' + 2y = 0$ com $y(0) = 1$.

1. A equação é linear com $P(x) = 2$ e $Q(x) = 0$.
2. Calcule o fator integrante:
   $$
   \mu(x) = e^{\int 2\,dx} = e^{2x}.
   $$
3. Multiplique a equação por $\mu = e^{2x}$:
   $$
   e^{2x}y' + 2e^{2x}y = 0.
   $$
   O lado esquerdo é a derivada de um produto:
   $$
   (e^{2x}y)' = 0.
   $$
4. Integre:
   $$
   e^{2x}y = C.
   $$
5. Isolando $y$:
   $$
   y = Ce^{-2x}.
   $$
6. Aplique a condição inicial $y(0) = 1$:
   $$
   1 = C e^{0} = C \quad\Longrightarrow\quad C = 1.
   $$
7. Solução particular:
   $$
   y = e^{-2x}.
   $$

Verificação: $y' = -2e^{-2x}$ e $-2y = -2e^{-2x}$, então $y' + 2y = 0$ ✓.

### Erros comuns

- **Esquecer o valor absoluto ao integrar $1/y$.** De $\int dy/y = \ln|y|$, não $\ln y$ (o logaritmo só é definido para argumentos positivos).
- **Aplicar o fator integrante em equação não linear.** O método $\mu = e^{\int P\,dx}$ vale apenas para $y' + P(x)y = Q(x)$ linear.
- **Confundir exata com separável.** Nem toda equação da forma $M\,dx + N\,dy = 0$ é exata; sempre confira $\partial M/\partial y = \partial N/\partial x$.
- **Esquecer a constante de integração.** Sem ela, não se obtém a solução geral nem se fixa a condição inicial.

### Ligação com os pré-requisitos

Requisita equações diferenciais ordinárias (102): derivada, ordem e noção de solução geral. Aqui introduz a constante arbitrária que será fixada por condições iniciais no próximo skill (203, problemas de valor inicial) e estende a ideia de solução geral com uma constante (ordem 1) para a segunda ordem (202).
