---
skill: mat19-distribuicao-binomial
title: "Distribuição binomial"
---

A **distribuição binomial** modela o número de sucessos em um número fixo $n$ de ensaios independentes, cada um com dois resultados (sucesso/fracasso) e a mesma probabilidade de sucesso $p$. É a distribuição de "quantas caras em $n$ moedas" ou "quantos produtos aprovados em $n$ inspeções".

### Notação

Se $X \sim \text{Binomial}(n, p)$, a probabilidade de exatamente $k$ sucessos é:

$$
P(X = k) = C(n,k)\, p^k \, (1-p)^{n-k}
$$

onde $C(n,k) = \frac{n!}{k!(n-k)!}$ escolhe quais dos $n$ ensaios são sucessos, $p^k$ é a chance dos sucessos e $(1-p)^{n-k}$ a chance dos fracassos.

Seus parâmetros-chave são:

$$
E[X] = np \qquad \text{e} \qquad \operatorname{Var}(X) = np(1-p)
$$

### Exemplo resolvido passo a passo

**Questão.** Para uma binomial com $n = 4$ e $p = 1/2$, qual é $E[X]$?

**Passo 1 — identificar parâmetros.** $n = 4$ ensaios, $p = 1/2$ de sucesso em cada.

**Passo 2 — aplicar a fórmula da esperança.**

$$
E[X] = n \cdot p = 4 \times \frac{1}{2} = 2
$$

Interpretação: em média, 2 sucessos em 4 ensaios.

### Outro exemplo

**Questão.** Para a mesma binomial ($n = 4$, $p = 1/2$), qual é $\operatorname{Var}(X)$?

$$
\operatorname{Var}(X) = n\,p\,(1-p) = 4 \times \frac{1}{2} \times \frac{1}{2} = 4 \times 0{,}25 = 1
$$

### Condições para ser binomial

1. Número fixo de ensaios $n$.
2. Dois resultados por ensaio (sucesso/fracasso).
3. Probabilidade $p$ constante em todos os ensaios.
4. Ensaios independentes.

Se faltar alguma (ex.: probabilidade muda sem reposição), o modelo correto é outro (hipergeométrica, por exemplo).

### Conexões

Este skill depende de `mat19-variancia-e-desvio-padrao-probabilisticos` (pré-requisito declarado) e de `mat19-analise-combinatoria` (usa $C(n,k)$). A binomial é a ponte para a `mat19-distribuicao-de-poisson`, que surge como limite da binomial quando $n$ é grande e $p$ é pequeno (com $np$ fixo).

### Erros comuns

- Esquecer o fator $C(n,k)$: não basta $p^k(1-p)^{n-k}$; precisa escolher quais ensaios deram sucesso.
- Acreditar que $p$ pode mudar entre ensaios: na binomial, $p$ é constante.
- Usar binomial para "tempo até o próximo evento" (que é exponencial) ou "até o primeiro sucesso" (que é geométrica).
