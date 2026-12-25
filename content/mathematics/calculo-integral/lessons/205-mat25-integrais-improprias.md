---
skill: mat25-integrais-improprias
title: "Integrais impróprias"
---

Uma **integral imprópria** é uma integral definida em que o intervalo de integração é ilimitado (um ou ambos os limites são infinitos) ou o integrando apresenta descontinuidade dentro do intervalo (assíntota vertical). Como não se pode avaliar diretamente, define-se a integral como um **limite** de integrais próprias.

### Dois tipos de impróprias

1. **Limite infinito:** \(\int_a^{\infty} f(x)\,dx = \lim_{t\to\infty} \int_a^t f(x)\,dx\).
2. **Descontinuidade interna:** se \(f\) tem assíntota em \(c \in (a,b)\), então \(\int_a^b f(x)\,dx = \lim_{t\to c^-} \int_a^t f(x)\,dx + \lim_{t\to c^+} \int_t^b f(x)\,dx\).

A integral **converge** quando o limite existe e é finito; **diverge** caso contrário.

### Critério do p-integral

Para \(\int_1^{\infty} \frac{1}{x^p}\,dx\):

- Converge se \(p > 1\).
- Diverge se \(p \le 1\).

O caso \(p = 1\), \(\int_1^{\infty} \frac{1}{x}\,dx = \lim_{t\to\infty} \ln t = \infty\), diverge: o \(1/x\) decai devagar demais.

### Exemplo passo a passo — limite infinito

**Enunciado.** Avalie \(\int_1^{\infty} \frac{1}{x^2}\,dx\).

**Passo 1 — Escreva como limite.** \(\int_1^{\infty} \frac{1}{x^2}\,dx = \lim_{t\to\infty} \int_1^t x^{-2}\,dx\).

**Passo 2 — Integre.** A antiderivada de \(x^{-2}\) é \(-x^{-1} = -\frac{1}{x}\).

**Passo 3 — Avalie.** \(\int_1^t x^{-2}\,dx = \bigl[-\frac{1}{x}\bigr]_1^t = -\frac{1}{t} - (-1) = 1 - \frac{1}{t}\).

**Passo 4 — Tome o limite.** \(\lim_{t\to\infty} \bigl(1 - \frac{1}{t}\bigr) = 1 - 0 = 1\).

A integral converge para 1.

### Exemplo passo a passo — descontinuidade interna

**Enunciado.** Avalie \(\int_0^1 \frac{1}{\sqrt{x}}\,dx\).

**Passo 1 — O integrando \(x^{-1/2}\) é descontínuo em \(x = 0\).** Escreva como limite: \(\int_0^1 x^{-1/2}\,dx = \lim_{t\to 0^+} \int_t^1 x^{-1/2}\,dx\).

**Passo 2 — Integre.** A antiderivada de \(x^{-1/2}\) é \(\frac{x^{1/2}}{1/2} = 2\sqrt{x}\).

**Passo 3 — Avalie.** \(\int_t^1 x^{-1/2}\,dx = \bigl[2\sqrt{x}\bigr]_t^1 = 2\sqrt{1} - 2\sqrt{t} = 2 - 2\sqrt{t}\).

**Passo 4 — Tome o limite.** \(\lim_{t\to 0^+} (2 - 2\sqrt{t}) = 2 - 0 = 2\).

A integral converge para 2, apesar da função explodir próximo de 0.

### Erros comuns

- **Esquecer de escrever como limite.** Substituir \(\infty\) por um número qualquer ou avaliar diretamente em um ponto de descontinuidade está errado.
- **Achar que toda descontinuidade faz divergir.** Como mostra \(\int_0^1 \frac{1}{\sqrt{x}}\,dx = 2\), uma assíntota pode ainda gerar área finita.
- **Aplicar o critério do \(p\) ao tipo errado.** O critério \(p > 1\) vale para \(\int_1^{\infty} \frac{1}{x^p}\,dx\), não para integrais com descontinuidade interna nem para outros intervalos.

### Conexão com os pré-requisitos

Esta lição depende de `mat25-integrais-trigonometricas`: os limites de integração infinitos e as assíntotas exigem domínio das antiderivadas e da regra de Barrow já vistas. Ela é pré-requisito de `mat25-aplicacoes-geometricas`, onde áreas e volumes sobre regiões ilimitadas podem envolver integrais impróprias.