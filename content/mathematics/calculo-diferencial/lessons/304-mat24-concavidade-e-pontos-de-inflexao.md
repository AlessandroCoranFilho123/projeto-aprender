---
skill: mat24-concavidade-e-pontos-de-inflexao
title: "Concavidade e pontos de inflexão"
---

A segunda derivada $f''$ diz como a primeira derivada muda — ou seja, a **curvatura** do gráfico. Se $f'' > 0$, o gráfico se curva "para cima" (como uma taça); se $f'' < 0$, "para baixo" (como uma colher). Onde a concavidade muda, há um **ponto de inflexão**.

**Neste tópico:** analisar a curvatura de gráficos utilizando derivadas. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **avançado**.

### Notação

- $f''(x) > 0$: $f$ é côncava para cima (convexa).
- $f''(x) < 0$: $f$ é côncava para baixo.
- Ponto de inflexão: $f''(c) = 0$ (ou não existe) **e** a concavidade muda de lado.

### Exemplo passo a passo

Encontre o ponto de inflexão de $f(x) = x^3$.

$$
f'(x) = 3x^2
$$

$$
f''(x) = 6x
$$

Igualando a zero: $6x = 0 \Rightarrow x = 0$. Verifique a troca de sinal:

- Para $x < 0$, $f''(x) < 0$ (côncava para baixo).
- Para $x > 0$, $f''(x) > 0$ (côncava para cima).

Como a concavidade muda, $x = 0$ é ponto de inflexão.

### Erros comuns

- **Achar que $f''(x) = 0$ sempre é inflexão:** não é suficiente. Exemplo: $f(x) = x^4$ tem $f''(0) = 0$, mas $f''(x) = 12x^2 \ge 0$ em toda a reta (não muda de sinal) — então não é inflexão.
- **Esquecer de verificar a troca de sinal:** o ponto candidato precisa de concavidade diferente dos dois lados.
- **Confundir concavidade com crescente/decrescente:** crescendo ou decrescendo diz respeito a $f'$; côncava para cima/baixo diz respeito a $f''$.

### Conexão com o próximo tópico

A concavidade sustenta os **teoremas do cálculo diferencial** (skill 305), como o valor médio, que relaciona a derivada instantânea à taxa média no intervalo.
