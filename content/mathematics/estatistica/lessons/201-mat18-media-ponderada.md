---
skill: mat18-media-ponderada
title: "Média ponderada"
---

Às vezes nem todos os dados têm a mesma importância. Uma prova de peso 2 deve contar mais que um trabalho de peso 1. A **média ponderada** leva isso em conta: cada valor multiplica seu peso, e o resultado divide pela soma dos pesos.

Esta lição pressupõe a média aritmética simples (lição anterior, nível 104).

### A fórmula

Para valores $x_1, \dots, x_n$ com pesos $w_1, \dots, w_n$:

$$
\bar{x}_p = \frac{\sum_{i=1}^{n} w_i x_i}{\sum_{i=1}^{n} w_i} = \frac{w_1 x_1 + w_2 x_2 + \cdots + w_n x_n}{w_1 + w_2 + \cdots + w_n}
$$

O numerador é a soma dos valores ponderados; o denominador é a soma dos pesos.

### Exemplo passo a passo

Uma prova vale peso 2 e um trabalho vale peso 1. O aluno tirou 9 na prova e 6 no trabalho. Qual a média ponderada?

1. Multiplique cada nota pelo seu peso: $9 \times 2 = 18$ e $6 \times 1 = 6$.
2. Some os resultados: $18 + 6 = 24$.
3. Some os pesos: $2 + 1 = 3$.
4. Divida: $24 \div 3 = 8$.

$$
\bar{x}_p = \frac{9 \times 2 + 6 \times 1}{2 + 1} = \frac{18 + 6}{3} = \frac{24}{3} = 8
$$

A média ponderada é 8.

Outro exemplo: notas 5 (peso 1), 7 (peso 1) e 8 (peso 2).

$$
\bar{x}_p = \frac{5 \times 1 + 7 \times 1 + 8 \times 2}{1 + 1 + 2} = \frac{5 + 7 + 16}{4} = \frac{28}{4} = 7
$$

### Quando os pesos são iguais

Se todos os pesos são iguais (ex.: todos 1), a média ponderada se reduz à média aritmética simples. Os pesos se cancelam na divisão.

### Exemplo com preços (quantidade como peso)

Uma loja vendeu 3 produtos a R$ 10 e 7 produtos a R$ 20. Qual o preço médio por produto? Aqui o "peso" é a quantidade vendida de cada preço.

$$
\bar{x}_p = \frac{3 \times 10 + 7 \times 20}{3 + 7} = \frac{30 + 140}{10} = \frac{170}{10} = 17
$$

O preço médio por produto é R$ 17.

### Erros comuns

- **Esquecer de dividir pela soma dos pesos** (dividir só pela quantidade de valores).
- **Usar o peso errado em cada valor** (trocar peso 1 e peso 2, por exemplo).
- **Achar que a média ponderada pode ficar fora do intervalo [mínimo, máximo].** Ela é uma média convexa: sempre fica entre o menor e o maior valor.

### Conexões

A média ponderada é o fundamento para entender notas finais com pesos diferentes e, mais adiante, para médias em distribuições agrupadas. Depois vem a **mediana** (lição 202), outra medida de centro que não usa pesos.
