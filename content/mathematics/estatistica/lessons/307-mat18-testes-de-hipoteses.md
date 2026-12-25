---
skill: mat18-testes-de-hipoteses
title: "Testes de hipóteses"
---

Um **teste de hipóteses** avalia se há evidências amostrais suficientes para rejeitar uma hipótese em favor de outra. É o procedimento formal para decidir, com um risco controlado, se um efeito observado na amostra é real ou pode ser atribuído ao acaso.

Esta lição é avançada (307) e pressupõe inferência estatística (lição anterior, 306).

### H0 e H1

- **Hipótese nula ($H_0$)**: afirma "nenhum efeito" ou "nenhuma diferença". É o status quo que se tenta rejeitar.
- **Hipótese alternativa ($H_1$)**: afirma o que se pretende demonstrar (o efeito existe). É o oposto de $H_0$.

### Nível de significância e erros

O **nível de significância $\alpha$** é a probabilidade de rejeitar $H_0$ quando ela é verdadeira — o risco aceito de erro tipo I (tipicamente $\alpha = 0,05$, ou 5%).

- **Erro tipo I (falso positivo):** rejeitar $H_0$ sendo ela verdadeira. Probabilidade = $\alpha$.
- **Erro tipo II (falso negativo):** não rejeitar $H_0$ sendo ela falsa. Probabilidade = $\beta$.

### p-valor

O **p-valor** é a probabilidade, assumindo $H_0$ verdadeira, de obter um resultado pelo menos tão extremo quanto o observado.

Regra de decisão:
- Se **p-valor < $\alpha$**: rejeita-se $H_0$ (resultado estatisticamente significante).
- Se **p-valor ≥ $\alpha$**: não se rejeita $H_0$ (evidência insuficiente).

Não rejeitar $H_0$ **não prova** que $H_0$ é verdadeira; apenas diz que não há evidência forte o suficiente contra ela.

### Exemplo passo a passo

Pesquisador quer testar se uma nova medicação reduz a pressão arterial.

- $H_0$: a medicação não tem efeito (mudança = 0).
- $H_1$: a medicação reduz a pressão (mudança < 0).
- $\alpha = 0,05$.

A amostra produz p-valor = 0,03.

Como $0,03 < 0,05$, rejeita-se $H_0$: há evidência estatisticamente significativa de que a medicação tem efeito (com 5% de risco de erro tipo I).

Se o p-valor fosse 0,10, como $0,10 > 0,05$, não se rejeitaria $H_0$: os dados não são raros o suficiente sob $H_0$ para concluir algo.

### Erros comuns

- **Achar que não rejeitar $H_0$ prova que $H_0 é verdadeira.** Não prova; apenas não há evidência contra.
- **Confundir p-valor com probabilidade de $H_0$ ser verdadeira.** O p-valor é condicionado a $H_0$ verdadeira, não a probabilidade de $H_0$.
- **Confundir erro tipo I com tipo II.** Tipo I = rejeitar $H_0$ verdadeira (falso positivo); tipo II = não rejeitar $H_0$ falsa (falso negativo).

### Conexões

Testes de hipóteses e intervalos de confiança (lição 308) são as duas faces da inferência estatística. O próximo tema fecha o ciclo com regressão múltipla (lição 309).
