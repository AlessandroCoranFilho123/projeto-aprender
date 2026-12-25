---
skill: mat18-regressao-multipla
title: "Regressão múltipla"
---

A **regressão múltipla** estende a regressão linear para modelar uma variável dependente $y$ em função de **duas ou mais** variáveis explicativas (preditores). Cada coeficiente mede o efeito da sua variável mantendo as outras constantes (leitura ceteris paribus).

Esta lição é avançada (309) e pressupõe regressão linear (lição anterior, 305).

### A equação geral

Com duas variáveis explicativas:

$$
\hat{y} = b_0 + b_1 x_1 + b_2 x_2
$$

Onde $b_0$ é o intercepto, $b_1$ o efeito de $x_1$ e $b_2$ o efeito de $x_2$. Generaliza-se para $k$ preditores adicionando termos $b_j x_j$.

### Interpretação dos coeficientes

Cada coeficiente $b_j$ mede a variação de $\hat{y}$ quando $x_j$ aumenta uma unidade, com as demais variáveis fixas. Exemplo: se $b_1 = 5$, aumentar $x_1$ em 1 (tudo o resto fixo) aumenta $\hat{y}$ em 5 unidades.

### R² ajustado

O $R^2$ simples nunca diminui ao adicionar preditores, mesmo irrelevantes. O **$R^2$ ajustado** corrige pelo número de preditores: só cresce se a nova variável justificar o "custo" de entrar no modelo, penalizando variáveis desnecessárias.

### Multicolinearidade

Ocorre quando as variáveis explicativas são altamente correlacionadas entre si. Os preditores se "duplicam" e os coeficientes ficam instáveis e pouco interpretáveis.

### Exemplo passo a passo

Modelo: $\hat{y} = 2 + 3x_1 + 4x_2$.

**Pergunta:** Qual é $\hat{y}$ quando $x_1 = 1$ e $x_2 = 2$?

$$
\hat{y} = 2 + 3 \times 1 + 4 \times 2 = 2 + 3 + 8 = 13
$$

Outro modelo: $\hat{y} = 10 - 2x_1 + x_2$. Para $x_1 = 3$ e $x_2 = 7$:

$$
\hat{y} = 10 - 2 \times 3 + 7 = 10 - 6 + 7 = 11
$$

### Erros comuns

- **Ler o coeficiente sem manter as outras variáveis fixas.** O efeito de $x_1$ só é válido ceteris paribus.
- **Achar que $R^2$ ajustado é sempre maior que $R^2$ simples.** Pelo contrário: o ajustado é menor ou igual, pois penaliza preditores desnecessários.
- **Ignorar multicolinearidade.** Preditores correlacionados tornam os coeficientes instáveis.

### Conexões

A regressão múltipla fecha o tema estatística. Ela combina correlação, regressão linear e inferência em um modelo com vários preditores, usado em previsões e análises de impacto.
