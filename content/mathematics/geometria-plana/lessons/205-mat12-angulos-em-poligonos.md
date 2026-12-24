---
skill: mat12-angulos-em-poligonos
title: "Ângulos em polígonos"
---

Todo polígono convexo de $n$ lados pode ser dividido em $n - 2$ triângulos a partir de um vértice, traçando diagonais. Como cada triângulo tem ângulos internos que somam $180^\circ$, a soma dos ângulos internos do polígono segue uma fórmula direta. Já a soma dos ângulos externos de qualquer polígono convexo é sempre $360^\circ$, independentemente do número de lados — dá uma volta completa ao redor da figura.

No nível intermediário, o objetivo é aplicar a fórmula da soma dos ângulos internos e calcular ângulos de polígonos regulares.

### Notação e definições-chave

- Soma dos ângulos internos de um polígono convexo de $n$ lados:

$$S = (n - 2) \times 180^\circ$$

- Polígono regular: todos os lados e ângulos iguais; cada ângulo interno mede:

$$\frac{(n - 2) \times 180^\circ}{n}$$

- Ângulo externo de um polígono regular de $n$ lados: $\dfrac{360^\circ}{n}$.
- Soma dos ângulos externos de qualquer polígono convexo: $360^\circ$.
- Ângulo interno e seu ângulo externo vizinho são suplementares (somam $180^\circ$).

### Exemplos resolvidos

**Exemplo 1.** Qual é a soma dos ângulos internos de um quadrilátero ($n = 4$)?

$$S = (4 - 2) \times 180^\circ = 2 \times 180^\circ = 360^\circ$$

**Exemplo 2.** Quanto mede cada ângulo interno de um hexágono regular ($n = 6$)?

Soma: $(6 - 2) \times 180^\circ = 720^\circ$. Dividido igualmente entre 6 ângulos:

$$720^\circ \div 6 = 120^\circ\text{ cada}$$

**Exemplo 3.** Quanto mede cada ângulo interno de um octógono regular ($n = 8$)?

$$S = (8 - 2) \times 180^\circ = 6 \times 180^\circ = 1080^\circ$$

$$\text{Cada ângulo} = 1080^\circ \div 8 = 135^\circ$$

### Erros comuns

- Esquecer que $(n - 2) \times 180^\circ$ é a **soma** de todos os ângulos, não a medida de cada um (isso só vale, dividido por $n$, em polígono regular).
- Confundir ângulo interno com ângulo externo: eles são suplementares, não iguais (salvo no caso especial de $90^\circ$).
- Aplicar a fórmula a polígonos não convexos sem cuidado: a fórmula $(n-2)\times180^\circ$ vale para polígonos convexos (e simples).
