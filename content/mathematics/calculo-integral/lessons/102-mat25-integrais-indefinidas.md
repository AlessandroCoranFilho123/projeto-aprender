---
skill: mat25-integrais-indefinidas
title: "Integrais indefinidas"
---

A **integral indefinida** é a notação usada para escrever a família de todas as antiderivadas de uma função. Se \(F'(x) = f(x)\), então a integral indefinida de \(f\) é \(\int f(x)\,dx = F(x) + C\). O símbolo \(\int\) lembra um "S" alongado (de soma), e o \(C\) é a constante de integração que marca todas as primitivas possíveis.

### Notação

\[
\int f(x)\,dx = F(x) + C \quad \text{quando} \quad F'(x) = f(x)
\]

O \(dx\) indica a variável de integração. A expressão \(F(x) + C\) representa não uma função, mas uma **família** de funções: todas as curvas que derivam em \(f(x)\), deslocadas verticalmente umas das outras.

### Regra da potência (antiderivada)

Para \(n \ne -1\):

\[
\int x^n\,dx = \frac{x^{n+1}}{n+1} + C
\]

A lógica é a inversa da derivada de potências: sobe o expoente em 1 e divide pelo novo expoente.

### Linearidade

A integral respeita soma e fator constante:

\[
\int \bigl(a\,f(x) + b\,g(x)\bigr)\,dx = a\int f(x)\,dx + b\int g(x)\,dx
\]

### Exemplo passo a passo

**Enunciado.** Calcule \(\int (4x^3 + 2x)\,dx\).

**Passo 1 — Separe os termos pela linearidade:** \(\int 4x^3\,dx + \int 2x\,dx\).

**Passo 2 — Tire as constantes:** \(4\int x^3\,dx + 2\int x\,dx\).

**Passo 3 — Aplique a regra da potência:** \(4\cdot\frac{x^4}{4} + 2\cdot\frac{x^2}{2} = x^4 + x^2\).

**Passo 4 — Acrescente a constante:** \(\int (4x^3 + 2x)\,dx = x^4 + x^2 + C\).

**Confira:** derivando, \((x^4 + x^2 + C)' = 4x^3 + 2x = f(x)\). ✓

### Erros comuns

- **Esquecer o \(+ C\).** Sem limites de integração, o resultado é uma família, não uma única função. Escrever \(\int 2x\,dx = x^2\) está incompleto; o correto é \(x^2 + C\).
- **Esquecer de dividir pelo novo expoente.** Para \(\int x^3\,dx\), o resultado é \(\frac{x^4}{4} + C\), não \(x^4 + C\).
- **Aplicar a regra da potência para \(n = -1\).** \(\int x^{-1}\,dx = \int \frac{1}{x}\,dx\) não é \(\frac{x^0}{0} + C\) (divisão por zero); sua primitiva é \(\ln|x| + C\), tratada em outro tópico.

### Conexão com os pré-requisitos

Esta lição depende de `mat25-antiderivadas`: a integral indefinida é apenas a notação formalizada da busca por antiderivadas feita ali. Ela prepara o terreno para `mat25-integrais-definidas`, onde os limites de integração transformam a família \(F(x) + C\) em um único número \(F(b) - F(a)\).