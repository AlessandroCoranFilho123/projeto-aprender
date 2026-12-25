---
skill: mat18-regressao-linear
title: "Regressão linear"
---

A **regressão linear** modela a relação entre uma variável dependente $y$ e uma variável independente $x$ por uma reta, permitindo fazer previsões. O ajuste usa o método dos mínimos quadrados.

Esta lição é avançada (305) e pressupõe correlação (lição anterior, 304).

### A reta de regressão

$$
y = a + bx
$$

Onde $a$ é o intercepto (valor de $y$ quando $x = 0$) e $b$ é a inclinação (variação de $y$ por unidade de $x$). No contexto de regressão, escreve-se frequentemente $\hat{y} = b_0 + b_1 x$ para o valor previsto.

### Método dos mínimos quadrados

A reta escolhida minimiza a soma dos quadrados dos resíduos:

$$
\sum_{i} (y_i - \hat{y}_i)^2
$$

Onde o resíduo de um ponto é:

$$
\text{resíduo} = y_{\text{observado}} - y_{\text{previsto}}
$$

### Coeficiente de determinação $R^2$

$$
R^2 \in [0, 1]
$$

$R^2$ mede a fração da variância de $y$ explicada pelo modelo. $R^2 = 1$ significa ajuste perfeito; $R^2 = 0$ significa que o modelo não explica nada da variação.

### Exemplo passo a passo

Reta de regressão: $y = 2x + 1$.

**Pergunta:** Qual é $y$ quando $x = 5$?

$$
y = 2 \times 5 + 1 = 11
$$

Outro exemplo: pontos $(1, 2)$, $(2, 4)$, $(3, 6)$ estão alinhados na reta $y = 2x$. Previsão para $x = 5$:

$$
y = 2 \times 5 = 10
$$

(resíduo zero, pois o ponto está exatamente na reta).

Modelo salário: $y = 50 + 2x$ ($x$ em anos de experiência). Previsão para 10 anos:

$$
y = 50 + 2 \times 10 = 70
$$

### Erros comuns

- **Confundir correlação com regressão.** Correlação mede associação; regressão ajusta um modelo para prever.
- **Extrapolar muito além da faixa dos dados.** Fora da amostra, o comportamento pode deixar de ser linear.
- **Achar que $R^2 = 0,81$ significa "81% dos pontos estão na reta".** Significa que 81% da variância de $y$ é explicada pelo modelo (a correlação seria $r = \sqrt{0,81} = 0,9$).

### Conexões

A regressão linear com uma variável independente se generaliza para a **regressão múltipla** (lição 309), com várias variáveis explicativas.
