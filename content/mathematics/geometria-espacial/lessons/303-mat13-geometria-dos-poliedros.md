---
skill: mat13-geometria-dos-poliedros
title: "Geometria dos poliedros"
---

A **geometria dos poliedros** estuda propriedades, classificação e relações matemáticas dos poliedros — sólidos cujas faces são todos polígonos planos. O ponto alto é a classificação dos **sólidos platônicos** e dos **sólidos arquimedianos**, e a compreensão de por que existem exatamente cinco platônicos.

### Sólidos platônicos

Um sólido platônico tem **faces regulares congruentes entre si** e **todos os vértices iguais** (mesmo número de faces se encontrando em cada vértice). Existem exatamente **cinco**:

| Sólido | Faces | Tipo de face | Vértices | Arestas |
|---|---|---|---|---|
| Tetraedro | 4 | triângulos | 4 | 6 |
| Cubo (hexaedro) | 6 | quadrados | 8 | 12 |
| Octaedro | 8 | triângulos | 6 | 12 |
| Dodecaedro | 12 | pentágonos | 20 | 30 |
| Icosaedro | 20 | triângulos | 12 | 30 |

Por que só cinco? Em cada vértice, a soma dos ângulos das faces que se encontram deve ser **menor que 360°** (caso contrário as faces se achatariam em vez de fechar um sólido). Só cinco combinações de polígonos regulares satisfazem isso.

**Exemplo. O icosaedro tem 20 faces triangulares.** O prefixo "icosa" significa 20: vinte triângulos equiláteros, doze vértices e trinta arestas. Confere com Euler: $V - A + F = 12 - 30 + 20 = 2$.

**Exemplo. O cubo também é chamado de hexaedro.** "Hexa" significa 6: é o platônico de 6 faces quadradas.

### Sólidos arquimedianos

Um sólido arquimediano tem **faces regulares de dois ou mais tipos** (por exemplo, triângulos e quadrados) e **todos os vértices iguais**. É o "meio-termo" entre o platônico (um tipo de face) e poliedros gerais.

### Conexão com os próximos tópicos

A contagem de vértices, arestas e faces usa a **relação de Euler** (204). A classificação dos poliedros se relaciona com as **interseções** (302): cortar um poliedro regular com planos produz seções que refletem sua simetria.

### Erros comuns

- Achar que existem mais de cinco sólidos platônicos: a restrição angular (soma < 360° no vértice) limita a cinco.
- Confundir prisma com sólido platônico: um prisma geral tem faces retangulares que não são necessariamente congruentes aos polígonos da base, então não é platônico (salvo o cubo, que é um prisma particular).
- Achar que todo poliedro pode ser inscrito numa esfera: só os de alta simetria (como os platônicos) têm todos os vértices à mesma distância do centro.
