---
skill: mat24-aplicacoes-de-derivadas
title: "Aplicações de derivadas"
---

A derivada deixa de ser um cálculo abstrato e passa a medir grandezas reais: velocidade, aceleração, custo marginal, taxa de crescimento. Se $s(t)$ é a posição em função do tempo, $s'(t)$ é a velocidade instantânea e $s''(t)$ é a aceleração.

**Neste tópico:** calcular taxas de variação, velocidades e acelerações. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **avançado**.

### Notação

- Posição: $s(t)$.
- Velocidade instantânea: $v(t) = s'(t)$.
- Aceleração: $a(t) = v'(t) = s''(t)$.

### Exemplo passo a passo

A altura de um projétil é $h(t) = 40t - 5t^2$ (em metros, com $t$ em segundos). Qual é a velocidade em $t = 2$?

$$
v(t) = h'(t) = 40 - 10t
$$

$$
v(2) = 40 - 10 \times 2 = 20
$$

A velocidade em $t = 2$ é $20$ m/s (o projétil ainda está subindo).

### Erros comuns

- **Confundir velocidade média com instantânea:** a média vale num intervalo $\dfrac{\Delta s}{\Delta t}$; a instantânea é a derivada em um ponto.
- **Achar que aceleração é derivada da posição:** a aceleração é a derivada da **velocidade** (segunda derivada da posição).
- **Esquecer as unidades:** velocidade em m/s, aceleração em m/s².

### Conexão com o próximo tópico

Essas taxas de variação levam aos **máximos e mínimos** (skill 302): onde a velocidade é zero, o projétil atinge o ponto mais alto.
