---
skill: mat19-distribuicao-exponencial
title: "Distribuição exponencial"
---

Enquanto a Poisson conta o número de eventos em um intervalo, a **distribuição exponencial** modela o tempo até o próximo evento de um processo de Poisson. Exemplo: o tempo entre chamadas de um call center, o tempo até o próximo ônibus, o tempo de vida de um componente eletrônico.

### Notação

Se $X \sim \text{Exponencial}(\lambda)$ (taxa $\lambda > 0$), a função densidade de probabilidade é:

$$
f(x) = \lambda e^{-\lambda x} \qquad (x \ge 0)
$$

A probabilidade de o tempo ser maior que um valor $x$ (função de sobrevivência) é:

$$
P(X > x) = e^{-\lambda x}
$$

Seus parâmetros-chave são:

$$
E[X] = \frac{1}{\lambda} \qquad \text{e} \qquad \operatorname{Var}(X) = \frac{1}{\lambda^2}
$$

### Propriedade de "sem memória" (memoryless)

$$
P(X > s + t \mid X > s) = P(X > t)
$$

Já se esperou $s$ unidades de tempo? A chance de aguardar mais $t$ é a mesma de quem acabou de chegar. O processo "esquece" o tempo já decorrido.

### Exemplo resolvido passo a passo

**Questão.** Eventos seguem taxa $\lambda = 0{,}2$ por minuto. Qual é o tempo médio entre eventos?

**Passo 1 — identificar a taxa.** $\lambda = 0{,}2$ eventos por minuto.

**Passo 2 — aplicar a fórmula da média.**

$$
E[X] = \frac{1}{\lambda} = \frac{1}{0{,}2} = 5 \text{ minutos}
$$

Interpretação: em média, 5 minutos entre dois eventos consecutivos.

### Outro exemplo

**Questão.** Com taxa $\lambda = 1/4$ por hora, qual o tempo médio de espera?

$$
E[X] = \frac{1}{1/4} = 4 \text{ horas}
$$

### Conexões

Este skill depende de `mat19-distribuicao-de-poisson` (pré-requisito declarado): o tempo entre eventos de um processo de Poisson é exponencial. A exponencial é contínua (ao contrário da contagem discreta de Poisson), e para variáveis contínuas $P(X = \text{valor exato}) = 0$ (probabilidade é área).

### Erros comuns

- Confundir Poisson (número de eventos no intervalo, discreta) com exponencial (tempo até o próximo evento, contínua).
- Acreditar que $P(X = \text{valor exato})$ é diferente de zero em uma contínua: é sempre 0; trabalhamos com intervalos.
- Esquecer que quanto maior $\lambda$, menor o tempo médio ($1/\lambda$): eventos mais frequentes significam esperas mais curtas.
