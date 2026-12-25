---
skill: mat18-amplitude
title: "Amplitude"
---

A **amplitude total** (ou simplesmente amplitude) é a diferença entre o maior e o menor valor de um conjunto. É a medida de dispersão mais simples: diz qual é a "largura" dos dados, do extremo inferior ao extremo superior.

Esta lição pressupõe a mediana e a moda (lições anteriores, níveis 202 e 203).

### A fórmula

$$
\text{amplitude} = \text{maior valor} - \text{menor valor} = x_{\max} - x_{\min}
$$

### Exemplo passo a passo

Conjunto: 4, 9, 2, 15, 7.

1. Maior valor: 15.
2. Menor valor: 2.
3. Amplitude: $15 - 2 = 13$.

Outro exemplo: temperaturas −3, 5, 12 e 8.

1. Maior: 12.
2. Menor: −3.
3. Amplitude: $12 - (-3) = 12 + 3 = 15$.

### O que a amplitude diz (e o que não diz)

A amplitude usa **apenas dois valores** do conjunto (o máximo e o mínimo). Por isso:
- É simples e rápida de calcular.
- É muito sensível a valores extremos: um único outlier infla a amplitude.
- Não diz como os demais valores estão distribuídos entre os extremos.

Exemplo: os conjuntos 1, 2, 3, 4, 5 e 1, 1, 1, 1, 5 têm ambos amplitude 4, mas o primeiro está espalhado e o segundo está concentrado nas extremidades. Para entender a distribuição completa, usam-se variância e desvio padrão (lições 205 e 206).

### Erros comuns

- **Esquecer que subtrair um negativo soma.** Ex.: $12 - (-3) = 15$, não 9.
- **Usar a amplitude como se ela representasse todos os dados.** Ela ignora tudo exceto os dois extremos.
- **Confundir amplitude total com amplitude de classe** (usada em tabelas de frequências, lição 102). A amplitude de classe é o tamanho de cada intervalo; a amplitude total é a largura de todo o conjunto.

### Conexões

A amplitude é o ponto de partida para medir dispersão. Em seguida vem a **variância** (lição 205), que considera todos os valores em relação à média, não apenas os extremos.
