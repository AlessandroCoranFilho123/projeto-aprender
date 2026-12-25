---
skill: mat25-integrais-duplas
title: "Integrais duplas"
---

Uma **integral dupla** estende a ideia de acumulação para funções de duas variáveis. Se \(f(x, y)\) é definida sobre uma região \(R\) do plano, a integral dupla \(\iint_R f(x, y)\,dA\) soma os valores de \(f\) sobre toda a região, ponderados pelo elemento de área \(dA\).

### Notação e integrais iteradas

Sobre um retângulo \(R = [a, b] \times [c, d]\):

\[
\iint_R f(x, y)\,dA = \int_a^b \int_c^d f(x, y)\,dy\,dx = \int_c^d \int_a^b f(x, y)\,dx\,dy.
\]

A igualdade entre as duas ordens é o **teorema de Fubini**, válido para funções contínuas (ou bem-comportadas) sobre a região.

### Interpretação geométrica

Se \(f(x, y) \ge 0\), \(\iint_R f(x, y)\,dA\) é o volume do sólido limitado acima pela superfície \(z = f(x, y)\) e abaixo pela região \(R\). Para \(f \equiv 1\), obtemos \(\iint_R 1\,dA = \text{área de } R\).

### Exemplo passo a passo

**Enunciado.** Calcule \(\iint_R (2x + 2y)\,dA\), onde \(R = [0, 2] \times [0, 1]\).

**Passo 1 — Escreva como integral iterada.** \(\int_0^2 \int_0^1 (2x + 2y)\,dy\,dx\).

**Passo 2 — Integre em relação a \(y\) (integral interna).**

\[
\int_0^1 (2x + 2y)\,dy = [2xy + y^2]_0^1 = 2x + 1.
\]

**Passo 3 — Integre o resultado em relação a \(x\).**

\[
\int_0^2 (2x + 1)\,dx = [x^2 + x]_0^2 = 4 + 2 = 6.
\]

O valor da integral dupla é 6.

### Erros comuns

- **Esquecer os limites de cada variável.** A variável interna integra com seus próprios limites, que podem depender da variável externa em regiões não retangulares.
- **Trocar a ordem sem ajustar os limites.** Em regiões gerais, \(\int_a^b \int_{g(x)}^{h(x)}\) não se reescreve como \(\int_c^d \int_{G(y)}^{H(y)}\) sem redefinir os limites.
- **Confundir \(dA\) com \(dx\,dy\) em qualquer ordem.** O elemento de área \(dA\) pode ser \(dx\,dy\) ou \(dy\,dx\), mas os limites devem acompanhar a ordem escolhida.
- **Esquecer que \(f \equiv 1\) dá a área.** \(\iint_R 1\,dA\) não é "um", é a área de \(R\).

### Conexão com os pré-requisitos

Esta lição depende de `mat25-aplicacoes-fisicas`: acumulação sobre regiões bidimensionais generaliza a acumulação sobre intervalos unidimensionais. Ela prepara `mat25-integrais-triplas`, que leva o mesmo princípio a três dimensões.