---
skill: mat27-introducao-as-equacoes-diferenciais
title: "Introdução às equações diferenciais"
---

Equações diferenciais relacionam uma função desconhecida às suas derivadas. Elas modelam crescimento, decaimento, oscilações e sistemas dinâmicos.

No nível básico, a prioridade é compreender o significado, reconhecer os elementos envolvidos e resolver casos diretos com segurança.

**Neste tópico:** compreender equações que relacionam funções desconhecidas e suas derivadas.

### Conceitos essenciais

- A ordem da equação é a ordem da derivada mais alta.
- Uma solução geral contém constantes que são determinadas por condições iniciais.
- Equações separáveis podem ser resolvidas isolando variáveis e integrando.
- Transformadas convertem equações diferenciais em equações algébricas.
- Este tópico pertence ao tema **Equações diferenciais — modelagem de fenômenos dinâmicos** e está no nível **básico**.

### Fórmulas e propriedades

- Separável: $\frac{dy}{dx}=g(x)h(y)\Rightarrow\frac{dy}{h(y)}=g(x)\,dx$.
- Linear de 1ª ordem: $y'+P(x)y=Q(x)$; fator integrante $\mu=e^{\int P(x)dx}$.
- Laplace: $\mathcal{L}\{y'\}=sY(s)-y(0)$.

**Exemplo.** Resolva $y'=2y$.

$$\frac{dy}{y}=2\,dx\Rightarrow\ln|y|=2x+C\Rightarrow y=Ce^{2x}.$$
