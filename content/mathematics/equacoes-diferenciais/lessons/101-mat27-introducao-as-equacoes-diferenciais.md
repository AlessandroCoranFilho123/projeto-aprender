---
skill: mat27-introducao-as-equacoes-diferenciais
title: "Introdução às equações diferenciais"
---

Uma equação diferencial é uma equação cuja incógnita é uma **função**, e não um número: ela relaciona essa função com suas próprias derivadas. Por isso é a ferramenta natural para modelar fenômenos que mudam com o tempo — crescimento populacional, resfriamento de um corpo, oscilação de uma mola, carga de um capacitor.

No nível básico, o objetivo é entender o que significa uma equação diferencial, reconhecer seus elementos (ordem, solução geral, condição inicial) e distinguir uma equação ordinária de uma equação em derivadas parciais.

### Contexto

Ao contrário de uma equação algébrica como $x^2 - 4 = 0$, cujo resultado é um número ($x = 2$ ou $x = -2$), uma equação diferencial tem como resposta uma função inteira. Por exemplo, dizer que "a taxa de crescimento de uma população é proporcional ao tamanho da população" se escreve como

$$
y' = ky
$$

onde $y = y(t)$ é a população no tempo $t$ e $y' = dy/dt$ é sua taxa de variação. Resolver a equação significa encontrar a função $y(t)$ que satisfaz essa relação.

### Notação

- $y = y(x)$ (ou $y = y(t)$): a função desconhecida, chamada **dependente**.
- $x$ (ou $t$): a **variável independente**.
- $y' = \dfrac{dy}{dx}$: derivada primeira de $y$ em relação a $x$.
- $y'' = \dfrac{d^2y}{dx^2}$: derivada segunda.
- **Ordem**: a ordem da derivada mais alta que aparece. Se a mais alta é $y'$, a equação é de primeira ordem; se é $y''$, de segunda ordem.
- **EDO (equação diferencial ordinária)**: apenas uma variável independente e derivadas ordinárias $\dfrac{d}{dx}$.
- **EDP (equação diferencial em derivadas parciais)**: mais de uma variável independente e derivadas parciais $\dfrac{\partial}{\partial x}$, $\dfrac{\partial}{\partial t}$.
- **Solução geral**: contém constantes arbitrárias (uma para cada ordem).
- **Solução particular / condição inicial**: valores da função (e derivadas) em um ponto fixam as constantes.

### Exemplo resolvido passo a passo

Verifique se $y = 3e^{2x}$ é solução de $y' = 2y$.

1. Calcule a derivada de $y$:
   $$
   y' = \dfrac{d}{dx}(3e^{2x}) = 3 \cdot 2e^{2x} = 6e^{2x}.
   $$
2. Calcule o lado direito da equação:
   $$
   2y = 2 \cdot 3e^{2x} = 6e^{2x}.
   $$
3. Como $y' = 6e^{2x} = 2y$, a igualdade vale para todo $x$. Logo, $y = 3e^{2x}$ é solução.

A solução geral de $y' = 2y$ se obtém separando variáveis:

$$
\dfrac{dy}{y} = 2\,dx
\quad\Longrightarrow\quad
\ln|y| = 2x + C
\quad\Longrightarrow\quad
y = Ce^{2x},
$$

onde $C$ é uma constante arbitrária. Com a condição inicial $y(0) = 3$, obtemos $C = 3$, recuperando $y = 3e^{2x}$.

### Erros comuns

- **Confundir ordem com expoente de $y$.** Em $(y')^3 = 0$ a ordem é 1 (derivada mais alta é $y'$), embora o expoente seja 3.
- **Achar que a "resposta" é um número.** A solução de uma equação diferencial é uma função, e não um valor único.
- **Esquecer a constante de integração.** Ao resolver $y' = 2y$, integrar $\ln|y| = 2x$ sem adicionar $C$ perde a família de soluções.
- **Confundir EDO com EDP.** $y' = 2x$ é EDO (uma variável); $\partial u/\partial t = \partial^2 u/\partial x^2$ é EDP (duas variáveis, $t$ e $x$).

### Ligação com os pré-requisitos

Esta lição de introdução não tem pré-requisitos declarados além do conhecimento de derivada básica (cálculo diferencial). Ela apresenta a ordem e a solução geral, ideias que serão usadas nos próximos skills: equações ordinárias (102) e equações de primeira ordem (201).
