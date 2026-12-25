---
skill: mat25-teorema-fundamental-do-calculo
title: "Teorema fundamental do cálculo"
---

O **teorema fundamental do cálculo (TFC)** é a ponte entre o cálculo diferencial e o integral: mostra que derivação e integração são operações inversas, de modo que saber derivar basta para calcular áreas.

### As duas partes do TFC

**Primeira parte.** Se \(f\) é contínua em \([a, b]\) e definimos

\[
F(x) = \int_a^x f(t)\,dt,
\]

então \(F'(x) = f(x)\). Em palavras: derivar a integral com limite superior variável devolve o integrando avaliado naquele limite.

**Segunda parte.** Se \(F\) é qualquer antiderivada de \(f\) em \([a, b]\), então

\[
\int_a^b f(x)\,dx = F(b) - F(a).
\]

Assim, calcular uma integral definida se reduz a encontrar uma antiderivada e avaliá-la nos limites.

### Exemplo passo a passo — primeira parte

**Enunciado.** Se \(F(x) = \int_0^x t^2\,dt\), qual é \(F'(x)\)?

**Passo 1 — Aplique o TFC diretamente.** O integrando é \(f(t) = t^2\) e o limite superior é \(x\).

**Passo 2 — Avalie o integrando no limite superior.** Substitua \(t\) por \(x\): \(f(x) = x^2\).

Portanto, \(F'(x) = x^2\).

**Confira:** \(F(x) = \int_0^x t^2\,dt = \frac{x^3}{3}\), e \((\frac{x^3}{3})' = x^2\). ✓

### Exemplo passo a passo — segunda parte

**Enunciado.** Calcule \(\int_1^4 3x^2\,dx\) usando o TFC.

**Passo 1 — Encontre uma antiderivada.** A antiderivada de \(3x^2\) é \(F(x) = x^3\).

**Passo 2 — Avalie nos limites.** \(F(4) = 64\), \(F(1) = 1\).

**Passo 3 — Subtraia.** \(\int_1^4 3x^2\,dx = 64 - 1 = 63\).

### Erros comuns

- **Esquecer que a primeira parte exige continuidade.** Se \(f\) não for contínua, a conclusão \(F'(x) = f(x)\) pode falhar.
- **Confundir o limite superior com a variável do integrando.** Em \(\int_a^x f(t)\,dt\), \(t\) é uma variável muda e \(x\) é o limite; derivar em relação a \(x\) não mexe em \(t\).
- **Esquecer de subtrair \(F(a)\) na segunda parte.** O resultado é \(F(b) - F(a)\), não apenas \(F(b)\).

### Conexão com os pré-requisitos

Esta lição depende de `mat25-integrais-definidas`: a segunda parte do TFC é justamente a regra de Barrow usada para calcular integrais definidas. Ela prepara `mat25-tecnicas-de-integracao`, que ensina estratégias para encontrar as antiderivadas que o TFC exige.