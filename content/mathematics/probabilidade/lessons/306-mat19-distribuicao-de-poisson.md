---
skill: mat19-distribuicao-de-poisson
title: "Distribuição de Poisson"
---

A **distribuição de Poisson** modela o número de eventos que ocorrem em um intervalo fixo de tempo ou espaço, dado que esses eventos acontecem com uma taxa média conhecida $\lambda$ e de forma independente. Exemplos típicos: chamadas por hora em um call center, acidentes por mês em uma rodovia, erros de digitação por página.

### Notação

Se $X \sim \text{Poisson}(\lambda)$, a probabilidade de exatamente $k$ eventos é:

$$
P(X = k) = e^{-\lambda} \, \frac{\lambda^k}{k!} \qquad (k = 0, 1, 2, \dots)
$$

onde $e \approx 2{,}718$ é o número de Euler e $\lambda$ é a taxa média de eventos por intervalo.

Propriedades marcantes:

$$
E[X] = \lambda \qquad \text{e} \qquad \operatorname{Var}(X) = \lambda
$$

(na distribuição de Poisson, média e variância são iguais).

### Exemplo resolvido passo a passo

**Questão.** Um centro de contato recebe em média 2 chamadas por hora. Qual a probabilidade de receber exatamente 3 chamadas em uma hora?

**Passo 1 — identificar parâmetros.** $\lambda = 2$ (média por hora), $k = 3$ (queremos exatamente 3).

**Passo 2 — aplicar a fórmula de Poisson.**

$$
P(X = 3) = e^{-2} \, \frac{2^3}{3!} = e^{-2} \times \frac{8}{6} = e^{-2} \times \frac{4}{3}
$$

Com $e^{-2} \approx 0{,}1353$:

$$
P(X = 3) \approx 0{,}1353 \times 1{,}3333 \approx 0{,}1804 = 18{,}04\%
$$

### Escala de $\lambda$

Se o intervalo muda, $\lambda$ escala proporcionalmente. Se são 2 chamadas/hora, em 3 horas a média é $\lambda = 2 \times 3 = 6$ chamadas.

### Conexões

Este skill depende de `mat19-distribuicao-binomial` (pré-requisito declarado). A Poisson surge como limite da binomial quando $n$ é grande, $p$ é pequeno e $np = \lambda$ se mantém fixo (a "lei dos números raros"). É também a base da `mat19-distribuicao-exponencial`, que modela o tempo entre eventos de um processo de Poisson.

### Erros comuns

- Usar Poisson para "tempo entre eventos": isso é exponencial; Poisson conta o número de eventos no intervalo.
- Esquecer que $k$ pode ser qualquer inteiro não negativo ($0, 1, 2, \dots$): $P(X = k) > 0$ para todo $k \ge 0$.
- Acreditar que $\lambda$ precisa ser inteiro: não, é uma taxa média (pode ser 2,3 eventos/hora, por exemplo).
