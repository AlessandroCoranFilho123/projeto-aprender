---
skill: mat26-limites-de-varias-variaveis
title: "Limites de várias variáveis"
---

## Objetivo

Ao final desta lição, você será capaz de analisar o comportamento de funções quando múltiplas variáveis se aproximam de determinados valores.

## Teoria

O cálculo multivariável estende limites, derivadas e integrais para funções de várias variáveis. Derivadas parciais e gradientes descrevem mudanças em diferentes direções.

No nível intermediário, você deve combinar esse conceito com os anteriores, escolher o método adequado e justificar cada passagem.

**Neste tópico:** analisar o comportamento de funções quando múltiplas variáveis se aproximam de determinados valores.

### Conceitos essenciais

- Uma função de duas variáveis associa um valor a cada ponto do plano.
- Derivadas parciais medem a variação em relação a uma variável, mantendo as outras fixas.
- O gradiente aponta para a direção de maior crescimento.
- Máximos e mínimos podem ocorrer no interior ou na fronteira da região.
- Este tópico pertence ao tema **Cálculo multivariável — funções de várias variáveis** e está no nível **intermediário**.

### Fórmulas e propriedades

- $f_x=\frac{\partial f}{\partial x}$, $f_y=\frac{\partial f}{\partial y}$.
- $\nabla f=(f_x,f_y)$.
- Lagrange: $\nabla f=\lambda\nabla g$ em extremos com restrição.
- Hessiana: $H=\begin{pmatrix}f_{xx}&f_{xy}\\f_{yx}&f_{yy}\end{pmatrix}$.

## Como estudar e resolver

1. Identifique as variáveis independentes e o domínio.
2. Calcule derivadas parciais na ordem necessária.
3. Encontre pontos críticos e classifique com a Hessiana.
4. Em problemas com restrição, use multiplicadores de Lagrange.

## Exemplo

**Exemplo.** Para $f(x,y)=x^2y+y^3$, calcule as derivadas parciais.

$$f_x=2xy,\qquad f_y=x^2+3y^2.$$

## Erros comuns

- Derivar em relação a $x$ e tratar $y$ como constante, mas esquecer isso no segundo termo.
- Confundir gradiente com derivada direcional.
- Classificar ponto crítico apenas pelo sinal de uma derivada parcial.

## Conexões

- **Pré-requisito:** Domínio e imagem multivariáveis
- **Próximo passo:** Derivadas parciais

## Resumo

- Limites de várias variáveis faz parte de Cálculo multivariável — funções de várias variáveis.
- O objetivo principal é analisar o comportamento de funções quando múltiplas variáveis se aproximam de determinados valores.
- Antes dele, revise **Domínio e imagem multivariáveis**.
- Depois, siga para **Derivadas parciais**.
