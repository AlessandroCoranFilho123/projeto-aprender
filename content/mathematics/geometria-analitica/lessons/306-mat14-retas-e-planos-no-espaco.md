---
skill: mat14-retas-e-planos-no-espaco
title: "Retas e planos no espaço"
---

No espaço tridimensional, retas e planos são descritos por equações que envolvem as três coordenadas $x, y, z$. Um plano é definido por um ponto e um vetor normal (perpendicular); uma reta é definida por um ponto e um vetor diretor.

### Notação

**Plano:** a equação cartesiana de um plano é:

$$ax + by + cz = d$$

O vetor $\vec{n} = (a, b, c)$, formado pelos coeficientes de $x, y, z$, é normal (perpendicular) ao plano.

**Reta (forma paramétrica):** dado um ponto $P_0(x_0, y_0, z_0)$ e um vetor diretor $\vec{v} = (v_1, v_2, v_3)$:

$$(x, y, z) = (x_0, y_0, z_0) + t(v_1, v_2, v_3)$$

Onde $t$ é um parâmetro real. Cada componente varia linearmente com $t$.

**Equações simétricas** (quando todas as componentes de $\vec{v}$ são não nulas):

$$\frac{x - x_0}{v_1} = \frac{y - y_0}{v_2} = \frac{z - z_0}{v_3}$$

### Exemplo

Identifique o vetor normal do plano $2x + 3y + 6z = 12$.

Os coeficientes de $x, y, z$ são $2, 3, 6$, então o vetor normal é:

$$\vec{n} = (2, 3, 6)$$

Verifique se o ponto $(1, 2, 3)$ pertence ao plano $x + y + z = 6$:

$$1 + 2 + 3 = 6$$

A igualdade se verifica, então o ponto pertence ao plano.

### Erros comuns

- Confundir os coeficientes $(a, b, c)$ com um ponto do plano: eles formam o vetor normal, não coordenadas de um ponto.
- Escrever as equações simétricas com os denominadores invertidos (componentes do ponto em vez do vetor diretor).
- Achar que dois planos sempre se intersectam: planos paralelos (normais paralelos) não se intersectam, a não ser que coincidam.

Este tópico pertence ao tema **Geometria analítica — geometria utilizando álgebra** e está no nível **avançado**. Pressupõe o produto misto e encerra a trilha de geometria analítica, conectando álgebra e geometria no espaço tridimensional.