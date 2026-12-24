---
skill: mat12-segmentos-de-reta
title: "Segmentos de reta"
---

Um segmento de reta é a parte de uma reta limitada por dois extremos. Diferente da reta, o segmento tem comprimento definido e pode ser medido. A geometria plana usa segmentos para construir polígonos, medir distâncias e somar partes de uma mesma reta.

No nível básico, o objetivo é identificar extremos, ponto médio e fazer operações diretas com segmentos colineares.

### Notação e definições-chave

- Segmento com extremos $A$ e $B$: $\overline{AB}$ (ou simplesmente $AB$ quando se refere ao comprimento).
- Comprimento: distância entre os extremos, medida em unidades de comprimento (cm, m, etc.).
- **Ponto médio**: ponto $M$ do segmento $\overline{AB}$ tal que $AM = MB$; divide o segmento em duas partes congruentes (mesmo comprimento).
- Pontos **colineares**: pontos que estão sobre a mesma reta.

Regra da soma de segmentos: se $B$ está entre $A$ e $C$ (os três colineares), então $AC = AB + BC$.

### Exemplos resolvidos

**Exemplo 1.** O segmento $\overline{AB}$ mede $12$ cm e $M$ é o ponto médio de $\overline{AB}$. Quanto mede $AM$?

O ponto médio divide o segmento em duas partes iguais:

$$AM = \frac{AB}{2} = \frac{12}{2} = 6\text{ cm}$$

**Exemplo 2.** Os pontos $A$, $B$ e $C$ são colineares, com $B$ entre $A$ e $C$. Se $AB = 7$ cm e $BC = 4$ cm, quanto mede $AC$?

Como $B$ está entre $A$ e $C$, soma-se as partes:

$$AC = AB + BC = 7 + 4 = 11\text{ cm}$$

**Exemplo 3.** No segmento $\overline{AB} = 20$ cm, o ponto $M$ está entre $A$ e $B$ com $AM = 8$ cm. Quanto mede $MB$?

$$MB = AB - AM = 20 - 8 = 12\text{ cm}$$

### Erros comuns

- Somar segmentos sem verificar se os pontos são colineares e se um ponto está entre os outros dois. A regra $AC = AB + BC$ só vale com $B$ entre $A$ e $C$.
- Confundir "ponto médio" com "qualquer ponto do segmento": o ponto médio divide em duas partes iguais, qualquer outro ponto não.
