---
skill: mat16-limites-de-sequencias
title: "Limites de sequências"
---

## Objetivo

Ao final desta lição, você será capaz de analisar o comportamento de sequências quando o número de termos cresce indefinidamente.

## Teoria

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

## Como estudar e resolver

1. Identifique se a sequência é aritmética, geométrica ou definida por outra regra.
2. Determine o primeiro termo e a razão ou diferença.
3. Use a fórmula do termo geral para encontrar um termo específico.
4. Para somas, escolha a fórmula da PA, da PG ou a soma telescópica adequada.

## Exemplo

**Exemplo.** $a_n=1/n$ converge para $0$.

## Erros comuns

- Confundir razão de PG com diferença de PA.
- Usar $n$ em vez de $n-1$ no termo geral.
- Aplicar a soma infinita quando $|q|\ge1$.

## Conexões

- **Pré-requisito:** Sequências especiais
- **Próximo passo:** Séries numéricas

## Resumo

- Limites de sequências faz parte de Sequências — padrões e progressões numéricas.
- O objetivo principal é analisar o comportamento de sequências quando o número de termos cresce indefinidamente.
- Antes dele, revise **Sequências especiais**.
- Depois, siga para **Séries numéricas**.
