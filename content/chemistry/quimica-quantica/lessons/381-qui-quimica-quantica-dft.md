---
skill: qui-quimica-quantica-dft
title: "Teoria do funcional de densidade"
---

Este tema parte das origens da teoria quântica e chega aos métodos computacionais que hoje descrevem estrutura e espectroscopia de moléculas.

**Neste tópico:** Interpretar Hohenberg-Kohn, funcionais de troca-correlação e aproximações. Este tópico pertence ao tema **Química quântica — fundamentos, orbitais e métodos computacionais** e está no nível **avançado**.

### Conceitos essenciais

- **Funcional de densidade** — energia expressa em termos da densidade eletrônica.
- **Teoremas de Hohenberg-Kohn** — a densidade do estado fundamental determina o potencial e a energia.
- **Funcional de troca e correlação** — parte desconhecida exata, aproximada em LDA, GGA e híbridos.
- **LDA** — aproxima a energia usando a densidade local como em um gás uniforme.

### Fórmulas e propriedades

- $E[\rho] = T[\rho] + V_{ne}[\rho] + J[\rho] + E_{xc}[\rho]$.

### Exemplo

**Pergunta:** Em um cálculo DFT, a energia total é -100 u.a., a energia cinética é 40 u.a., a atração núcleo-elétron é -160 u.a. e a repulsão coulômbica é 35 u.a. Qual é a energia de troca e correlação E_xc, em u.a.? (responda apenas com o número)

**Resolução:** E = T + V_ne + J + E_xc → E_xc = -100 − (40 + (-160) + 35) = -15 u.a. Resposta: -15.
