---
skill: mat25-tecnicas-de-integracao
title: "Técnicas de integração"
---

Nem toda integral se resolve pela regra da potência direta. Quando o integrando é uma função composta, um produto ou uma fração racional, precisamos de técnicas específicas: **substituição**, **integração por partes** e **frações parciais**.

### Substituição (reversa da regra da cadeia)

Se o integrando tem a forma \(f(g(x)) \cdot g'(x)\), faça \(u = g(x)\), então \(du = g'(x)\,dx\):

\[
\int f(g(x))\,g'(x)\,dx = \int f(u)\,du
\]

A ideia é escolher \(u\) como a parte "interna" da composição, de modo que \(du\) apareça (ou apareça a menos de um fator constante) no integrando original.

### Integração por partes

Baseada na derivada de um produto, \((uv)' = u'v + uv'\), rearranjada e integrada:

\[
\int u\,dv = uv - \int v\,du
\]

Escolha \(u\) como a parte que fica mais simples ao derivar (geralmente polinômios, logaritmos, arcosseno) e \(dv\) como a parte que é fácil de integrar (geralmente exponenciais, trigonométricas).

### Frações parciais

Para integrar funções racionais \(\frac{P(x)}{Q(x)}\), decomponha \(Q(x)\) em fatores e escreva a fração como soma de frações mais simples, cada uma integrável por logaritmo ou arctangente.

### Exemplo passo a passo — substituição

**Enunciado.** Calcule \(\int 2x\,\cos(x^2)\,dx\).

**Passo 1 — Identifique \(u = x^2\), a parte interna de \(\cos(x^2)\).**

**Passo 2 — Calcule o diferencial.** \(du = 2x\,dx\), que aparece exatamente no integrando.

**Passo 3 — Substitua.** \(\int 2x\,\cos(x^2)\,dx = \int \cos(u)\,du\).

**Passo 4 — Integre em \(u\).** \(\int \cos(u)\,du = \sin(u) + C\).

**Passo 5 — Volte a \(x\).** \(\sin(x^2) + C\).

**Confira:** \((\sin(x^2))' = \cos(x^2) \cdot 2x = 2x\cos(x^2)\). ✓

### Exemplo passo a passo — por partes

**Enunciado.** Calcule \(\int x\,e^x\,dx\).

**Passo 1 — Escolha \(u = x\) e \(dv = e^x\,dx\).** Então \(du = dx\) e \(v = e^x\).

**Passo 2 — Aplique a fórmula.** \(\int x\,e^x\,dx = x\,e^x - \int e^x\,dx\).

**Passo 3 — Resolva a integral restante.** \(x\,e^x - e^x + C = e^x(x - 1) + C\).

### Erros comuns

- **Na substituição, esquecer de trocar também o diferencial.** Não basta escrever \(u = g(x)\); deve-se usar \(du = g'(x)\,dx\) para substituir \(dx\) (ou todo o trecho \(g'(x)\,dx\)).
- **Escolher \(u\) e \(dv\) de forma errada nas partes.** Se escolher \(u = e^x\) e \(dv = x\,dx\), a integral resultante fica mais complicada, não mais simples.
- **Esquecer o \(+ C\) no final** de integrais indefinidas após aplicar qualquer técnica.
- **Aplicar frações parciais sem verificar o grau.** Se o grau do numerador for maior ou igual ao do denominador, faça divisão polinomial primeiro.

### Conexão com os pré-requisitos

Esta lição depende de `mat25-teorema-fundamental-do-calculo`: as técnicas servem para encontrar as antiderivadas que o TFC usa para calcular integrais definidas. Elas são requisito para `mat25-integrais-trigonometricas`, onde se combina substituição com identidades trigonométricas.