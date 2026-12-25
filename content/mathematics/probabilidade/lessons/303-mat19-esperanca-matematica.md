---
skill: mat19-esperanca-matematica
title: "Esperança matemática"
---

A **esperança matemática** (ou valor esperado) de uma variável aleatória é a média de longo prazo que se obteria repetindo o experimento muitas vezes. Não é o resultado mais provável, nem um valor que necessariamente ocorre; é a média ponderada dos valores pelas suas probabilidades.

### Notação

Para uma variável discreta $X$ que assume valores $x_1, \dots, x_n$ com probabilidades $P(x_1), \dots, P(x_n)$:

$$
E[X] = \sum_{i} x_i \cdot P(x_i)
$$

Cada valor "pesa" na proporção da sua chance de ocorrer.

### Exemplo resolvido passo a passo

**Questão.** $X$ = número de caras em 2 lançamentos de uma moeda honesta. Qual é $E[X]$?

**Passo 1 — tabela valor → probabilidade.** Dos 4 resultados $\{CC, CK, KC, KK\}$:

- $X = 0$ (KK): 1 caso → $P(0) = 1/4$
- $X = 1$ (CK, KC): 2 casos → $P(1) = 2/4$
- $X = 2$ (CC): 1 caso → $P(2) = 1/4$

**Passo 2 — aplicar a fórmula.**

$$
E[X] = 0 \times \frac{1}{4} + 1 \times \frac{2}{4} + 2 \times \frac{1}{4} = 0 + \frac{2}{4} + \frac{2}{4} = \frac{4}{4} = 1
$$

### Outro exemplo

**Questão.** $X$ assume 1 e 5 com probabilidades iguais. Qual é $E[X]$?

$$
E[X] = 1 \times 0{,}5 + 5 \times 0{,}5 = 0{,}5 + 2{,}5 = 3
$$

### Propriedade importante: linearidade

$$
E[X + Y] = E[X] + E[Y]
$$

isso vale sempre, mesmo que $X$ e $Y$ sejam dependentes. É uma das propriedades mais úteis da esperança.

### Conexões

Este skill depende de `mat19-variaveis-aleatorias` (precisa de $X$ e sua distribuição). A esperança é o centro dos próximos skills: `mat19-variancia-e-desvio-padrao-probabilisticos` (usa $E[X]$ para medir dispersão) e as distribuições binomial, Poisson e exponencial (cuja esperança é um parâmetro chave: $np$, $\lambda$ e $1/\lambda$).

### Erros comuns

- Confundir esperança com "valor mais provável": o valor mais frequente (moda) pode ser diferente da média esperada.
- Acreditar que a esperança precisa ser um valor que ocorre na prática (ex.: média de 1,5 filho por família é uma expectativa válida, embora nenhuma família tenha 1,5 filhos).
- Esquecer de ponderar pelos pesos das probabilidades (fazer média simples quando as chances são diferentes).
