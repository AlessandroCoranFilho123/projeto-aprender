---
skill: mat25-integrais-triplas
title: "Integrais triplas"
---

Uma **integral tripla** estende a acumulação para funções de três variáveis sobre uma região do espaço. Se \(f(x, y, z)\) é definida sobre um sólido \(V\), a integral tripla \(\iiint_V f(x, y, z)\,dV\) soma os valores de \(f\) sobre todo o sólido, ponderados pelo elemento de volume \(dV\).

### Integrais iteradas em 3D

Sobre um paralelepípedo \(V = [a, b] \times [c, d] \times [e, f]\):

\[
\iiint_V f(x, y, z)\,dV = \int_a^b \int_c^d \int_e^f f(x, y, z)\,dz\,dy\,dx,
\]

e a ordem das integrais pode ser trocada (Fubini em 3D) quando a função é bem-comportada.

### Interpretações físicas

- **Volume:** \(\iiint_V 1\,dV = \text{volume do sólido } V\).
- **Massa:** com densidade \(\rho(x, y, z)\), \(m = \iiint_V \rho(x, y, z)\,dV\).
- **Valor médio:** \(\bar{f} = \frac{\iiint_V f\,dV}{\iiint_V 1\,dV}\).

### Coordenadas cilíndricas e esféricas

Para sólidos com simetria de revolução, coordenadas cilíndricas \((r, \theta, z)\) com \(dV = r\,dr\,d\theta\,dz\) simplificam o cálculo. Para regiões esféricas, coordenadas esféricas \((\rho, \phi, \theta)\) com \(dV = \rho^2 \sin\phi\,d\rho\,d\phi\,d\theta\) são adequadas.

### Exemplo passo a passo

**Enunciado.** Calcule o volume do paralelepípedo \(2 \times 3 \times 4\) como integral tripla de 1.

**Passo 1 — Defina o sólido.** \(V = [0, 2] \times [0, 3] \times [0, 4]\).

**Passo 2 — Monte a integral.** \(\iiint_V 1\,dV = \int_0^2 \int_0^3 \int_0^4 1\,dz\,dy\,dx\).

**Passo 3 — Integre sucessivamente.**

\[
\int_0^4 1\,dz = 4,\qquad \int_0^3 4\,dy = 12,\qquad \int_0^2 12\,dx = 24.
\]

O volume é 24, conferindo com \(2 \times 3 \times 4 = 24\).

### Erros comuns

- **Esquecer o fator jacobiano ao mudar de coordenadas.** Em cilíndricas, \(dV = r\,dr\,d\theta\,dz\), não \(dr\,d\theta\,dz\); em esféricas, há o fator \(\rho^2 \sin\phi\).
- **Definir os limites incorretamente.** Cada variável integra dentro dos limites impostos pela região; em regiões não retangulares, os limites de uma variável podem depender das outras.
- **Confundir o elemento de volume \(dV\) com o da área \(dA\).** Em 3D são três diferenciais, não dois.

### Conexão com os pré-requisitos

Esta lição depende de `mat25-integrais-duplas`: a ideia de integral iterada, Fubini e interpretação geométrica são as mesmas, agora com uma variável a mais. Ela prepara `mat25-integrais-de-linha`, onde a acumulação deixa de ser sobre regiões sólidas e passa a ser sobre curvas.