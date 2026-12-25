---
skill: mat28-vetores
title: "Vetores"
---

Um **vetor** é um objeto matemático que tem tamanho, direção e sentido. Na álgebra linear, representamos um vetor no plano por um par ordenado de números, chamados de **componentes**: o primeiro componente mede o deslocamento na horizontal e o segundo, na vertical. Vetores servem para descrever deslocamentos, forças, velocidades e outras grandezas que precisam de mais que um número para serem definidas.

Nesta lição você vai ver como somar e subtrair vetores, multiplicar um vetor por um escalar, calcular a norma (módulo), montar combinações lineares e reconhecer quando dois vetores são iguais.

### O que é um vetor

Um vetor no plano é um par ordenado de números reais:

$$
v = (v_1, v_2)
$$

O número $v_1$ é a **primeira componente** (eixo horizontal) e $v_2$ é a **segunda componente** (eixo vertical). O conjunto de todos os vetores do plano se escreve $\mathbb{R}^2$.

### Igualdade componente a componente

Dois vetores são iguais se, e somente se, suas componentes correspondentes são iguais:

$$
(u_1, u_2) = (v_1, v_2) \iff u_1 = v_1 \text{ e } u_2 = v_2
$$

### Operações com vetores

**Soma:** some componente a componente:

$$
u + v = (u_1 + v_1,\; u_2 + v_2)
$$

**Diferença:** subtraia componente a componente:

$$
u - v = (u_1 - v_1,\; u_2 - v_2)
$$

**Produto de um escalar por um vetor:** multiplique cada componente pelo escalar $\alpha$:

$$
\alpha \cdot v = (\alpha\, v_1,\; \alpha\, v_2)
$$

### Norma (módulo) de um vetor

A **norma** (ou módulo) de $v = (v_1, v_2)$ é o comprimento do vetor:

$$
\|v\| = \sqrt{v_1^2 + v_2^2}
$$

### Vetores na geometria: módulo, direção e sentido

- **Módulo:** o comprimento do vetor, dado pela norma acima.
- **Direção:** a reta em que o vetor está apoiado (sua inclinação).
- **Sentido:** para qual ponta o vetor aponta ao longo dessa direção.

Dois vetores têm a mesma direção se um for múltiplo escalar do outro; o sentido é o mesmo quando o escalar é positivo e oposto quando é negativo.

### Combinação linear

Uma **combinação linear** de vetores $v_1,\dots,v_n$ é uma soma da forma

$$
\alpha_1 v_1 + \alpha_2 v_2 + \cdots + \alpha_n v_n
$$

onde $\alpha_1,\dots,\alpha_n$ são escalares (números reais). É a operação que constrói novos vetores a partir de vetores dados.

### Exemplo passo a passo

Considere os vetores $a = (1,2)$, $b = (3,4)$ e $c = (1,3)$.

**1. Soma de $(1,2) + (3,4)$.**

Some componente a componente: primeira componente $1 + 3 = 4$; segunda componente $2 + 4 = 6$.

$$
(1,2) + (3,4) = (1+3,\; 2+4) = (4,6)
$$

**2. Norma de $(3,4)$.**

Aplique $\|v\| = \sqrt{v_1^2 + v_2^2}$ com $v_1 = 3$ e $v_2 = 4$:

$$
\|(3,4)\| = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5
$$

**3. Produto de escalar por vetor: $2 \cdot (1,3)$.**

Multiplique cada componente por 2:

$$
2 \cdot (1,3) = (2\cdot 1,\; 2\cdot 3) = (2,6)
$$

Resultados finais: $(1,2)+(3,4) = (4,6)$, $\|(3,4)\| = 5$ e $2\cdot(1,3) = (2,6)$.

### Erros comuns

- Somar vetor com escalar: $(1,2) + 3$ não faz sentido; some só vetor com vetor.
- Esquecer de operar componente a componente: $(1,2) + (3,4)$ não é $(1+3, 2)$ nem $(4, 2+4)$.
- Confundir norma com soma das componentes: $\|(3,4)\| = 5$, não $3 + 4 = 7$.
- Multiplicar só uma componente pelo escalar: $2\cdot(1,3) = (2,6)$, não $(2,3)$.
- Acreditar que vetores iguais podem ter componentes diferentes: igualdade exige $u_1 = v_1$ e $u_2 = v_2$ ao mesmo tempo.

### Para aprofundar

Na página do tema Álgebra linear — espaços vetoriais e transformações há exercícios e vídeos de referência: treine somar vetores à mão, desenhe cada um no plano cartesiano e confira a norma com o teorema de Pitágoras antes de avançar para os espaços vetoriais.
