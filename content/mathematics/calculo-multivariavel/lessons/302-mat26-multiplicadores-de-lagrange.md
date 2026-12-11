---
skill: mat26-multiplicadores-de-lagrange
title: "Multiplicadores de Lagrange"
---

## Objetivo

Ao final desta lição, você será capaz de resolver problemas de otimização com restrições.

## Teoria

O cálculo multivariável estende limites, derivadas e integrais para funções de várias variáveis. Derivadas parciais e gradientes descrevem mudanças em diferentes direções.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** resolver problemas de otimização com restrições.

### Conceitos essenciais

- Uma função de duas variáveis associa um valor a cada ponto do plano.
- Derivadas parciais medem a variação em relação a uma variável, mantendo as outras fixas.
- O gradiente aponta para a direção de maior crescimento.
- Máximos e mínimos podem ocorrer no interior ou na fronteira da região.
- Este tópico pertence ao tema **Cálculo multivariável — funções de várias variáveis** e está no nível **avançado**.

### Fórmulas e propriedades

- $\nabla f=\lambda\nabla g$ nos extremos sujeitos a $g(x,y)=0$.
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

**Exemplo.** Maximizar $f=x+y$ sujeito a $x^2+y^2=1$ leva a $x=y=\pm\sqrt2/2$.

## Erros comuns

- Derivar em relação a $x$ e tratar $y$ como constante, mas esquecer isso no segundo termo.
- Confundir gradiente com derivada direcional.
- Classificar ponto crítico apenas pelo sinal de uma derivada parcial.

## Conexões

- **Pré-requisito:** Máximos e mínimos multivariáveis
- **Próximo passo:** Matriz Hessiana

## Resumo

- Multiplicadores de Lagrange faz parte de Cálculo multivariável — funções de várias variáveis.
- O objetivo principal é resolver problemas de otimização com restrições.
- Antes dele, revise **Máximos e mínimos multivariáveis**.
- Depois, siga para **Matriz Hessiana**.
