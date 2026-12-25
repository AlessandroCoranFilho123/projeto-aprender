---
skill: mat25-aplicacoes-geometricas
title: "Aplicações geométricas"
---

A integral definida mede acumulação, e sua aplicação geométrica mais direta é calcular **áreas entre curvas** e **volumes de sólidos de revolução**. O princípio é sempre o mesmo: dividir a região em pedacinhos, aproximar cada um por uma forma simples (retângulo, disco, casca) e somar pelo limite.

### Área entre duas curvas

Se \(f(x) \ge g(x)\) em \([a, b]\), a área entre os gráficos é

\[
A = \int_a^b \bigl[f(x) - g(x)\bigr]\,dx.
\]

A "altura" de cada fatia vertical é a diferença entre a curva de cima e a de baixo.

### Volume pelo método dos discos

Ao girar a região sob \(y = f(x)\) (\(f \ge 0\)) em torno do eixo \(x\), cada fatia gera um disco de raio \(f(x)\) e área \(\pi [f(x)]^2\). O volume é

\[
V = \pi \int_a^b [f(x)]^2\,dx.
\]

### Comprimento de arco

O comprimento da curva \(y = f(x)\) de \(a\) a \(b\) vem do Pitágoras microscópico, \(ds = \sqrt{dx^2 + dy^2} = \sqrt{1 + [f'(x)]^2}\,dx\):

\[
L = \int_a^b \sqrt{1 + [f'(x)]^2}\,dx.
\]

### Exemplo passo a passo — área entre curvas

**Enunciado.** Calcule a área entre \(f(x) = x^2\) e \(g(x) = x\) de \(x = 0\) a \(x = 1\).

**Passo 1 — Verifique quem fica acima.** Para \(x \in [0, 1]\), temos \(x \ge x^2\), então \(g(x) = x\) está acima e \(f(x) = x^2\) embaixo.

**Passo 2 — Monte a integral.** \(A = \int_0^1 (x - x^2)\,dx\).

**Passo 3 — Integre.** A antiderivada de \(x - x^2\) é \(\frac{x^2}{2} - \frac{x^3}{3}\).

**Passo 4 — Avalie.** \(\bigl[\frac{x^2}{2} - \frac{x^3}{3}\bigr]_0^1 = \frac{1}{2} - \frac{1}{3} - 0 = \frac{1}{6}\).

A área é \(\frac{1}{6}\) unidade de área.

### Exemplo passo a passo — volume por discos

**Enunciado.** Calcule o volume do sólido gerado ao girar \(y = \sqrt{x}\) em torno do eixo \(x\), de \(x = 0\) a \(x = 4\).

**Passo 1 — O raio de cada disco é \(f(x) = \sqrt{x}\).** A área da seção transversal é \(\pi [f(x)]^2 = \pi x\).

**Passo 2 — Monte a integral.** \(V = \pi \int_0^4 x\,dx\).

**Passo 3 — Integre e avalie.** \(\pi \cdot \bigl[\frac{x^2}{2}\bigr]_0^4 = \pi \cdot \frac{16}{2} = 8\pi\).

O volume é \(8\pi\) unidades cúbicas.

### Erros comuns

- **Inverter a ordem na subtração de áreas.** Deve ser (curva de cima) − (curva de baixo); inverter dá área negativa.
- **Esquecer de elevar ao quadrado no método dos discos.** O volume usa \(\pi [f(x)]^2\), não \(\pi f(x)\).
- **Esquecer o \(\pi\) no volume.** Cada disco tem área circular \(\pi r^2\).
- **Aplicar a fórmula de arco sem verificar se \(f\) é diferenciável.** Se \(f'\) não existe em algum ponto, a integral de arco pode ser imprópria ou não existir.

### Conexão com os pré-requisitos

Esta lição depende de `mat25-integrais-improprias`: regiões ou sólidos ilimitados (por exemplo, girar \(y = 1/x^2\) até o infinito) geram integrais impróprias cuja convergência decide se o volume é finito. Ela prepara `mat25-aplicacoes-fisicas`, onde a mesma ideia de acumulação é aplicada a deslocamento, trabalho e outras grandezas físicas.