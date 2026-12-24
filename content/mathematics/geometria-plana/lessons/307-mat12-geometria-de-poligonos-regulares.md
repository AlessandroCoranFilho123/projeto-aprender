---
skill: mat12-geometria-de-poligonos-regulares
title: "Geometria de polígonos regulares"
---

Um polígono regular tem todos os lados iguais e todos os ângulos internos iguais. Todo polígono regular tem um centro, a partir do qual se traçam o raio circunscrito (centro até um vértice) e o apótema (centro até o ponto médio de um lado, perpendicular a ele). Apótema, metade do lado e raio circunscrito formam um triângulo retângulo. A área de um polígono regular se calcula decompondo-o em triângulos de base cada lado e altura o apótema.

No nível avançado, o objetivo é calcular apótemas, áreas com $A = \dfrac{P \cdot a}{2}$ e ângulos centrais e internos de polígonos regulares.

### Notação e definições-chave

- Apótema ($a$): segmento do centro ao ponto médio de um lado, perpendicular a esse lado (é o raio do círculo inscrito).
- Raio circunscrito ($R$): segmento do centro a um vértice.
- $a$, $l/2$ e $R$ formam um triângulo retângulo ($a$ e $l/2$ são catetos, $R$ é a hipotenusa).
- Área do polígono regular de perímetro $P$ e apótema $a$:

$$A = \frac{P \cdot a}{2}$$

- Ângulo central (do centro, entre dois raios a vértices consecutivos):

$$\frac{360^\circ}{n}$$

- Cada ângulo interno de um polígono regular de $n$ lados:

$$\frac{(n - 2) \times 180^\circ}{n}$$

### Exemplos resolvidos

**Exemplo 1.** Qual é o apótema de um quadrado de lado $8$ cm?

No quadrado, o apótema é metade do lado:

$$a = 8 \div 2 = 4\text{ cm}$$

**Exemplo 2.** Qual é a área de um quadrado de lado $8$ cm usando $A = P \cdot a / 2$?

Perímetro: $P = 4 \times 8 = 32$ cm. Apótema: $a = 4$ cm.

$$A = \frac{32 \times 4}{2} = \frac{128}{2} = 64\text{ cm}^2$$

(igual a $8^2 = 64$ cm².)

**Exemplo 3.** Qual é o apótema de um hexágono regular de lado $4$ cm?

No hexágono regular, o triângulo formado pelo centro e dois vértices consecutivos é equilátero de lado $4$; o apótema é a altura desse triângulo:

$$a = 4 \times \frac{\sqrt{3}}{2} = 2\sqrt{3}\text{ cm}$$

### Erros comuns

- Confundir apótema (centro até o lado) com raio circunscrito (centro até o vértice).
- Esquecer de dividir por $2$ na fórmula da área: $A = \dfrac{P \cdot a}{2}$, não $P \cdot a$.
- Achar que todo polígono regular tem o mesmo apótema para um dado lado: o apótema depende do número de lados.
