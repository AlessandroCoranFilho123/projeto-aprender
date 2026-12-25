---
skill: mat14-produto-vetorial
title: "Produto vetorial"
---

O produto vetorial combina dois vetores do espaço tridimensional e retorna um terceiro vetor, perpendicular aos dois vetores originais. Seu módulo mede a área do paralelogramo gerado pelos dois vetores e seu sentido é dado pela regra da mão direita.

### Notação

Para $\vec{u} = (u_1, u_2, u_3)$ e $\vec{v} = (v_1, v_2, v_3)$:

$$\vec{u} \times \vec{v} = (u_2 v_3 - u_3 v_2,\; u_3 v_1 - u_1 v_3,\; u_1 v_2 - u_2 v_1)$$

O módulo do produto vetorial é:

$$|\vec{u} \times \vec{v}| = |\vec{u}| \, |\vec{v}| \, \sin(\theta)$$

Onde $\theta$ é o ângulo entre os vetores. Se os vetores são ortogonais, $\sin(\theta) = 1$ e o módulo é o produto dos módulos.

Propriedades-chave:

- **Anticomutatividade**: $\vec{u} \times \vec{v} = -(\vec{v} \times \vec{u})$.
- Vetores paralelos têm produto vetorial nulo ($\sin 0^\circ = 0$).
- Para os vetores unitários: $\vec{i} \times \vec{j} = \vec{k}$, $\vec{j} \times \vec{k} = \vec{i}$, $\vec{k} \times \vec{i} = \vec{j}$.

### Exemplo

Calcule $\vec{i} \times \vec{j}$.

Pela regra do ciclo direito, $\vec{i} \times \vec{j} = \vec{k}$. Verificando pela fórmula:

$$(1, 0, 0) \times (0, 1, 0) = (0 \times 0 - 0 \times 1,\; 0 \times 0 - 1 \times 0,\; 1 \times 1 - 0 \times 0) = (0, 0, 1) = \vec{k}$$

### Erros comuns

- Achar que o produto vetorial é comutativo: trocar a ordem inverte o sentido ($\vec{u} \times \vec{v} \neq \vec{v} \times \vec{u}$).
- Confundir produto vetorial com produto escalar: o primeiro retorna um vetor, o segundo um número.
- Esquecer que o produto vetorial só está definido no espaço tridimensional (não no plano).

Este tópico pertence ao tema **Geometria analítica — geometria utilizando álgebra** e está no nível **avançado**. Pressupõe o produto escalar e prepara o produto misto e o estudo de retas e planos no espaço.