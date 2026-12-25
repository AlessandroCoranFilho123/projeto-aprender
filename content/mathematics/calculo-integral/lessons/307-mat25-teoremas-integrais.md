---
skill: mat25-teoremas-integrais
title: "Teoremas integrais"
---

Os **teoremas de Green, Gauss e Stokes** generalizam o teorema fundamental do cálculo para dimensões superiores. Eles dizem que uma integral sobre a "casca" (contorno ou superfície) de uma região é igual a uma integral sobre o "conteúdo" (região ou sólido) dessa mesma região, envolvendo derivados (rotacional ou divergência) do campo.

### Teorema de Green

Relaciona uma integral de linha fechada no plano com uma integral dupla sobre a região que ela limita:

\[
\oint_C (P\,dx + Q\,dy) = \iint_R \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\,dA.
\]

O contorno \(C\) deve ser percorrido no sentido positivo (anti-horário, com a região à esquerda).

### Teorema de Gauss (da divergência)

Relaciona o fluxo através de uma superfície fechada com a integral tripla da divergência no sólido:

\[
\iint_S \mathbf F \cdot \mathbf n\,dS = \iiint_V \operatorname{div} \mathbf F\,dV,
\]

onde \(\operatorname{div} \mathbf F = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}\) e \(\mathbf n\) aponta para fora do sólido.

### Teorema de Stokes

Relaciona a integral de superfície do rotacional com a integral de linha na curva fronteira:

\[
\iint_S \operatorname{curl} \mathbf F \cdot \mathbf n\,dS = \oint_{\partial S} \mathbf F \cdot d\mathbf r.
\]

O rotacional mede a tendência local de rotação do campo.

### Exemplo passo a passo — teorema de Green

**Enunciado.** Use o teorema de Green para calcular \(\oint_C (y\,dx + x\,dy)\), onde \(C\) é o círculo unitário percorrido no sentido anti-horário.

**Passo 1 — Identifique \(P\) e \(Q\).** \(P(x, y) = y\) e \(Q(x, y) = x\).

**Passo 2 — Calcule o integrando da dupla.** \(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 1 - 1 = 0\).

**Passo 3 — Conclua.** A integral dupla sobre o disco unitário de 0 é 0. Logo, o contorno integral é 0.

### Erros comuns

- **Esquecer a orientação do contorno.** No teorema de Green, o sentido positivo é anti-horário; percorrer no sentido horário muda o sinal do resultado.
- **Esquecer que a superfície de Gauss deve ser fechada.** O teorema da divergência não se aplica a superfícies abertas (como um único disco).
- **Confundir rotacional com divergência.** O rotacional (\(\operatorname{curl}\)) mede rotação local; a divergência (\(\operatorname{div}\)) mede fonte/sumidouro. Eles aparecem em teoremas diferentes.
- **Esquecer a normal na integral de superfície de Stokes e Gauss.** Ambas usam \(\mathbf n\) para projetar o campo na direção ortogonal à superfície.

### Conexão com os pré-requisitos

Esta lição depende de `mat25-integrais-de-superficie`: fluxo, rotacional, divergência e orientação de superfícies são introduzidos lá. Os teoremas inteirais unificam tudo o que foi visto no tema, desde a antiderivada (TFC em 1D) até superfícies e sólidos em 3D.