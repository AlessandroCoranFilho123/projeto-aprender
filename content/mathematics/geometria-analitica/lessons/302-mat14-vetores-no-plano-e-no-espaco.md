---
skill: mat14-vetores-no-plano-e-no-espaco
title: "Vetores no plano e no espaço"
---

Um vetor representa uma grandeza que tem não apenas módulo (tamanho), mas também direção e sentido. Ao contrário de um ponto, que indica uma localização fixa, um vetor representa um deslocamento: pode ser transladado livremente sem mudar de identidade, desde que módulo, direção e sentido sejam preservados.

### Notação

Um vetor no plano ou no espaço é escrito por suas componentes:

$$\vec{v} = (x, y) \quad \text{ou} \quad \vec{v} = (x, y, z)$$

O módulo (comprimento) do vetor é:

$$|\vec{v}| = \sqrt{x^2 + y^2} \quad \text{ou} \quad |\vec{v}| = \sqrt{x^2 + y^2 + z^2}$$

A soma de vetores é feita componente a componente:

$$\vec{a} + \vec{b} = (a_x + b_x, a_y + b_y, a_z + b_z)$$

Multiplicar um vetor por um escalar positivo $k$ dobra (ou escala) seu módulo sem mudar direção nem sentido; por um escalar negativo, inverte o sentido.

### Exemplo

Calcule o módulo do vetor $\vec{v} = (3, 4, 12)$.

$$|\vec{v}| = \sqrt{3^2 + 4^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$$

O módulo de $(3, 4, 12)$ é 13.

### Erros comuns

- Confundir vetor com ponto: $(3, 4)$ pode ser um ponto (localização) ou um vetor (deslocamento), mas são objetos diferentes.
- Esquecer que o módulo é sempre não negativo (raiz quadrada de soma de quadrados).
- Achar que vetores desenhados em posições diferentes são diferentes: vetores com as mesmas componentes são iguais, independentemente de onde estejam aplicados no desenho.

Este tópico pertence ao tema **Geometria analítica — geometria utilizando álgebra** e está no nível **avançado**. Pressupõe a geometria analítica espacial e prepara o produto escalar, o produto vetorial e o produto misto.