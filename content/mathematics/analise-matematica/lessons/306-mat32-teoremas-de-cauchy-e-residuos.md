---
skill: mat32-teoremas-de-cauchy-e-residuos
title: "Teoremas de Cauchy e resíduos"
---

A análise matemática fundamenta o cálculo com definições rigorosas de limite, continuidade, convergência e completude. Ela substitui intuições por demonstrações.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** aplicar propriedades de funções complexas para resolver integrais e investigar singularidades.

### Conceitos essenciais

- A definição épsilon-delta formaliza a ideia de proximidade.
- Uma sequência converge quando seus termos se aproximam arbitrariamente de um limite.
- Completude garante que toda sequência de Cauchy converge no conjunto dos reais.
- Séries exigem critérios para decidir convergência ou divergência.
- Este tópico pertence ao tema **Análise matemática — fundamentos rigorosos do cálculo** e está no nível **avançado**.

### Fórmulas e propriedades

- $\lim_{x\to a}f(x)=L$: para todo $\varepsilon>0$, existe $\delta>0$ tal que $0<|x-a|<\delta\Rightarrow|f(x)-L|<\varepsilon$.
- Critério da razão: se $\lim|a_{n+1}/a_n|<1$, a série converge.
- Critério da comparação: se $0\le a_n\le b_n$ e $\sum b_n$ converge, então $\sum a_n$ converge.

**Exemplo.** Mostre que $\lim_{n\to\infty}\frac1n=0$.

Dado $\varepsilon>0$, escolha $N>1/\varepsilon$. Para $n>N$, $|1/n-0|<\varepsilon$.
