---
skill: mat18-distribuicao-normal
title: "Distribuição normal"
---

A **distribuição normal** (ou gaussiana) é a distribuição contínua mais importante da estatística. Sua curva tem formato de sino, simétrica em torno da média, e aparece em fenômenos naturais (altura, peso, erros de medida) e como aproximação de muitas outras distribuições.

Esta lição é avançada (302) e pressupõe distribuições de probabilidade (lição anterior, 301).

### Parâmetros

A normal é definida por dois parâmetros:

- $\mu$ (mu): a média, que é o centro da curva.
- $\sigma$ (sigma): o desvio padrão, que mede a largura da curva.

Notação: $X \sim N(\mu, \sigma^2)$.

### Propriedades principais

- Simétrica em torno de $\mu$: média = mediana = moda.
- A curva inteira tem área 1 (probabilidade total).
- Regra empírica (68-95-99,7):
  - Cerca de 68% dos valores estão em $\mu \pm 1\sigma$.
  - Cerca de 95% estão em $\mu \pm 2\sigma$.
  - Cerca de 99,7% estão em $\mu \pm 3\sigma$.

### Escore z (padronização)

Para comparar valores de normais diferentes, padroniza-se com o escore z:

$$
z = \frac{x - \mu}{\sigma}
$$

O escore z diz quantos desvios padrão o valor $x$ está acima ou abaixo da média.

### Exemplo passo a passo

Alturas seguem $N(170, 10^2)$, ou seja, $\mu = 170$ cm e $\sigma = 10$ cm.

**Pergunta:** Que porcento está entre 160 e 180 cm?

160 = $170 - 10 = \mu - 1\sigma$; 180 = $170 + 10 = \mu + 1\sigma$. Pela regra empírica, cerca de 68%.

**Pergunta:** Que porcento está FORA de 160 a 180?

$100\% - 68\% = 32\%$ (16% em cada cauda).

**Pergunta:** Que porcento está acima de 55 em uma $N(50, 5^2)$?

55 = $50 + 5 = \mu + 1\sigma$. 68% ficam entre 45 e 55; 32% ficam fora, metade acima: 16%.

### Erros comuns

- **Achar que a regra 68-95-99,7 vale para qualquer distribuição.** Ela é característica da normal; outras formas exigem cálculo próprio.
- **Confundir desvio padrão com variância na notação.** $N(\mu, \sigma^2)$ usa a variância como segundo parâmetro.
- **Esquecer que a normal é contínua:** a probabilidade de um valor exato é zero; fala-se de intervalos.

### Conexões

A normal é a base para testes de hipóteses e intervalos de confiança (lições 307 e 308). Depois vem a assimetria e curtose (lição 303), que descrevem desvios da normalidade.
