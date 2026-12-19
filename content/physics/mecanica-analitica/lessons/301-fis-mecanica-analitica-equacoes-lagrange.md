---
skill: fis-mecanica-analitica-equacoes-lagrange
title: "Equações de Euler–Lagrange"
---

Este tema aprofunda a formulação analítica da mecânica clássica: em vez de forças vetoriais, trabalhamos com princípios variacionais, coordenadas generalizadas e a geometria do espaço de fase.

**Neste tópico:** Deduzir e resolver equações de Euler–Lagrange a partir da ação e da lagrangiana. Este tópico pertence ao tema **Mecânica analítica — Lagrange, Hamilton e Noether** e está no nível **avançado**.

### Conceitos essenciais

- **Lagrangiana** — função $L = T - V$ que resume a dinâmica de um sistema conservativo.
- **Equação de Euler–Lagrange** — condição de estacionariedade da ação que gera as equações de movimento.
- **Ação** — integral da lagrangiana entre dois instantes e duas configurações.
- **Coordenada cíclica** — coordenada ausente da lagrangiana cujo momento conjugado se conserva.

### Fórmulas e propriedades

- $S = \int_{t_1}^{t_2} L \, dt$.
- $\frac{d}{dt}\frac{\partial L}{\partial \dot{q}_i} - \frac{\partial L}{\partial q_i} = 0$.

### Exemplo

**Pergunta:** Para $L = \frac{1}{2} m \dot{q}^2 - V(q)$, com $m = 2$ kg e $\dot{q} = 6$ m/s, calcule o momento conjugado $p = \frac{\partial L}{\partial \dot{q}}$ em kg m/s. (responda apenas com o número)

**Resolução:** $p = \frac{\partial L}{\partial \dot{q}} = m \dot{q} = 2 \cdot 6 = 12$ kg m/s. Resposta: 12.
