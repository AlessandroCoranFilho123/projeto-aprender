---
skill: mat25-integrais-trigonometricas
title: "Integrais trigonométricas"
---

Integrais envolvendo funções trigonométricas aparecem constantemente em física e engenharia. Algumas têm primitivas diretas (decoradas); outras exigem identidades trigonométricas ou substituição para reduzir a potência.

### Primitivas básicas

\[
\int \sin x\,dx = -\cos x + C
\]

\[
\int \cos x\,dx = \sin x + C
\]

\[
\int \sec^2 x\,dx = \tan x + C
\]

\[
\int \csc^2 x\,dx = -\cot x + C
\]

O sinal importa: a derivada de \(\cos x\) é \(-\sin x\), então a primitiva de \(\sin x\) é \(-\cos x\) (com o sinal menos).

### Potências pares: redução de potência

Para integrar \(\sin^2 x\) ou \(\cos^2 x\), use as identidades do arco metade:

\[
\sin^2 x = \frac{1 - \cos(2x)}{2}, \qquad \cos^2 x = \frac{1 + \cos(2x)}{2}
\]

Assim, \(\int \sin^2 x\,dx = \int \frac{1 - \cos(2x)}{2}\,dx\), que se resolve por substituição direta.

### Exemplo passo a passo

**Enunciado.** Calcule \(\int_0^{\pi} \sin^2 x\,dx\).

**Passo 1 — Aplique a identidade de redução de potência.** \(\sin^2 x = \frac{1 - \cos(2x)}{2}\).

**Passo 2 — Reescreva a integral.** \(\int_0^{\pi} \frac{1 - \cos(2x)}{2}\,dx = \frac{1}{2}\int_0^{\pi} 1\,dx - \frac{1}{2}\int_0^{\pi} \cos(2x)\,dx\).

**Passo 3 — Integre cada termo.** \(\frac{1}{2}\cdot \pi - \frac{1}{2}\cdot\bigl[\frac{\sin(2x)}{2}\bigr]_0^{\pi}\).

**Passo 4 — Avalie.** \(\sin(2\pi) = \sin(0) = 0\), então o segundo termo é zero. Resultado: \(\frac{\pi}{2}\).

### Erros comuns

- **Trocar o sinal na primitiva de \(\sin x\).** A primitiva de \(\sin x\) é \(-\cos x + C\), não \(\cos x + C\).
- **Esquecer o fator da cadeia em \(\cos(2x)\).** A primitiva de \(\cos(2x)\) é \(\frac{\sin(2x)}{2}\), não \(\sin(2x)\).
- **Aplicar a regra da potência diretamente a \(\sin^2 x\).** \(\int \sin^2 x\,dx \ne \frac{\sin^3 x}{3} + C\); a regra da potência vale para \(x^n\), não para \(\sin^n x\).

### Conexão com os pré-requisitos

Esta lição depende de `mat25-tecnicas-de-integracao`: redução de potência e substituição são técnicas já introduzidas lá, aplicadas agora a funções trigonométricas. Ela prepara `mat25-integrais-improprias`, onde integrais trigonométricas com limites infinitos ou descontinuidades são analisadas quanto à convergência.