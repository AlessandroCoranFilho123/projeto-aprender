---
skill: mat28-espacos-com-produto-interno
title: "Espaços com produto interno"
---

Um espaço vetorial por si só permite somar vetores e multiplicar por escalares, mas não dá sentido a comprimento, distância ou ângulo. Para medir essas grandezas geométricas é preciso estrutura adicional: um produto interno. Um espaço vetorial equipado com produto interno chama-se espaço com produto interno (ou espaço euclidiano, no caso real). Essa estrutura permite definir normas, ortogonalidade e projeções, que estão na base de algoritmos como Gram-Schmidt, mínimos quadrados e a decomposição em valores singulares.

No nível avançado, o produto interno não é apenas uma conta de coordenadas: ele satisfaz axiomas (linearidade, simetria, definição positiva) que geram desigualdades fundamentais — Cauchy-Schwarz e do triângulo — válidas em qualquer espaço com produto interno, inclusive espaços de funções infinitos-dimensionais.

### Notação

Seja $V$ um espaço vetorial sobre $\mathbb{R}$. Um produto interno é uma função $\langle \cdot, \cdot \rangle : V \times V \to \mathbb{R}$ que, para todo $u, v, w \in V$ e escalar $\alpha$, satisfaz:

1. Linearidade no primeiro argumento: $\langle \alpha u + v, w \rangle = \alpha \langle u, w \rangle + \langle v, w \rangle$.
2. Simetria: $\langle u, v \rangle = \langle v, u \rangle$.
3. Definição positiva: $\langle v, v \rangle \ge 0$, com igualdade se e somente se $v = 0$.

Em $\mathbb{R}^n$ com a base canônica, o produto interno padrão (ponto-escalar) é

$$
\langle u, v \rangle = u_1 v_1 + u_2 v_2 + \cdots + u_n v_n = \sum_{i=1}^{n} u_i v_i.
$$

A norma (comprimento) de um vetor $v$ é definida a partir do produto interno:

$$
\|v\| = \sqrt{\langle v, v \rangle}.
$$

Dois vetores $u, v$ são ortogonais (perpendiculares) se

$$
\langle u, v \rangle = 0,
$$

e nesse caso o ângulo entre eles é $90^\circ$.

O cosseno do ângulo $\theta$ entre $u$ e $v$ é

$$
\cos\theta = \frac{\langle u, v \rangle}{\|u\| \, \|v\|},
$$

definido para $u, v \ne 0$.

Duas desigualdades fundamentais valem em qualquer espaço com produto interno:

- Cauchy-Schwarz: $|\langle u, v \rangle| \le \|u\| \, \|v\|$.
- Desigualdade do triângulo: $\|u + v\| \le \|u\| + \|v\|$.

### Exemplo passo a passo

Considere os vetores em $\mathbb{R}^2$:

$$
u = (1, 2), \qquad v = (3, 4).
$$

1. Produto interno. Calcule coordenada a coordenada:

$$
\langle u, v \rangle = 1 \cdot 3 + 2 \cdot 4 = 3 + 8 = 11.
$$

2. Normas de $u$ e $v$.

$$
\|u\| = \sqrt{\langle u, u \rangle} = \sqrt{1^2 + 2^2} = \sqrt{1 + 4} = \sqrt{5},
$$

$$
\|v\| = \sqrt{\langle v, v \rangle} = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5.
$$

3. Ângulo entre $u$ e $v$.

$$
\cos\theta = \frac{\langle u, v \rangle}{\|u\| \, \|v\|} = \frac{11}{\sqrt{5} \cdot 5} = \frac{11}{5\sqrt{5}} \approx 0,984.
$$

Logo $\theta \approx \arccos(0,984) \approx 10,3^\circ$: os vetores apontam em direções próximas, mas não são ortogonais, pois $\langle u, v \rangle = 11 \ne 0$.

4. Verificar Cauchy-Schwarz. O lado esquerdo vale

$$
|\langle u, v \rangle| = |11| = 11.
$$

O lado direito vale

$$
\|u\| \, \|v\| = \sqrt{5} \cdot 5 = 5\sqrt{5} \approx 11,18.
$$

Como $11 \le 11,18$, a desigualdade de Cauchy-Schwarz é satisfeita. (A igualdade vale se e somente se $u$ e $v$ forem linearmente dependentes, o que não ocorre aqui.)

5. Exemplo de vetores ortogonais. Tome $a = (2, -1)$ e $b = (3, 6)$:

$$
\langle a, b \rangle = 2 \cdot 3 + (-1) \cdot 6 = 6 - 6 = 0.
$$

Como o produto interno é nulo, $a \perp b$: os vetores são ortogonais, com ângulo $90^\circ$ entre eles.

### Erros comuns

- Confundir produto interno com produto de coordenadas sem somar: $\langle u, v \rangle$ é a soma dos produtos coordenada a coordenada, não um vetor de produtos.
- Esquecer que ortogonalidade exige $\langle u, v \rangle = 0$: um produto interno pequeno, mas diferente de zero, não significa ortogonalidade.
- Aplicar a fórmula do cosseno sem normalizar: o denominador é $\|u\| \, \|v\|$, não apenas o produto interno.
- Acreditar que Cauchy-Schwarz é uma igualdade: ela vale como igualdade apenas quando $u$ e $v$ são linearmente dependentes.

### Para aprofundar

Com produto interno em mãos, o próximo passo é construir bases ortogonais e ortonormais via o algoritmo de Gram-Schmidt (skill `mat28-ortogonalizacao-de-gram-schmidt`), que leva direto à decomposição QR e às projeções ortogonais.
