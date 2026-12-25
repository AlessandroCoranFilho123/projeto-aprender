---
skill: mat18-mediana
title: "Mediana"
---

A **mediana** é o valor que fica exatamente no meio de um conjunto de dados **ordenados**. Ela divide os dados em duas partes iguais: cerca de 50% dos valores ficam abaixo e 50% acima. Diferente da média, ela não é puxada por valores extremos.

Esta lição pressupõe a média aritmética (lição anterior, nível 104) e a média ponderada (lição 201).

### Como calcular

1. Ordene os dados do menor para o maior.
2. Se a quantidade de valores for **ímpar**, a mediana é o valor central.
3. Se a quantidade for **par**, a mediana é a média dos dois valores centrais.

### Exemplo passo a passo

Conjunto: 3, 7, 5.

1. Ordene: 3, 5, 7.
2. Quantidade é 3 (ímpar). O valor central (2º) é 5.

Mediana = 5.

Conjunto par: 1, 2, 4, 5.

1. Já está ordenado: 1, 2, 4, 5.
2. Quantidade é 4 (par). Os dois centrais são 2 e 4.
3. Média dos centrais: $(2 + 4) \div 2 = 3$.

Mediana = 3.

Conjunto com repetições: 1, 1, 2, 2, 2, 3, 3.

1. Já ordenado. Quantidade é 7 (ímpar). O 4º valor (central) é 2.

Mediana = 2.

### Mediana vs. média

| Situação | Média | Mediana |
|---|---|---|
| Dados simétricos, sem outliers | Similar | Similar |
| Dados com outlier extremo | Puxada para o outlier | Pouco afetada |

Exemplo: 1, 2, 3, 4, 100.
- Média: $(1+2+3+4+100) \div 5 = 110 \div 5 = 22$.
- Mediana: 3 (o valor central do conjunto ordenado).

A média (22) está muito acima da maioria dos valores por causa do 100. A mediana (3) representa melhor o "típico" desse conjunto.

### Erros comuns

- **Esquecer de ordenar os dados** antes de procurar o meio. Sem ordenação não há "central".
- **Com quantidade par, escolher só um dos dois centrais** em vez de tirar a média deles.
- **Confundir mediana com média.** São medidas diferentes; em distribuições assimétricas podem ser muito distantes.

### Conexões

A mediana é o segundo quartil (Q2) e o percentil 50 — veremos isso em **Quartis e percentis** (lição 207). Depois vem a **moda** (lição 203), a terceira medida de tendência central.
