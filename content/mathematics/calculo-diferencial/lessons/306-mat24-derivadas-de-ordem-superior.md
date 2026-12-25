---
skill: mat24-derivadas-de-ordem-superior
title: "Derivadas de ordem superior"
---

A derivada de uma função é, ela mesma, uma função — que pode ser derivada novamente. Essas são as **derivadas sucessivas**: segunda ($f''$), terceira ($f'''$), quarta ($f''''$), e assim por diante. Elas medem a taxa de variação da taxa de variação.

**Neste tópico:** calcular derivadas sucessivas e analisar suas aplicações. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **avançado**.

### Notação

$$
f''(x) = \frac{d}{dx} f'(x), \qquad f'''(x) = \frac{d}{dx} f''(x), \qquad f^{(4)}(x) = \frac{d}{dx} f'''(x)
$$

Na física, se $s(t)$ é a posição, $s'(t)$ é a velocidade, $s''(t)$ é a aceleração e $s'''(t)$ é o "jerk" (taxa de variação da aceleração).

### Exemplo passo a passo

Para $f(x) = x^4$, calcule $f''(x)$ e $f''(1)$.

$$
f'(x) = 4x^3
$$

$$
f''(x) = 12x^2
$$

$$
f''(1) = 12 \times 1^2 = 12
$$

### Erros comuns

- **Achar que derivar um polinômio nunca zera:** derivando o suficiente, todo polinômio vira zero (exemplo: $(x^3)''' = 6$, $(x^3)'''' = 0$).
- **Confundir a notação:** $f^{(4)}$ significa quarta derivada, não $(f')^4$ (potência).
- **Esquecer que a derivada de uma linear (grau 1) é constante:** a segunda derivada de uma linear é zero.

### Conexão com o próximo tópico

As derivadas de ordem superior aparecem na análise de concavidade e inflexão (skill 304) e são essenciais para aproximações polinomiais (séries de Taylor) em tópicos mais avançados.
