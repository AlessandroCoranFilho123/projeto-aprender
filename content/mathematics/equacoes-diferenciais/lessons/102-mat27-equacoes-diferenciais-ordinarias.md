---
skill: mat27-equacoes-diferenciais-ordinarias
title: "Equações diferenciais ordinárias"
---

Uma equação diferencial ordinária (EDO) envolve derivadas de uma função de **uma única variável independente**. É o caso mais comum em modelagem elementar: a população depende apenas do tempo, a posição de uma partícula depende apenas do tempo, etc. A ordem da EDO é dada pela derivada de maior ordem que nela aparece.

### Contexto

Enquanto uma equação algébrica relaciona números, uma EDO relaciona uma função e suas taxas de variação em relação a uma única variável. Por exemplo, $y'' + (y')^3 = 0$ é uma EDO de ordem 2: embora não seja linear (por causa de $(y')^3$), ainda assim tem apenas a variável independente $x$ e derivadas ordinárias $d/dx$. Já $\partial u/\partial t = \partial^2 u/\partial x^2$ não é EDO: é uma EDP, pois a função $u$ depende de duas variáveis independentes ($t$ e $x$).

### Notação

- $y = y(x)$: função desconhecida da variável independente $x$.
- $y' = dy/dx$, $y'' = d^2y/dx^2$, ..., $y^{(n)} = d^ny/dx^n$: derivadas ordinárias.
- **Ordem $n$**: o valor de $n$ na derivada de maior ordem $y^{(n)}$.
- **Linear**: $y$ e suas derivadas aparecem na primeira potência, sem produtos entre elas (ex.: $y'' + 3y' + 2y = 0$).
- **Não linear**: aparece $(y')^3$, $y^2$, $\sin(y)$, ou produtos como $y\,y'$.
- **Homogênea (linear)**: lado direito igual a zero, $L[y] = 0$.
- Solução geral de uma EDO linear de ordem $n$: $n$ constantes arbitrárias.

### Exemplo resolvido passo a passo

Mostre que $y = x^3$ é solução de $y' = 3x^2$ e determine a ordem da equação.

1. A derivada de $y = x^3$ é:
   $$
   y' = \dfrac{d}{dx}(x^3) = 3x^2.
   $$
2. O lado direito da equação é $3x^2$. Como $y' = 3x^2$, a igualdade vale: $y = x^3$ é solução.
3. A derivada mais alta que aparece é $y'$ (derivada primeira). Portanto, a equação é de **primeira ordem** e é uma **EDO** (uma variável independente, derivada ordinária).

### Erros comuns

- **Achar que toda equação com derivada é EDO.** Se houver derivadas parciais ($\partial/\partial t$, $\partial/\partial x$) de uma função de várias variáveis, é uma EDP, não uma EDO.
- **Confundir "não linear" com "não é EDO".** Uma EDO pode ser não linear, como $y'' + (y')^3 = 0$; continua sendo EDO porque há uma só variável independente.
- **Esquecer que a ordem conta a derivada mais alta.** Em $y''' + y = 0$ a ordem é 3, não 1.

### Ligação com os pré-requisitos

Requisita a introdução às equações diferenciais (skill 101): o que é uma equação diferencial, ordem e solução geral. Aqui aprofunda a distinção EDO/EDP e a classificação linear/não linear, preparando o estudo de equações de primeira ordem (201).
