---
skill: mat27-problemas-de-valor-inicial
title: "Problemas de valor inicial"
---

Um problema de valor inicial (PVI) é uma equação diferencial junto com condições que especificam o valor da função (e de suas derivadas) em **um mesmo ponto**. Esse ponto é o instante inicial $t = 0$ (ou $x = 0$), e as condições fixam as constantes arbitrárias da solução geral, selecionando uma única solução particular.

### Contexto

Em modelos físicos, a condição inicial é o "estado inicial do sistema": a posição e velocidade de uma partícula no instante zero, a temperatura inicial de um corpo, a população no momento inicial. Diferente do problema de valor de contorno (que impõe valores em extremos distintos do domínio), o PVI coloca todas as condições em um único ponto, o que — sob hipóteses de regularidade — garante existência e unicidade da solução.

### Notação

- Condição inicial de primeira ordem: $y(x_0) = y_0$.
- Condições iniciais de segunda ordem: $y(x_0) = y_0$ e $y'(x_0) = y_0'$.
- Regra geral: uma EDO linear de ordem $n$ precisa de $n$ condições iniciais, todas no mesmo ponto $x_0$.
- Solução geral + condições iniciais = solução particular (única, sob hipóteses clássicas).

### Exemplo resolvido passo a passo

Resolva $y'' = 6$ com $y(0) = 1$ e $y'(0) = 2$.

1. Integre $y'' = 6$ uma vez:
   $$
   y' = 6x + C_1.
   $$
2. Aplique $y'(0) = 2$:
   $$
   2 = 6 \cdot 0 + C_1 \quad\Longrightarrow\quad C_1 = 2.
   $$
   Então $y' = 6x + 2$.
3. Integre novamente:
   $$
   y = 3x^2 + 2x + C_2.
   $$
4. Aplique $y(0) = 1$:
   $$
   1 = 3 \cdot 0^2 + 2 \cdot 0 + C_2 \quad\Longrightarrow\quad C_2 = 1.
   $$
5. Solução particular:
   $$
   y = 3x^2 + 2x + 1.
   $$

Como conferência, $y(1) = 3 + 2 + 1 = 6$, $y'(x) = 6x + 2$ e $y'(0) = 2$ ✓.

### Erros comuns

- **Aplicar condições em pontos diferentes.** Isso vira um problema de valor de contorno, não de valor inicial; para ordem 2, as duas condições devem estar no mesmo ponto.
- **Usar apenas uma condição para uma equação de segunda ordem.** Ficaria uma constante livre e não haveria solução única.
- **Confundir valor inicial com valor de contorno.** Valor inicial: tudo em um ponto. Valor de contorno: valores em pontos distintos (ex.: bordas de um fio).

### Ligação com os pré-requisitos

Requisita equações de segunda ordem (202): solução geral com duas constantes. Aqui essas constantes são fixadas pelas condições iniciais, preparando o estudo de equações homogêneas (204) e sistemas (301), onde o número de condições corresponde à dimensão do sistema.
