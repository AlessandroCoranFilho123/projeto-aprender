---
skill: mat20-permutacao-com-repeticao
title: "Permutação com repetição"
---

A **permutação com repetição** conta anagramas: de quantas maneiras se pode ordenar $n$ objetos quando alguns deles são iguais entre si? Cópias idênticas trocadas de lugar não produzem uma ordem nova, então se divide o total $n!$ pelo fatorial do tamanho de cada grupo de repetidos.

Neste nível intermediário, você deve aplicar a fórmula $n!/(n_1!\,n_2!\cdots)$ a palavras com letras repetidas.

### Notação

Se há $n$ objetos no total, com grupos de tamanhos $n_1, n_2, \dots, n_k$ de objetos idênticos (e $n_1 + n_2 + \cdots + n_k = n$), o número de ordenações distintas é:

$$
\frac{n!}{n_1! \, n_2! \, \cdots \, n_k!}
$$

Quando não há repetições (cada $n_i = 1$), a fórmula se reduz à permutação simples $n!$.

### Exemplo passo a passo

Quantos anagramas distintos tem a palavra **BANANA** (6 letras, com A repetido 3 vezes e N repetido 2 vezes)?

1. Total de letras: $n = 6$.
2. Repetições: A aparece 3 vezes ($n_1 = 3$), N aparece 2 vezes ($n_2 = 2$), B aparece 1 vez.
3. Aplique a fórmula:

$$
\frac{6!}{3! \, 2!} = \frac{720}{6 \times 2} = \frac{720}{12} = 60
$$

Há **60** anagramas distintos de BANANA.

### Erros comuns

- **Esquecer de dividir pelas repetições.** Calcular apenas $6! = 720$ conta ordens que diferem apenas pela troca de letras idênticas como se fossem diferentes, superestimando o resultado.
- **Dividir apenas pelo maior grupo.** É preciso dividir pelo fatorial de **cada** grupo de repetidos ($3!$ e $2!$ no exemplo), não só por um deles.

---

Este tópico pertence ao tema **Análise combinatória — contagem e possibilidades** e está no nível **intermediário**.
