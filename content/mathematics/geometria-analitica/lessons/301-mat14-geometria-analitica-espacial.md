---
skill: mat14-geometria-analitica-espacial
title: "Geometria analítica espacial"
---

A geometria analítica estende o plano cartesiano para o espaço tridimensional adicionando um terceiro eixo, o eixo z, perpendicular aos eixos x e y. Assim, pontos, retas e superfícies no espaço podem ser descritos com três coordenadas e equações algébricas.

### Notação

Um ponto no espaço é representado por um **triplo ordenado** $(x, y, z)$, onde:

- $x$: deslocamento ao longo do eixo x;
- $y$: deslocamento ao longo do eixo y;
- $z$: deslocamento ao longo do eixo z (altura).

A distância entre dois pontos $A(x_1, y_1, z_1)$ e $B(x_2, y_2, z_2)$ no espaço $R^3$ generaliza o teorema de Pitágoras:

$$d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$$

Os planos coordenados são definidos por uma coordenada nula: $z = 0$ é o plano xy, $y = 0$ é o plano xz e $x = 0$ é o plano yz.

### Exemplo

Calcule a distância entre a origem $O(0, 0, 0)$ e o ponto $P(1, 2, 2)$.

1. Diferenças: $1 - 0 = 1$, $2 - 0 = 2$, $2 - 0 = 2$.
2. Quadrados: $1^2 = 1$, $2^2 = 4$, $2^2 = 4$.
3. Soma: $1 + 4 + 4 = 9$.
4. Raiz quadrada: $d = \sqrt{9} = 3$.

$$d = \sqrt{(1-0)^2 + (2-0)^2 + (2-0)^2} = \sqrt{1 + 4 + 4} = \sqrt{9} = 3$$

A distância da origem a $P(1, 2, 2)$ é 3 unidades.

### Erros comuns

- Aplicar a fórmula de distância do plano (duas coordenadas) a pontos do espaço; falta o termo $(z_2 - z_1)^2$.
- Esquecer que o ponto $(0, 0, z)$ está sobre o eixo z, não na origem (exceto se $z = 0$).
- Confundir os planos coordenados: $z = 0$ é o plano xy (o "chão"), não o plano yz.

Este tópico pertence ao tema **Geometria analítica — geometria utilizando álgebra** e está no nível **avançado**. Pressupõe as cônicas e prepara os vetores no plano e no espaço.