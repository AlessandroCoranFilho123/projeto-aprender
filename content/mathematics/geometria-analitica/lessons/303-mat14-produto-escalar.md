---
skill: mat14-produto-escalar
title: "Produto escalar"
---

O produto escalar (ou produto ponto) combina dois vetores e retorna um número (um escalar), não um vetor. Ele mede o quanto dois vetores estão "alinhados" e é a ferramenta para calcular ângulos entre vetores e testar ortogonalidade.

### Notação

Para vetores $\vec{u} = (x_1, y_1)$ e $\vec{v} = (x_2, y_2)$ no plano (ou com três componentes no espaço):

$$\vec{u} \cdot \vec{v} = x_1 x_2 + y_1 y_2 \quad (\text{e } z_1 z_2 \text{ no espaço})$$

O produto escalar também pode ser escrito em termos dos módulos e do ângulo $\theta$ entre os vetores:

$$\vec{u} \cdot \vec{v} = |\vec{u}| \, |\vec{v}| \, \cos(\theta)$$

Dois vetores são ortogonais (perpendiculares) se, e somente se, seu produto escalar é zero.

### Exemplo

Calcule o produto escalar de $\vec{u} = (2, 3)$ e $\vec{v} = (1, 4)$.

$$\vec{u} \cdot \vec{v} = 2 \times 1 + 3 \times 4 = 2 + 12 = 14$$

O resultado é o escalar 14.

Para testar ortogonalidade: $\vec{a} = (1, 1)$ e $\vec{b} = (1, -1)$ têm produto escalar $1 \times 1 + 1 \times (-1) = 0$, logo são ortogonais.

### Erros comuns

- Achar que o resultado é um vetor: o produto escalar retorna sempre um escalar (número).
- Esquecer que vetores ortogonais têm produto escalar nulo (consequência de $\cos 90^\circ = 0$).
- Confundir produto escalar com produto vetorial: o primeiro retorna escalar, o segundo retorna vetor.

Este tópico pertence ao tema **Geometria analítica — geometria utilizando álgebra** e está no nível **avançado**. Pressupõe vetores no plano e no espaço e prepara o produto vetorial e o produto misto.