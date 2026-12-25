---
skill: mat11-composicao-de-funcoes
title: "Composição de funções"
---

Compor funções significa usar a saída de uma como entrada de outra, criando uma função nova. Se $g$ transforma $x$ em algum valor e $f$ transforma esse valor novamente, a composição $(f \circ g)(x) = f(g(x))$ aplica $g$ primeiro e $f$ depois. A ordem geralmente importa: $f(g(x))$ nem sempre é igual a $g(f(x))$. Este tópico pressupõe saber avaliar funções (skills anteriores) e é essencial para entender a função inversa.

### Notação

$(f \circ g)(x)$ se lê "f círculo g de x" e é definida por:

$$(f \circ g)(x) = f(g(x))$$

A função **de dentro** ($g$) age primeiro sobre $x$; a **de fora** ($f$) age sobre o resultado.

### Exemplo passo a passo

Seja $f(x) = 2x$ e $g(x) = x + 1$. Calcule $f(g(2))$ e $g(f(2))$.

1. $g(2) = 2 + 1 = 3$, então $f(g(2)) = f(3) = 2 \cdot 3 = 6$.
2. $f(2) = 2 \cdot 2 = 4$, então $g(f(2)) = g(4) = 4 + 1 = 5$.

Como $6 \ne 5$, aqui $f(g(x)) \ne g(f(x))$: a composição não é comutativa em geral.

### Erros comuns

- Inverter a ordem: em $f(g(x))$, quem entra primeiro é $g$, não $f$.
- Achar que $f \circ g$ e $g \circ f$ são sempre iguais (são iguais apenas em casos especiais, como funções puramente multiplicativas).
- Esquecer que a saída de $g$ precisa estar no domínio de $f$ para a composição existir.
