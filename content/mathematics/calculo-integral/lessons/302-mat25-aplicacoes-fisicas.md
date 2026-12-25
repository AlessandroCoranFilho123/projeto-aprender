---
skill: mat25-aplicacoes-fisicas
title: "Aplicações físicas"
---

No cálculo integral, grandezas físicas que variam ao longo do tempo ou do espaço são obtidas por acumulação: velocidade integra-se para dar deslocamento, força integra-se para dar trabalho, densidade integra-se para dar massa. A ideia central é dividir em intervalos pequenos, onde a grandeza é quase constante, e somar pelo limite.

### Deslocamento a partir da velocidade

Se \(v(t)\) é a velocidade instantânea, o deslocamento de \(t = a\) a \(t = b\) é

\[
\Delta s = \int_a^b v(t)\,dt.
\]

Quando \(v\) é constante, isso se reduz a \(\Delta s = v \cdot (b - a)\); quando varia, a integral soma os deslocamentos infinitesimos \(v(t)\,dt\).

### Trabalho de uma força variável

Uma força \(F(x)\) que depende da posição realiza trabalho

\[
W = \int_a^b F(x)\,dx
\]

ao mover um corpo de \(x = a\) a \(x = b\) na direção da força. Para força constante, \(W = F \cdot (b - a)\); para força variável, a integral é necessária.

### Outras grandezas acumuladas

- **Variação de velocidade:** \(\Delta v = \int_{t_1}^{t_2} a(t)\,dt\), pois \(a = \frac{dv}{dt}\).
- **Centro de massa:** a coordenada média ponderada por densidade \(\rho(x)\) é \(\bar{x} = \frac{\int x\,\rho(x)\,dx}{\int \rho(x)\,dx}\).

### Exemplo passo a passo — deslocamento

**Enunciado.** Um móvel tem velocidade \(v(t) = 3t^2\) m/s. Qual é o deslocamento de \(t = 0\) a \(t = 2\)?

**Passo 1 — Monte a integral.** \(\Delta s = \int_0^2 3t^2\,dt\).

**Passo 2 — Integre.** A antiderivada de \(3t^2\) é \(t^3\).

**Passo 3 — Avalie.** \(\bigl[t^3\bigr]_0^2 = 8 - 0 = 8\).

O deslocamento é 8 metros.

### Exemplo passo a passo — trabalho de força variável

**Enunciado.** Uma força \(F(x) = 3x\) N age de \(x = 0\) a \(x = 2\) m. Quanto trabalho realiza?

**Passo 1 — Monte a integral.** \(W = \int_0^2 3x\,dx\).

**Passo 2 — Integre.** A antiderivada de \(3x\) é \(\frac{3}{2}x^2\).

**Passo 3 — Avalie.** \(\bigl[\frac{3}{2}x^2\bigr]_0^2 = \frac{3}{2}\cdot 4 - 0 = 6\).

O trabalho é 6 joules.

### Erros comuns

- **Escrever \(W = F \cdot x\) para força variável.** Essa fórmula vale apenas para força constante; com \(F\) variável, deve-se usar \(\int F(x)\,dx\).
- **Confundir deslocamento com distância percorrida.** \(\int v(t)\,dt\) dá deslocamento (com sinal); a distância total é \(\int |v(t)|\,dt\).
- **Esquecer as unidades.** Velocidade m/s vezes segundos dá metros; força N vezes metros dá joules.

### Conexão com os pré-requisitos

Esta lição depende de `mat25-aplicacoes-geometricas`: a mesma lógica de fatia e acumulação usada para área e volume é aplicada aqui a grandezas físicas. Ela é pré-requisito de `mat25-integrais-duplas`, que estende a acumulação para funções de duas variáveis.