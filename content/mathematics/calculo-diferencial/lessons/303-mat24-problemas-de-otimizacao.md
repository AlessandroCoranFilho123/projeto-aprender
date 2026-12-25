---
skill: mat24-problemas-de-otimizacao
title: "Problemas de otimização"
---

Otimização é encontrar o valor de uma variável que maximiza ou minimiza uma grandeza de interesse, sujeita a uma restrição. O cálculo fornece o método: modelar a função objetivo, derivar, igualar a zero e verificar se é máximo ou mínimo.

**Neste tópico:** encontrar valores que maximizam ou minimizam determinadas funções. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **avançado**.

### Notação

- Função objetivo: a grandeza a maximizar/minimizar (ex.: área, lucro, custo).
- Restrição: equação que relaciona as variáveis (ex.: perímetro fixo).
- Ponto ótimo: onde a derivada da função objetivo se anula (e confirma-se máximo/mínimo).

### Exemplo passo a passo

De todos os retângulos de perímetro 20, qual o lado do quadrado de máxima área?

Seja $x$ o lado do retângulo. O perímetro é $4x = 20$ se for quadrado, então o lado é $x = 5$. Para confirmar com cálculo:

Seja o retângulo de lados $x$ e $y$, com $2x + 2y = 20$, logo $y = 10 - x$. A área é

$$
A(x) = x(10 - x) = 10x - x^2
$$

$$
A'(x) = 10 - 2x
$$

Igualando a zero: $10 - 2x = 0 \Rightarrow x = 5$. E $A''(x) = -2 < 0$, então é máximo. A área máxima é $A(5) = 25$.

### Erros comuns

- **Esquecer a restrição:** sem usar a restrição, não se reduz a função objetivo a uma única variável.
- **Não verificar se é máximo ou mínimo:** $A' = 0$ pode ser mínimo, máximo ou nenhum.
- **Esquecer de responder o que foi perguntado:** às vezes pede-se o lado, às vezes a área máxima.

### Conexão com o próximo tópico

A otimização usa a concavidade (skill 304) para classificar os pontos críticos como máximo ou mínimo.
