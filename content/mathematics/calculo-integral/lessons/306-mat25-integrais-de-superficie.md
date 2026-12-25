---
skill: mat25-integrais-de-superficie
title: "Integrais de superfície"
---

Uma **integral de superfície** estende a integral dupla para superfícies no espaço tridimensional. Em vez de integrar sobre uma região plana \(R\), integra-se sobre uma superfície \(S\) (uma "casca" 2D embutida em 3D), como uma esfera, um plano inclinado ou o lado de um cilindro.

### Integral de campo escalar sobre uma superfície

Para um campo escalar \(f(x, y, z)\) sobre uma superfície \(S\) parametrizada por \(\mathbf r(u, v)\):

\[
\iint_S f\,dS = \iint_D f(\mathbf r(u, v))\,\left\|\frac{\partial \mathbf r}{\partial u} \times \frac{\partial \mathbf r}{\partial v}\right\|\,du\,dv,
\]

donde \(dS\) é o elemento de área da superfície.

### Fluxo de um campo vetorial

O fluxo de um campo \(\mathbf F\) através de uma superfície orientada \(S\) com normal unitária \(\mathbf n\) é

\[
\iint_S \mathbf F \cdot \mathbf n\,dS.
\]

Fisicamente, mede quanto do campo "atravessa" a superfície (por exemplo, fluido passando por uma rede).

### Orientação

Uma superfície orientada tem um campo normal \(\mathbf n\) escolhido consistentemente. Para superfícies fechadas (fronteira de um sólido), a convenção é que \(\mathbf n\) aponte para fora do sólido. Trocar \(\mathbf n\) por \(-\mathbf n\) inverte o sinal do fluxo.

### Exemplo passo a passo — área de superfície

**Enunciado.** Calcule a área da porção do plano \(z = 1 - x - y\) no primeiro octante (\(x \ge 0, y \ge 0, z \ge 0\)).

**Passo 1 — Parametrizacão.** Use \(\mathbf r(x, y) = (x, y, 1 - x - y)\), com \(x \ge 0\), \(y \ge 0\), \(x + y \le 1\).

**Passo 2 — Calcule o elemento de área.** \(\frac{\partial \mathbf r}{\partial x} = (1, 0, -1)\), \(\frac{\partial \mathbf r}{\partial y} = (0, 1, -1)\). O produto vetorial é \((1, 1, 1)\), com norma \(\sqrt{3}\). Logo, \(dS = \sqrt{3}\,dx\,dy\).

**Passo 3 — Monte a integral dupla.** A região \(D\) no plano \(xy\) é o triângulo \(x \ge 0, y \ge 0, x + y \le 1\). Como integramos 1, a área é \(\sqrt{3} \cdot \text{área}(D) = \sqrt{3} \cdot \frac{1}{2} = \frac{\sqrt{3}}{2}\).

### Exemplo passo a passo — fluxo

**Enunciado.** Calcule o fluxo de \(\mathbf F = (1, 1, 1)\) através do mesmo plano \(z = 1 - x - y\) no primeiro octante, com normal voltada para cima.

**Passo 1 — A normal.** O plano tem equação \(x + y + z = 1\), então um normal é \((1, 1, 1)\). A normal unitária voltada para cima é \(\mathbf n = \frac{(1, 1, 1)}{\sqrt{3}}\).

**Passo 2 — Calcule o produto escalar.** \(\mathbf F \cdot \mathbf n = (1, 1, 1) \cdot \frac{(1, 1, 1)}{\sqrt{3}} = \frac{3}{\sqrt{3}} = \sqrt{3}\).

**Passo 3 — Integre.** \(\iint_S \mathbf F \cdot \mathbf n\,dS = \sqrt{3} \cdot \text{área}(S) = \sqrt{3} \cdot \frac{\sqrt{3}}{2} = \frac{3}{2}\).

O fluxo é \(\frac{3}{2}\).

### Erros comuns

- **Esquecer o fator do produto vetorial em \(dS\).** O elemento de área da superfície não é \(dx\,dy\); inclui o \(\|\mathbf r_u \times \mathbf r_v\|\).
- **Escolher a normal errada em superfícies fechadas.** Pela convenção de Gauss, a normal aponta para fora.
- **Confundir \(\iint_S f\,dS\) (campo escalar) com \(\iint_S \mathbf F \cdot \mathbf n\,dS\) (fluxo).** São objetos diferentes: o primeiro soma um escalar ponderado por área, o segundo soma a componente normal do campo.

### Conexão com os pré-requisitos

Esta lição depende de `mat25-integrais-de-linha`: a parametrização de curvas se generaliza para parametrização de superfícies, e o produto escalar com a normal é análogo ao produto escalar com \(d\mathbf r\). Ela prepara `mat25-teoremas-integrais`, que relaciona integrais de superfície com integrais de linha e de volume pelos teoremas de Stokes, Gauss e Green.