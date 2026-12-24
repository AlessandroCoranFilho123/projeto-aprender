---
skill: mat12-poligonos
title: "Polígonos"
---

Um polígono é uma figura fechada formada por segmentos de reta (lados) que se encontram em vértices. Todo polígono tem tantos lados quanto vértices e ângulos internos. Os polígonos recebem nomes de acordo com o número de lados: pentágono (5), hexágono (6), heptágono (7), octógono (8), eneágono (9), decágono (10), dodecágono (12), etc.

Uma diagonal é um segmento que une dois vértices não adjacentes. O número de diagonais cresce com o número de lados e segue uma fórmula simples.

No nível básico, o objetivo é nomear polígonos, contar lados, vértices e diagonais, e aplicar a fórmula de diagonais.

### Notação e definições-chave

- Polígono de $n$ lados: tem $n$ vértices e $n$ ângulos internos.
- Diagonal: segmento ligando dois vértices que **não** são vizinhos (não é um lado).
- Fórmula do número de diagonais de um polígono de $n$ lados:

$$\frac{n(n-3)}{2}$$

De cada vértice saem $n-3$ diagonais (não conta o próprio vértice nem os dois vizinhos), e dividimos por $2$ porque cada diagonal é contada duas vezes (uma em cada extremidade).

### Exemplos resolvidos

**Exemplo 1.** Quantas diagonais tem um hexágono ($n = 6$)?

$$\frac{6(6-3)}{2} = \frac{6 \times 3}{2} = \frac{18}{2} = 9\text{ diagonais}$$

**Exemplo 2.** Quantas diagonais partem de um único vértice de um octógono ($n = 8$)?

$$8 - 3 = 5\text{ diagonais}$$

**Exemplo 3.** Quantas diagonais tem um triângulo ($n = 3$)?

$$\frac{3(3-3)}{2} = \frac{0}{2} = 0$$

De fato, entre quaisquer dois vértices de um triângulo já existe um lado, então não há diagonal.

### Erros comuns

- Contar o próprio vértice ou os dois vizinhos como possíveis pontos de partida de uma diagonal: de cada vértice saem $n-3$, não $n-1$, diagonais.
- Esquecer de dividir por $2$ na fórmula: cada diagonal seria contada duas vezes (uma de cada extremidade).
- Achar que triângulo tem diagonais: não tem, pois todo par de vértices é um lado.
