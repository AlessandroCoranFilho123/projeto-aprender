---
skill: mat27-equacoes-de-segunda-ordem
title: "Equações de segunda ordem"
---

Uma equação diferencial linear de segunda ordem tem a forma $a(x)y'' + b(x)y' + c(x)y = f(x)$. Quando os coeficientes são constantes e o lado direito é zero ($ay'' + by' + cy = 0$), a resolução passa pela **equação característica** $ar^2 + br + c = 0$, cujas raízes determinam a forma da solução geral.

### Contexto

Segunda ordem aparece em sistemas com inércia ou aceleração: movimento de uma massa presa a uma mola ($y''$ é a aceleração), circuitos RLC, pêndulo. Ao contrário da primeira ordem (uma constante arbitrária), a solução geral de uma equação linear homogênea de segunda ordem contém **duas** constantes arbitrárias, refletindo que são necessárias duas condições iniciais (valor e derivada) para determinar uma solução única.

### Notação

- $y'' = d^2y/dx^2$: segunda derivada.
- Equação linear homogênea de coeficientes constantes: $ay'' + by' + cy = 0$.
- **Equação característica**: $ar^2 + br + c = 0$, obtida tentando soluções do tipo $y = e^{rx}$.
- Caso das raízes: reais e distintas ($r_1 \ne r_2$) → $y = C_1e^{r_1x} + C_2e^{r_2x}$; raiz dupla ($r_1 = r_2 = r$) → $y = (C_1 + C_2x)e^{rx}$; complexas conjugadas ($\alpha \pm \beta i$) → $y = e^{\alpha x}(C_1\cos(\beta x) + C_2\sin(\beta x))$.

### Exemplo resolvido passo a passo

Resolva $y'' - 5y' + 6y = 0$.

1. Escreva a equação característica, trocando $y'' \to r^2$, $y' \to r$, $y \to 1$:
   $$
   r^2 - 5r + 6 = 0.
   $$
2. Fatore:
   $$
   (r - 2)(r - 3) = 0.
   $$
3. As raízes são $r_1 = 2$ e $r_2 = 3$, reais e distintas.
4. A solução geral é:
   $$
   y = C_1e^{2x} + C_2e^{3x},
   $$
   com duas constantes arbitrárias $C_1$ e $C_2$.

Verificação rápida para $y = e^{2x}$: $y' = 2e^{2x}$, $y'' = 4e^{2x}$, então $y'' - 5y' + 6y = 4e^{2x} - 10e^{2x} + 6e^{2x} = 0$ ✓.

### Erros comuns

- **Escrever apenas uma constante.** A ordem é 2, então a solução geral precisa de duas constantes independentes.
- **Esquecer o fator $x$ na raiz dupla.** Se $r$ é raiz dupla, a segunda solução independente é $xe^{rx}$, não $e^{rx}$ novamente.
- **Esquecer o envelope exponencial nas raízes complexas.** Para $\alpha \pm \beta i$, a solução oscila ($\cos$, $\sin$) multiplicada por $e^{\alpha x}$.
- **Confundir a equação característica com a equação original.** $r^2 - 5r + 6 = 0$ é auxiliar; a solução final é em $x$, com $e^{rx}$.

### Ligação com os pré-requisitos

Requisita equações de primeira ordem (201): derivada, solução geral com uma constante e o método do fator integrante. A ideia de tentar $y = e^{rx}$ generaliza o comportamento exponencial de $y' = ky$, e as duas constantes aqui serão fixadas por duas condições iniciais no skill de problemas de valor inicial (203).
