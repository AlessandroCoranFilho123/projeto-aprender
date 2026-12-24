---
skill: mat12-relacoes-metricas-no-triangulo-retangulo
title: "Relações métricas no triângulo retângulo"
---

Quando traçamos a altura relativa à hipotenusa de um triângulo retângulo, ela divide a hipotenusa em duas projeções, chamadas $p$ e $q$. Essa construção cria dois triângulos menores semelhantes ao original (e entre si), daí surgem as relações métricas: a altura é a média geométrica das projeções, e cada cateto é a média geométrica entre a hipotenusa e sua própria projeção.

No nível avançado, o objetivo é aplicar $h^2 = p \cdot q$ e $\text{cateto}^2 = \text{projeção} \times \text{hipotenusa}$, associando sempre cada cateto à sua projeção correta.

### Notação e definições-chave

- Triângulo retângulo, hipotenusa $h$, altura relativa à hipotenusa $h_a$, projeções da hipotenusa $p$ e $q$ ($h = p + q$), catetos $c_1, c_2$ com projeções $p_1, p_2$ sobre a hipotenusa.
- Relação da altura:

$$h_a^2 = p \cdot q$$

- Relação de cada cateto:

$$c_i^2 = p_i \cdot h \qquad (i = 1, 2)$$

onde $p_i$ é a projeção do cateto $c_i$ sobre a hipotenusa.

### Exemplos resolvidos

**Exemplo 1.** A altura sobre a hipotenusa a divide em projeções de $4$ e $9$. Quanto mede a altura?

$$h_a^2 = 4 \times 9 = 36 \implies h_a = \sqrt{36} = 6$$

**Exemplo 2.** Um cateto projeta $4$ sobre a hipotenusa, que mede $9$. Quanto mede esse cateto?

$$c^2 = 4 \times 9 = 36 \implies c = \sqrt{36} = 6$$

**Exemplo 3.** Um cateto mede $10$ e a hipotenusa mede $25$. Quanto mede a projeção desse cateto?

$$10^2 = p \times 25 \implies 100 = 25p \implies p = 4$$

### Erros comuns

- Associar o cateto à projeção errada: cada cateto se relaciona com **sua própria** projeção ($c_i^2 = p_i \cdot h$), não com a projeção do outro cateto.
- Escrever $h_a = p \cdot q$ (esquecer o quadrado e a raiz): a regra é $h_a^2 = p \cdot q$, então $h_a = \sqrt{p \cdot q}$.
- Achar que a hipotenusa é a diferença das projeções: a hipotenusa é a **soma** das projeções ($h = p + q$).
