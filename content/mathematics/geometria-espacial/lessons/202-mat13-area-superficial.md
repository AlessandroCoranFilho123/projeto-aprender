---
skill: mat13-area-superficial
title: "Área superficial"
---

A **área superficial** mede a extensão da superfície externa de um sólido — ou seja, quanto de "papel" seria preciso para cobri-lo por fora. É medida em unidades quadradas ($\text{cm}^2$, $\text{m}^2$ etc.). Não confunda com volume: o volume mede o interior (unidades cúbicas), enquanto a área mede a cobertura externa.

### Notação

- $A_\text{lateral}$: área lateral (soma das faces laterais, sem as bases).
- $A_\text{total}$: área total (área lateral + área das bases).
- $r$: raio da base circular.
- $h$: altura.
- $a$: aresta do cubo.
- $A_b$: área da base.

### Fórmulas de área lateral e total

| Sólido | Área lateral | Área total |
|---|---|---|
| Cubo | $4a^2$ | $6a^2$ |
| Paralelepípedo | soma das 4 faces laterais | $2(ab + ac + bc)$ |
| Prisma reto | perímetro da base × $h$ | lateral + $2A_b$ |
| Cilindro | $2\pi r h$ | $2\pi r h + 2\pi r^2$ |
| Cone | $\pi r g$ ($g$ = geratriz) | $\pi r g + \pi r^2$ |
| Pirâmide | soma das faces triangulares | lateral + $A_b$ |
| Esfera | — | $4\pi r^2$ |

A área total do cilindro, por exemplo, é a "etiqueta" que envolve a lateral ($2\pi r h$) mais as duas tampas circulares ($2 \cdot \pi r^2$).

**Exemplo 1. Caixa (paralelepípedo) $4\times3\times2$.** Qual é a área total?

As faces são: duas de $4\times3$ ($12$ cada), duas de $4\times2$ ($8$ cada) e duas de $3\times2$ ($6$ cada):

$$
A_\text{total} = 2(12 + 8 + 6) = 2 \cdot 26 = 52\text{ cm}^2.
$$

**Exemplo 2. Cubo de aresta $4\text{ cm}$.** Cada face tem área $4^2 = 16\text{ cm}^2$, e são 6 faces:

$$
A_\text{total} = 6 \cdot 16 = 96\text{ cm}^2.
$$

**Exemplo 3. Cilindro de raio $3\text{ cm}$ e altura $5\text{ cm}$.** Área lateral:

$$
A_\text{lateral} = 2\pi \cdot 3 \cdot 5 = 30\pi \approx 94,25\text{ cm}^2.
$$

### Conexão com os próximos tópicos

A área superficial está diretamente ligada à **planificação** (lição 203): quando você desdobra o sólido no plano, a soma das áreas das figuras planas é exatamente a área superficial do sólido.

### Erros comuns

- Calcular **volume** quando o pede área: este exemplo de caixa dá $52\text{ cm}^2$ (área), não $24\text{ cm}^3$ (volume).
- Somar só algumas faces e esquecer as opostas: no paralelepípedo, as faces vêm em pares iguais.
- Confundir área lateral com área total: a total inclui as bases.
- Usar fórmulas de volume ($\pi r^2 h$, $\frac{4}{3}\pi r^3$) para responder uma questão de área.
