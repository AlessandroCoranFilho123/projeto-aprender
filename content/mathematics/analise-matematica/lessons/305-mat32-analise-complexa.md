---
skill: mat32-analise-complexa
title: "Análise complexa"
---

## Objetivo

Ao final desta lição, você será capaz de estudar funções de variável complexa, diferenciabilidade complexa e integrais complexas.

## Teoria

A análise matemática fundamenta o cálculo com definições rigorosas de limite, continuidade, convergência e completude. Ela substitui intuições por demonstrações.

No nível avançado, espera-se que você conecte o tópico a definições mais gerais, analise casos-limite e explique o raciocínio com precisão.

**Neste tópico:** estudar funções de variável complexa, diferenciabilidade complexa e integrais complexas.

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

## Como estudar e resolver

1. Escreva as definições com quantificadores.
2. Escolha o critério de convergência adequado.
3. Manipule desigualdades para encontrar o limite ou a cota.
4. Conclua com justificativa formal, não apenas com exemplos.

## Exemplo

**Exemplo.** Mostre que $\lim_{n\to\infty}\frac1n=0$.

Dado $\varepsilon>0$, escolha $N>1/\varepsilon$. Para $n>N$, $|1/n-0|<\varepsilon$.

## Erros comuns

- Provar com exemplos em vez de demonstração geral.
- Trocar a ordem dos quantificadores em definições.
- Confundir convergência absoluta com condicional.

## Conexões

- **Pré-requisito:** Espaços de Hilbert
- **Próximo passo:** Teoremas de Cauchy e resíduos

## Resumo

- Análise complexa faz parte de Análise matemática — fundamentos rigorosos do cálculo.
- O objetivo principal é estudar funções de variável complexa, diferenciabilidade complexa e integrais complexas.
- Antes dele, revise **Espaços de Hilbert**.
- Depois, siga para **Teoremas de Cauchy e resíduos**.
