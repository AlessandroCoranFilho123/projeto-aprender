---
skill: mat27-equacao-de-laplace
title: "Equação de Laplace"
---

A equação de Laplace em duas variáveis é $u_{xx} + u_{yy} = 0$, ou seja, a soma das segundas derivadas puras é zero. Suas soluções chamam-se **funções harmônicas** e aparecem em fenômenos de equilíbrio: calor estacionário, campo eletrostático sem fontes e potencial gravitacional.

### Contexto

Como não há variação temporal nem fontes internas, o campo se estabelece em um estado de equilíbrio. Duas propriedades centrais das funções harmônicas são o **princípio do máximo** (o valor máximo e mínimo ocorrem na fronteira do domínio) e a **propriedade da média** (o valor no centro de um círculo é a média dos valores na circunferência). Além disso, funções harmônicas são automaticamente suaves (infinitamente deriváveis) no interior do domínio.

### Notação

- $u_{xx} + u_{yy} = 0$: equação de Laplace (também escrita $\Delta u = 0$, com $\Delta$ o laplaciano).
- Função harmônica: qualquer solução de classe $C^2$ da equação de Laplace.
- Princípio do máximo: se $u$ é harmônica em um domínio limitado, seu máximo e mínimo estão na fronteira.
- Propriedade da média: $u(\text{centro}) = \text{média de } u \text{ na circunferência}$.
- Teorema de Liouville: toda função harmônica limitada em todo o plano é constante.

### Exemplo resolvido passo a passo

Determine se $u(x,y) = x^2 + y^2$ é harmônica.

1. Calcule as segundas derivadas puras:
   $$
   u_{xx} = \dfrac{\partial^2}{\partial x^2}(x^2 + y^2) = 2,
   \qquad
   u_{yy} = \dfrac{\partial^2}{\partial y^2}(x^2 + y^2) = 2.
   $$
2. Some:
   $$
   u_{xx} + u_{yy} = 2 + 2 = 4 \ne 0.
   $$
3. Como a soma não é zero, $x^2 + y^2$ **não é harmônica**.

Para contraste, $v(x,y) = x^2 - y^2$ dá $v_{xx} = 2$ e $v_{yy} = -2$, então $v_{xx} + v_{yy} = 0$: sim, é harmônica.

### Erros comuns

- **Achar que todo polinômio de segundo grau é harmônico.** Só é harmônico se a soma das segundas derivadas puras for zero (ex.: $x^2 - y^2$ sim, $x^2 + y^2$ não).
- **Esquecer que o máximo está na fronteira.** Uma harmônica não atinge máximo no interior (a menos que seja constante).
- **Confundir harmônica com senoide.** Funções harmônicas são soluções de Laplace; senoides são soluções de equações de onda/oscilação — conceitos distintos.

### Ligação com os pré-requisitos

Requisita a equação da onda (305): derivação parcial e classificação de EDPs (aqui, elíptica, $\Delta = -4 < 0$ para Laplace). Apresenta o regime de equilíbrio (estacionário, sem fontes) que fecha o ciclo das três equações clássicas da física matemática (calor, onda, Laplace), iniciado nas equações diferenciais parciais (303).
