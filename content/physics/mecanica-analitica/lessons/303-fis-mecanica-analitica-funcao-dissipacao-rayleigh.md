---
skill: fis-mecanica-analitica-funcao-dissipacao-rayleigh
title: "Função de dissipação de Rayleigh"
---

Este tema aprofunda a formulação analítica da mecânica clássica: em vez de forças vetoriais, trabalhamos com princípios variacionais, coordenadas generalizadas e a geometria do espaço de fase.

**Neste tópico:** Incorporar forças dissipativas viscosas à formulação lagrangiana. Este tópico pertence ao tema **Mecânica analítica — Lagrange, Hamilton e Noether** e está no nível **avançado**.

### Conceitos essenciais

- **Função de dissipação de Rayleigh** — função quadrática nas velocidades que descreve forças de atrito viscoso.
- **Força dissipativa viscosa** — força proporcional à velocidade e oposta ao movimento.
- **Lagrangiana com dissipação** — equação de movimento em que a derivada da função de Rayleigh acrescenta o termo de atrito.

### Fórmulas e propriedades

- $\mathcal{F} = \frac{1}{2} c \dot{q}^2$.
- $\frac{d}{dt}\frac{\partial L}{\partial \dot{q}} - \frac{\partial L}{\partial q} + \frac{\partial \mathcal{F}}{\partial \dot{q}} = 0$.

### Exemplo

**Pergunta:** Um oscilador viscoso tem função de dissipação $\mathcal{F} = \frac{1}{2} c \dot{q}^2$ com $c = 8$ kg/s. Para a velocidade $\dot{q} = 1$ m/s, qual é o módulo da força dissipativa em newtons? (responda apenas com o número)

**Resolução:** $F = \frac{\partial \mathcal{F}}{\partial \dot{q}} = c \dot{q} = 8 \cdot 1 = 8$ N. Resposta: 8.
