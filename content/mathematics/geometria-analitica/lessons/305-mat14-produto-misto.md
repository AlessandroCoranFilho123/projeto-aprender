---
skill: mat14-produto-misto
title: "Produto misto"
---

O produto misto (ou escalar triplo) combina três vetores e retorna um número que, em módulo, mede o volume do paralelepípedo gerado por eles. Ele une o produto vetorial e o produto escalar em uma única operação.

### Notação

Para três vetores $\vec{a}, \vec{b}, \vec{c}$ no espaço:

$$\vec{a} \cdot (\vec{b} \times \vec{c})$$

O resultado é igual ao determinante da matriz cujas linhas (ou colunas) são os componentes dos três vetores:

$$
\begin{vmatrix}
a_1 & a_2 & a_3 \\
b_1 & b_2 & b_3 \\
c_1 & c_2 & c_3
\end{vmatrix}
$$

Propriedades:

- Permutações cíclicas preservam o valor: $\vec{a} \cdot (\vec{b} \times \vec{c}) = \vec{b} \cdot (\vec{c} \times \vec{a}) = \vec{c} \cdot (\vec{a} \times \vec{b})$.
- Trocar dois vetores inverte o sinal (antissimetria, como no determinante).
- Se o produto misto é zero, os três vetores são coplanares (volume nulo).
- O volume do paralelepípedo é o valor absoluto: $V = |\vec{a} \cdot (\vec{b} \times \vec{c})|$.

### Exemplo

Calcule o produto misto de $\vec{a} = (1, 0, 0)$, $\vec{b} = (0, 1, 0)$ e $\vec{c} = (0, 0, 1)$.

1. $\vec{b} \times \vec{c} = (0, 1, 0) \times (0, 0, 1) = (1, 0, 0) = \vec{i}$.
2. $\vec{a} \cdot (\vec{b} \times \vec{c}) = (1, 0, 0) \cdot (1, 0, 0) = 1$.

O volume do paralelepípedo gerado pelos vetores unitários é $1 \times 1 \times 1 = 1$ (caixa unitária).

### Erros comuns

- Achar que a ordem dos três vetores não importa: apenas permutações cíclicas preservam o valor; uma troca simples inverte o sinal.
- Esquecer de tomar o valor absoluto ao calcular o volume (volume é sempre positivo).
- Confundir produto misto com produto vetorial: o primeiro retorna escalar, o segundo retorna vetor.

Este tópico pertence ao tema **Geometria analítica — geometria utilizando álgebra** e está no nível **avançado**. Pressupõe o produto vetorial e prepara o estudo de retas e planos no espaço.