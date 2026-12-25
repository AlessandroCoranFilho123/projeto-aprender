---
skill: mat11-funcoes-racionais
title: "Funções racionais"
---

Uma **função racional** é o quociente de dois polinômios, ou seja, uma fração cuja numerador e denominador são expressões em $x$. O caso mais simples é $f(x) = 1/x$, cujo gráfico é uma hipérbole com os eixos como assíntotas. Como se divide por um polinômio, vale cuidar com o domínio: os valores de $x$ que anulam o denominador devem ser excluídos. Este tópico amplia o estudo de funções iniciado com as polinomiais e prepara o estudo completo de funções (domínio, assíntotas, continuidade).

### Notação

$$f(x) = \frac{P(x)}{Q(x)}, \quad Q(x) \neq 0$$

O **domínio** é $\mathbb{R}$ exceto as raízes de $Q(x)$ (onde o denominador se anula).

### Exemplo passo a passo

Seja $f(x) = \frac{4}{x}$.

1. Domínio: $x \neq 0$, pois divisão por zero não existe. Domínio = $\mathbb{R} \setminus \{0\}$.
2. Calcule $f(2)$: $f(2) = 4/2 = 2$.
3. Quando $x$ cresce muito, $4/x$ se aproxima de $0$: o eixo $x$ ($y = 0$) é assíntota horizontal. Quando $x$ se aproxima de $0$, $f(x)$ explode: o eixo $y$ ($x = 0$) é assíntota vertical.

Outro exemplo: o domínio de $g(x) = \frac{1}{x - 2}$ é todo real exceto $x = 2$ (anula o denominador).

### Erros comuns

- Esquecer de excluir do domínio os valores de $x$ que anulam o denominador.
- Achar que o gráfico de $1/x$ é uma parábola: é uma hipérbole, com dois ramos em quadrantes opostos.
- Confundir assíntota vertical (a função explode) com assíntota horizontal (a função se aproxima de um valor quando $x \to \pm\infty$).
