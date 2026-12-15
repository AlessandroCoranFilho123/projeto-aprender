---
skill: mat16-limites-de-sequencias
title: "Limites de sequências"
---

Sequências são listas ordenadas de termos governadas por uma regra. Progressões e recorrências permitem prever termos e somar grandes quantidades.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** analisar o comportamento de sequências quando o número de termos cresce indefinidamente.

### Conceitos essenciais

- Uma sequência pode ser definida por fórmula do termo geral ou por recorrência.
- Na PA, a diferença entre termos consecutivos é constante.
- Na PG, a razão entre termos consecutivos é constante.
- Limites e séries estudam o comportamento quando o número de termos cresce.
- Este tópico pertence ao tema **Sequências — padrões e progressões numéricas** e está no nível **avançado**.

### Fórmulas e propriedades

- Uma sequência converge para $L$ se, para todo $\varepsilon>0$, existe $N$ tal que $n>N\Rightarrow|a_n-L|<\varepsilon$.
- PA: $a_n=a_1+(n-1)r$; $S_n=\frac{(a_1+a_n)n}{2}$.
- PG: $a_n=a_1q^{n-1}$; $S_n=a_1\frac{q^n-1}{q-1}$ ($q\ne1$).
- Soma infinita da PG com $|q|<1$: $S=\frac{a_1}{1-q}$.

**Exemplo.** $a_n=1/n$ converge para $0$.
