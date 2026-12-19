---
skill: fis-mecanica-analitica-parenteses-poisson
title: "Parênteses de Poisson"
---

Este tema aprofunda a formulação analítica da mecânica clássica: em vez de forças vetoriais, trabalhamos com princípios variacionais, coordenadas generalizadas e a geometria do espaço de fase.

**Neste tópico:** Calcular parênteses de Poisson e usá-los para identificar constantes de movimento. Este tópico pertence ao tema **Mecânica analítica — Lagrange, Hamilton e Noether** e está no nível **avançado**.

### Conceitos essenciais

- **Parênteses de Poisson** — operação bilinear e antissimétrica entre funções no espaço de fase.
- **Identidade de Jacobi** — relação cíclica satisfeita pelos parênteses de Poisson que garante consistência da álgebra.
- **Constante de movimento** — função cujo parêntese de Poisson com a hamiltoniana se anula e que não depende explicitamente do tempo.

### Fórmulas e propriedades

- $\{f, g\} = \sum_i \left( \frac{\partial f}{\partial q_i}\frac{\partial g}{\partial p_i} - \frac{\partial f}{\partial p_i}\frac{\partial g}{\partial q_i} \right)$.
- $\dot{f} = \{f, H\} + \frac{\partial f}{\partial t}$.

### Exemplo

**Pergunta:** Para $f = 6 q$ e $g = 3 p$, calcule o parêntese de Poisson $\{f, g\}$. (responda apenas com o número)

**Resolução:** $\{f, g\} = \frac{\partial f}{\partial q}\frac{\partial g}{\partial p} - \frac{\partial f}{\partial p}\frac{\partial g}{\partial q} = 6 \cdot 3 - 0 = 18$. Resposta: 18.
