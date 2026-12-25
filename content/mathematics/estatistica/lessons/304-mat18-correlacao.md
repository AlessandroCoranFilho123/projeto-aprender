---
skill: mat18-correlacao
title: "Correlação"
---

A **correlação** mede a intensidade e a direção da relação linear entre duas variáveis numéricas. O coeficiente de correlação linear de Pearson, denotado por $r$, varia de $-1$ a $+1$.

Esta lição é avançada (304) e pressupõe assimetria/curtose (lição anterior, 303).

### O coeficiente $r$

$$
r \in [-1, +1]
$$

- $r = +1$: correlação linear positiva perfeita (pontos sobre uma reta crescente).
- $r = -1$: correlação linear negativa perfeita (pontos sobre uma reta decrescente).
- $r = 0$: ausência de correlação linear (pode haver relação não linear).
- Quanto mais próximo de $1$ ou $-1$ o $|r|$, mais forte a correlação linear.

### Interpretação do sinal e da magnitude

- **Sinal positivo**: as variáveis se movem na mesma direção (uma sobe, a outra sobe).
- **Sinal negativo**: se movem em direções opostas (uma sobe, a outra cai).
- **Magnitude ($|r|$)**: intensidade da relação linear.

### Exemplo

Horas de estudo e notas da prova tendem a subir juntas: correlação positiva ($0 < r \le 1$).
Preço de um produto e quantidade procurada tendem a se mover em direções opostas: correlação negativa ($-1 \le r < 0$).

### Gráfico de dispersão

O scatter plot plota cada par $(x, y)$ como um ponto. O desenho revela direção, forma e intensidade da relação, complementando o número $r$.

### Erros comuns

- **Correlação não implica causalidade.** Duas variáveis podem estar correlacionadas por causa de um terceiro fator (variável de confusão) ou por coincidência.
- **$r = 0$ não significa "sem relação".** Significa apenas sem relação *linear*; pode haver relação quadrática, exponencial, etc.
- **$r$ mede apenas relação linear.** Uma relação forte em curva pode ter $r$ próximo de zero.

### Conexões

A correlação mede a associação entre duas variáveis. A próxima lição (**Regressão linear**, 305) vai além: modela a relação com uma equação para fazer previsões.
