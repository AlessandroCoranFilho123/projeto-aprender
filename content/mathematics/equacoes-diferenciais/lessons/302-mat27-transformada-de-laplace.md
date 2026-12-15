---
skill: mat27-transformada-de-laplace
title: "Transformada de Laplace"
---

Equações diferenciais relacionam uma função desconhecida às suas derivadas. Elas modelam crescimento, decaimento, oscilações e sistemas dinâmicos.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** resolver equações diferenciais utilizando transformações integrais.

### Conceitos essenciais

- A ordem da equação é a ordem da derivada mais alta.
- Uma solução geral contém constantes que são determinadas por condições iniciais.
- Equações separáveis podem ser resolvidas isolando variáveis e integrando.
- Transformadas convertem equações diferenciais em equações algébricas.
- Este tópico pertence ao tema **Equações diferenciais — modelagem de fenômenos dinâmicos** e está no nível **avançado**.

### Fórmulas e propriedades

- $\mathcal{L}\{y'\}=sY(s)-y(0)$.
- Separável: $\frac{dy}{dx}=g(x)h(y)\Rightarrow\frac{dy}{h(y)}=g(x)\,dx$.
- Linear de 1ª ordem: $y'+P(x)y=Q(x)$; fator integrante $\mu=e^{\int P(x)dx}$.
- Laplace: $\mathcal{L}\{y'\}=sY(s)-y(0)$.

**Exemplo.** $\mathcal{L}\{e^{at}\}=\frac{1}{s-a}$.
