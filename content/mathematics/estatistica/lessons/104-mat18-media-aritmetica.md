---
skill: mat18-media-aritmetica
title: "Média aritmética"
---

A **média aritmética** é a medida de tendência central mais conhecida: some todos os valores e divida pela quantidade deles. Ela responde "qual é o valor típico" de um conjunto.

Esta lição pressupõe que você já sabe organizar dados em tabelas e ler gráficos (lições anteriores).

### A fórmula

Para um conjunto de $n$ valores $x_1, x_2, \dots, x_n$:

$$
\bar{x} = \frac{\sum_{i=1}^{n} x_i}{n} = \frac{x_1 + x_2 + \cdots + x_n}{n}
$$

O símbolo $\bar{x}$ se lê "x-barra" e representa a média amostral. O símbolo $\sum$ (sigma) significa "soma de".

### Exemplo passo a passo

Calcule a média das notas 4, 8, 10 e 14.

1. Some os valores: $4 + 8 + 10 + 14 = 36$.
2. Conte a quantidade: $n = 4$.
3. Divida: $36 \div 4 = 9$.

$$
\bar{x} = \frac{4 + 8 + 10 + 14}{4} = \frac{36}{4} = 9
$$

A média das notas é 9.

Outro exemplo: média de 2, 4, 6, 8 e 10.

1. Soma: $2 + 4 + 6 + 8 + 10 = 30$.
2. Quantidade: 5.
3. Média: $30 \div 5 = 6$.

### Propriedades úteis

- Se você **soma a mesma constante** a todos os valores, a média aumenta pela mesma constante.
- Se você **multiplica todos os valores** pela mesma constante $k$, a média também é multiplicada por $k$.
- Se todos os valores são iguais, a média é esse valor.

### Erros comuns

- **Esquecer de dividir pela quantidade de valores** (ficar só com a soma).
- **Contar errado a quantidade de valores** ($n$), especialmente quando há repetições.
- **Achar que a média é sempre um dos valores do conjunto.** Ela pode não estar na lista (ex.: média de 1 e 2 é 1,5, que não está no conjunto).
- **Esquecer que a média é sensível a valores extremos.** Um valor muito alto ou muito baixo "puxa" a média para si (por isso, em distribuições com outliers, a mediana costuma ser mais representativa — ver lição de mediana).

### Conexões

A média aritmética simples pressupõe que todos os valores têm a mesma importância. Quando cada valor tem um peso diferente, usa-se a **média ponderada** (lição seguinte, nível intermediário).
