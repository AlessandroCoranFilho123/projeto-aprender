---
skill: mat18-quartis-e-percentis
title: "Quartis e percentis"
---

Quartis e percentis dividem um conjunto ordenado de dados em partes iguais, para dizer onde um valor fica em relação aos outros. O percentil 90, por exemplo, é o valor abaixo do qual estão 90% dos dados.

Esta lição pressupõe o desvio padrão e a mediana (lições anteriores, níveis 206 e 202).

### Quartis

Os quartis dividem os dados em 4 partes de 25% cada:

- **Q1** (primeiro quartil): 25% dos dados estão abaixo dele.
- **Q2** (segundo quartil): 50% abaixo — é a **mediana**.
- **Q3** (terceiro quartil): 75% dos dados estão abaixo dele.

### Percentis

Um percentil $P_k$ é o valor abaixo do qual estão $k\%$ dos dados. Exemplo: o percentil 90 (P90) é o valor abaixo do qual estão 90% dos valores. O percentil 50 coincide com a mediana (Q2).

### Amplitude interquartílica (AIQ)

$$
\text{AIQ} = Q3 - Q1
$$

A AIQ mede a dispersão dos 50% centrais dos dados. É robusta a outliers porque ignora os 25% mais baixos e os 25% mais altos.

### Exemplo passo a passo

Conjunto de 100 valores. Quantos estão abaixo do percentil 90?

P90 significa 90% abaixo: $90\%$ de 100 = 90 valores.

Conjunto com Q1 = 10 e Q3 = 20. Qual a AIQ?

$$
\text{AIQ} = 20 - 10 = 10
$$

### Decis

Os decis dividem os dados em 10 partes iguais (D1 a D9, cada um de 10%). Exemplo: D5 = mediana = percentil 50.

### Erros comuns

- **Confundir o número do percentil com a quantidade de valores abaixo.** O percentil 90 não é o valor 90; é o valor abaixo do qual estão 90% dos dados.
- **Esquecer de ordenar os dados** antes de determinar quartis/percentis.
- **Achar que Q1, Q2, Q3 são valores fixos.** Eles dependem do conjunto; em cada conjunto dão valores diferentes.

### Conexões

Quartis e percentis fecham o nível intermediário. A partir daqui entramos no nível avançado com **Distribuições de probabilidade** (lição 301), que modelam o comportamento aleatório dos dados.
