---
skill: mat19-variaveis-aleatorias
title: "Variáveis aleatórias"
---

Até aqui falamos de eventos (sair par, chover). Uma **variável aleatória** vai além: associa um valor numérico a cada resultado do experimento. Assim, em vez de perguntar "saiu cara ou coroa?", perguntamos "quantas caras saíram em 3 lançamentos?".

### Notação

Uma variável aleatória $X$ é uma função $X : \Omega \to \mathbb{R}$ que atribui um número a cada resultado. Seus valores possíveis formam o **conjunto de valores** (ou suporte) de $X$.

- **Discreta:** assume uma lista finita ou contável de valores (ex.: número de caras: $\{0,1,2,3\}$).
- **Contínua:** assume qualquer valor em um intervalo (ex.: altura de uma pessoa).

A **distribuição de probabilidade** de $X$ discreta lista cada valor possível e sua probabilidade; as probabilidades somam 1.

### Exemplo resolvido passo a passo

**Questão.** $X$ = número de caras em 2 lançamentos de uma moeda honesta. Qual é $P(X = 1)$?

**Passo 1 — espaço amostral dos lançamentos.** $\{CC, CK, KC, KK\}$ (C = cara, K = coroa), 4 resultados equiprováveis.

**Passo 2 — valores de $X$.** $X(CC) = 2$, $X(CK) = 1$, $X(KC) = 1$, $X(KK) = 0$. Assim os valores possíveis são $\{0, 1, 2\}$.

**Passo 3 — calcular $P(X = 1)$.** Exatamente 1 cara ocorre em 2 dos 4 resultados (CK e KC):

$$
P(X = 1) = \frac{2}{4} = 50\%
$$

### Outro exemplo

**Questão.** Com o mesmo $X$, qual é $P(X = 0)$?

Só $KK$ dá zero caras: 1 de 4 resultados.

$$
P(X = 0) = \frac{1}{4} = 25\%
$$

### Conexões

Este skill depende de `mat19-teorema-de-bayes` (pré-requisito declarado) e de todos os skills anteriores de probabilidade de eventos. A variável aleatória é o ponteiro para os próximos skills: `mat19-esperanca-matematica` (média de $X$) e `mat19-variancia-e-desvio-padrao-probabilisticos` (dispersão de $X$).

### Erros comuns

- Achar que $P(X = \text{valor fora do suporte})$ é indefinido: na verdade é 0 (ex.: variável que só assume inteiros, $P(X = 2{,}5) = 0$).
- Confundir a variável com um único resultado: $X$ é uma função definida em todo o espaço amostral, não um sorteio isolado.
- Esquecer que as probabilidades de todos os valores de uma discreta somam 1.
