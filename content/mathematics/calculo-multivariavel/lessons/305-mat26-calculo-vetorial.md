---
skill: mat26-calculo-vetorial
title: "Cálculo vetorial"
---

O cálculo vetorial estende o cálculo para campos vetoriais, introduzindo três operadores diferenciais (gradiente, divergente e rotacional) e três teoremas fundamentais que relacionam integrais de linha, de superfície e de volume.

Esta lição está no nível **avançado** do tema Cálculo multivariável. Pressupõe campos vetoriais (`mat26-campos-vetoriais`) e encerra a trilha do tema.

### Divergente e rotacional

Para um campo $F = (P, Q, R)$ no espaço:

- **Divergente** (expansão local, fontes/sumidouros):

$$
\operatorname{div} F = \nabla \cdot F = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}
$$

- **Rotacional** (tendência local de rotação, no plano é o escalar $Q_x - P_y$):

$$
\operatorname{curl} F = \nabla \times F
$$

**Exemplo.** Para $F(x, y) = (x, y)$, calcule a divergência.

$$
\operatorname{div} F = \frac{\partial x}{\partial x} + \frac{\partial y}{\partial y} = 1 + 1 = 2
$$

Divergência positiva: o campo se expande radialmente a partir da origem.

### Teoremas principais

- **Teorema de Green**: relaciona a integral de linha ao longo de uma curva fechada simples e positivamente orientada com a integral dupla sobre o domínio que ela encerra.
- **Teorema de Stokes**: generaliza Green para superfícies no espaço (circulação no contorno = fluxo do rotacional pela superfície).
- **Teorema da divergência (de Gauss)**: relaciona o fluxo através de uma superfície fechada com a integral tripla da divergência no interior.

### Erros comuns

- Confundir divergente (escalar, expansão) com rotacional (vetor/escalar, rotação).
- Aplicar Green sem verificar que a curva é simples, fechada e positivamente orientada.
- Acreditar que rotacional de um gradiente é não nulo: na verdade, $\nabla \times (\nabla f) = 0$ (derivadas mistas iguais).
