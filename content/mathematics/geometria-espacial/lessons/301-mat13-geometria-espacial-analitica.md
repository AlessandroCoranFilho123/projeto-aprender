---
skill: mat13-geometria-espacial-analitica
title: "Geometria espacial analítica"
---

A **geometria espacial analítica** estuda figuras do espaço tridimensional usando coordenadas e álgebra. Enquanto a geometria espacial básica (101–204) descreve sólidos pelo olhar, a analítica mede posições, distâncias e escreve equações de retas e planos com precisão.

### Notação no espaço tridimensional

Um ponto do espaço é escrito como $P(x, y, z)$, onde $x$, $y$ e $z$ são as distâncias ao longo dos três eixos mutuamente perpendiculares.

- **Distância entre dois pontos** $P_1(x_1, y_1, z_1)$ e $P_2(x_2, y_2, z_2)$:

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}
$$

É o teorema de Pitágoras estendido a três dimensões: nunca esqueça o termo $(z_2 - z_1)^2$.

- **Ponto médio** do segmento $P_1P_2$:

$$
M = \left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2},\ \frac{z_1 + z_2}{2}\right)
$$

- **Baricentro** de um triângulo de vértices $A, B, C$: média das coordenadas dos três vértices, coordenada a coordenada.

- **Reta**: dada por um ponto $P_0$ e um **vetor diretor** $\vec v = (a, b, c)$. Qualquer ponto da reta tem a forma $P(t) = P_0 + t\vec v$.

- **Plano**: dado por um ponto $P_0$ e um **vetor normal** $\vec n = (a, b, c)$. Sua equação é $a(x - x_0) + b(y - y_0) + c(z - z_0) = 0$, ou $ax + by + cz + d = 0$.

**Exemplo 1. Distância.** Entre $A(1, 2, 3)$ e $B(4, 6, 3)$:

$$
d = \sqrt{(4-1)^2 + (6-2)^2 + (3-3)^2} = \sqrt{3^2 + 4^2 + 0^2} = \sqrt{9 + 16} = \sqrt{25} = 5.
$$

**Exemplo 2. Ponto médio.** Do segmento de $(0, 0, 0)$ a $(2, 4, 6)$:

$$
M = \left(\frac{0+2}{2},\ \frac{0+4}{2},\ \frac{0+6}{2}\right) = (1,\ 2,\ 3).
$$

**Exemplo 3. Reta.** Reta passando por $P_0(1, 0, 2)$ com vetor diretor $\vec v = (2, 1, -1)$. Para $t = 1$:

$$
P(1) = (1, 0, 2) + 1 \cdot (2, 1, -1) = (3, 1, 1).
$$

Logo $(3, 1, 1)$ pertence à reta.

**Exemplo 4. Plano.** Plano $2x - y + 3z = 12$. O ponto $(1, 2, k)$ pertence a ele se:

$$
2(1) - 2 + 3k = 12 \;\Longrightarrow\; 3k = 12 \;\Longrightarrow\; k = 4.
$$

### Conexão com os próximos tópicos

Essas ferramentas (distância, ponto médio, reta, plano) são a base para as **Interseções de sólidos** (302), onde você vai cortar sólidos com planos e analisar as seções resultantes.

### Erros comuns

- Esquecer a coordenada $z$ ao calcular distância no espaço (usar a fórmula do plano).
- Achar que dois pontos definem um plano: são necessários três pontos não colineares (ou um ponto e um vetor normal).
- Confundir vetor diretor (reta) com vetor normal (plano): um dá a direção da reta, o outro é perpendicular ao plano.
