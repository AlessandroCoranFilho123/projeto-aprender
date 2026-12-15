---
skill: mat26-gradiente
title: "Gradiente"
---

O cálculo multivariável estende limites, derivadas e integrais para funções de várias variáveis. Derivadas parciais e gradientes descrevem mudanças em diferentes direções.

No nível intermediário, você deve combinar esse conceito com os anteriores, escolher o método adequado e justificar cada passagem.

**Neste tópico:** determinar vetores que indicam a direção de maior crescimento de uma função.

### Conceitos essenciais

- Uma função de duas variáveis associa um valor a cada ponto do plano.
- Derivadas parciais medem a variação em relação a uma variável, mantendo as outras fixas.
- O gradiente aponta para a direção de maior crescimento.
- Máximos e mínimos podem ocorrer no interior ou na fronteira da região.
- Este tópico pertence ao tema **Cálculo multivariável — funções de várias variáveis** e está no nível **intermediário**.

### Fórmulas e propriedades

- $\nabla f=(f_x,f_y)$ aponta para o maior crescimento.
- $f_x=\frac{\partial f}{\partial x}$, $f_y=\frac{\partial f}{\partial y}$.
- $\nabla f=(f_x,f_y)$.
- Lagrange: $\nabla f=\lambda\nabla g$ em extremos com restrição.
- Hessiana: $H=\begin{pmatrix}f_{xx}&f_{xy}\\f_{yx}&f_{yy}\end{pmatrix}$.

**Exemplo.** Para $f(x,y)=x^2+y^2$, $\nabla f=(2x,2y)$; em $(1,2)$, é $(2,4)$.
