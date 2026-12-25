---
skill: mat19-probabilidade-condicional
title: "Probabilidade condicional"
---

Às vezes temos uma informação extra que muda o cenário. A **probabilidade condicional** é a chance de um evento $B$ dado que já sabemos que outro evento $A$ ocorreu. Restringimos o espaço amostral aos resultados de $A$, que passa a ser o "novo todo".

### Notação

$P(B \mid A)$ se lê "probabilidade de $B$ dado $A$" e vale:

$$
P(B \mid A) = \frac{P(A \cap B)}{P(A)} \qquad (P(A) > 0)
$$

O numerador é a interseção (ambos acontecem) e o denominador é o "novo universo" ($A$ já ocorreu).

Uma forma equivalente, muito usada, é a regra do produto:

$$
P(A \cap B) = P(A) \times P(B \mid A)
$$

### Exemplo resolvido passo a passo

**Questão.** Uma urna tem 3 bolas vermelhas e 2 azuis. Tirando 2 bolas **sem reposição**, qual a probabilidade de a segunda ser vermelha, dado que a primeira foi vermelha?

**Passo 1 — depois da primeira retirada.** Retiramos 1 vermelha, então restam 2 vermelhas e 2 azuis, ou seja, 4 bolas no total.

**Passo 2 — aplicar a condicional.** Dado que a primeira foi vermelha, a segunda sai das 4 bolas restantes, das quais 2 são vermelhas:

$$
P(\text{segunda vermelha} \mid \text{primeira vermelha}) = \frac{2}{4} = 50\%
$$

### Outro exemplo

**Questão.** Num baralho de 52 cartas, qual a probabilidade de a carta ser de copas, dado que ela é vermelha?

Das 26 cartas vermelhas (13 copas + 13 ouros), 13 são copas:

$$
P(\text{copas} \mid \text{vermelha}) = \frac{13}{26} = 50\%
$$

### Conexões

Este skill depende de `mat19-eventos-independentes` (para entender quando a condicional "desaparece": $P(B \mid A) = P(B)$). É a base direta do `mat19-teorema-de-bayes`, que inverte a condicional ($P(B \mid A)$ vira $P(A \mid B)$), e do cálculo de interseções em `mat19-distribuicao-binomial`.

### Erros comuns

- Inverter a condicional: $P(B \mid A)$ geralmente é diferente de $P(A \mid B)$ (a confusão da inversa, tratada em Bayes).
- Esquecer que a condição restringe o universo: o denominador é $P(A)$, não $P(\Omega) = 1$.
- Aplicar a fórmula de independência ($P(A)\times P(B)$) quando os eventos são dependentes (ex.: sem reposição).
