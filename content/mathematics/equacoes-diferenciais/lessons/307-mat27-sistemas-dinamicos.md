---
skill: mat27-sistemas-dinamicos
title: "Sistemas dinâmicos"
---

Um sistema dinâmico estuda como o estado de um sistema evolui com o tempo, dado por uma equação do tipo $x' = f(x)$. O foco não é encontrar uma fórmula fechada para $x(t)$, mas sim entender o comportamento qualitativo: pontos de equilíbrio, sua estabilidade, ciclos limite e bifurcações.

### Contexto

Em vez de resolver a equação, pergunta-se: para onde as trajetórias tendem? Elas se estabilizam em um equilíbrio, oscilam em um ciclo limite ou divergem? Exemplos incluem a equação logística de crescimento populacional ($x' = rx(1 - x/K)$), sistemas mecânicos e modelos de reações químicas. O plano de fase representa cada estado como um ponto e as setas mostram a evolução temporal.

### Notação

- $x' = f(x)$: sistema autônomo (o lado direito não depende explicitamente do tempo).
- Ponto de equilíbrio (ponto fixo): $f(x^*) = 0$; o estado não muda.
- Estabilidade: trajetórias que começam próximas a $x^*$ convergem para ele (estável) ou se afastam (instável).
- Equação logística: $x' = rx(1 - x/K)$; equilíbrios em $x = 0$ e $x = K$ (capacidade de suporte).
- Ciclo limite: órbita fechada isolada no plano de fase.
- Bifurcação: mudança qualitativa na dinâmica causada por variação de um parâmetro.
- Linearização: perto de um equilíbrio, $f$ é aproximada pela matriz jacobiana $J = Df$.

### Exemplo resolvido passo a passo

Encontre os pontos de equilíbrio de $x' = x(x - 3)$ e diga quantos são e qual o maior.

1. Os pontos de equilíbrio satisfazem $f(x) = 0$:
   $$
   x(x - 3) = 0.
   $$
2. Resolva o produto igual a zero:
   $$
   x = 0 \quad\text{ou}\quad x - 3 = 0 \quad\Longrightarrow\quad x = 3.
   $$
3. Portanto, há exatamente **dois** pontos de equilíbrio: $0$ e $3$.
4. O maior deles é $3$.

### Erros comuns

- **Achar que o equilíbrio é sempre $x = 0$.** Depende de $f$; aqui há equilíbrios em 0 e 3.
- **Confundir estável com assintoticamente estável.** Estável significa que trajetórias próximas permanecem próximas; assintoticamente estável significa que convergem para o equilíbrio.
- **Achar que bifurcação é um salto para o infinito.** Bifurcação é uma mudança qualitativa (ex.: de nó para sela) ao variar um parâmetro.
- **Esquecer que o jacobiano governa a estabilidade local.** Perto do equilíbrio, o comportamento é dado pela linearização.

### Ligação com os pré-requisitos

Requisita a equação de Laplace (306): funções suaves, equilíbrio e comportamento em domínios, que reaparecem aqui como pontos de equilíbrio e estabilidade. Fecha o tema de equações diferenciais, passando da solução analítica de equações individuais à análise qualitativa do comportamento de sistemas ao longo do tempo.
