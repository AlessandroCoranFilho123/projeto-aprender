---
skill: mat25-integrais-de-linha
title: "Integrais de linha"
---

Uma **integral de linha** estende a integral definida para caminhos curvos no plano ou no espaço. Em vez de somar sobre um intervalo \([a, b]\) do eixo \(x\), soma-se ao longo de uma curva \(C\). Existem dois tipos principais: integrais de campos escalares (em relação ao comprimento de arco \(ds\)) e integrais de campos vetoriais (em relação ao deslocamento vetorial \(d\mathbf r\)).

### Integral de linha de campo escalar

Para um campo escalar \(f(x, y)\) e uma curva \(C\) parametrizada por \(\mathbf r(t) = (x(t), y(t))\), \(a \le t \le b\):

\[
\int_C f\,ds = \int_a^b f(x(t), y(t))\,\|\mathbf r'(t)\|\,dt,
\]

onde \(ds = \|\mathbf r'(t)\|\,dt\) é o elemento de comprimento de arco.

### Integral de linha de campo vetorial (trabalho)

Para um campo vetorial \(\mathbf F(x, y) = (P, Q)\):

\[
\int_C \mathbf F \cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t)) \cdot \mathbf r'(t)\,dt.
\]

Fisicamente, isso mede o trabalho realizado pelo campo ao longo da trajetória \(C\).

### Campos conservativos

Se \(\mathbf F = \nabla f\) (gradiente de uma função escalar \(f\), chamada potencial), a integral de linha depende apenas dos pontos inicial e final de \(C\), não do caminho. Em um caminho fechado, a integral é zero.

### Exemplo passo a passo — trabalho de campo vetorial

**Enunciado.** Se \(\mathbf F(x, y) = (y, x)\) e \(C\) é parametrizada por \(\mathbf r(t) = (t, t^2)\), \(0 \le t \le 1\), calcule \(\int_C \mathbf F \cdot d\mathbf r\).

**Passo 1 — Calcule \(\mathbf r'(t)\).** \(\mathbf r'(t) = (1, 2t)\).

**Passo 2 — Avalie \(\mathbf F\) na curva.** \(\mathbf F(\mathbf r(t)) = (t^2, t)\).

**Passo 3 — Calcule o produto escalar.** \(\mathbf F(\mathbf r(t)) \cdot \mathbf r'(t) = (t^2)(1) + (t)(2t) = t^2 + 2t^2 = 3t^2\).

**Passo 4 — Integre.** \(\int_0^1 3t^2\,dt = [t^3]_0^1 = 1\).

O trabalho é 1.

### Erros comuns

- **Esquecer o \(\|\mathbf r'(t)\|\) em integrais de campo escalar.** O elemento é \(ds = \|\mathbf r'(t)\|\,dt\), não apenas \(dt\).
- **Esquecer o produto escalar em integrais de campo vetorial.** \(\int_C \mathbf F \cdot d\mathbf r\) requer \(\mathbf F(\mathbf r(t)) \cdot \mathbf r'(t)\), não apenas um ou outro.
- **Confundir o sentido da curva.** Reverter a parametrização inverte o sinal da integral de campo vetorial (o trabalho muda de sinal).
- **Achar que toda integral de linha depende do caminho.** Apenas campos conservativos têm integral independente do caminho.

### Conexão com os pré-requisitos

Esta lição depende de `mat25-integrais-triplas`: a parametrização de curvas e o produto escalar são generalizações de ideias de acumulação já vistas. Ela prepara `mat25-integrais-de-superficie`, onde a integração deixa de ser ao longo de curvas e passa a ser sobre superfícies.