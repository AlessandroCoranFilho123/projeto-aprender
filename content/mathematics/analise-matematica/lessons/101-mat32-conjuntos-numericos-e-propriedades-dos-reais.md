---
skill: mat32-conjuntos-numericos-e-propriedades-dos-reais
title: "Conjuntos numéricos e propriedades dos reais"
---

A análise matemática fundamenta o cálculo com definições rigorosas de limite, continuidade, convergência e completude. Ela substitui intuições por demonstrações.

No nível básico, a prioridade é compreender o significado, reconhecer os elementos envolvidos e resolver casos diretos com segurança.

**Neste tópico:** estudar propriedades algébricas e de ordem dos números reais.

### Conceitos essenciais

- A definição épsilon-delta formaliza a ideia de proximidade.
- Uma sequência converge quando seus termos se aproximam arbitrariamente de um limite.
- Completude garante que toda sequência de Cauchy converge no conjunto dos reais.
- Séries exigem critérios para decidir convergência ou divergência.
- Este tópico pertence ao tema **Análise matemática — fundamentos rigorosos do cálculo** e está no nível **básico**.

### Fórmulas e propriedades

- $\lim_{x\to a}f(x)=L$: para todo $\varepsilon>0$, existe $\delta>0$ tal que $0<|x-a|<\delta\Rightarrow|f(x)-L|<\varepsilon$.
- Critério da razão: se $\lim|a_{n+1}/a_n|<1$, a série converge.
- Critério da comparação: se $0\le a_n\le b_n$ e $\sum b_n$ converge, então $\sum a_n$ converge.

**Exemplo.** Mostre que $\lim_{n\to\infty}\frac1n=0$.

Dado $\varepsilon>0$, escolha $N>1/\varepsilon$. Para $n>N$, $|1/n-0|<\varepsilon$.
