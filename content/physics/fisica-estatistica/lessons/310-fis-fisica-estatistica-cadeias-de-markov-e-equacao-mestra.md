---
skill: fis-fisica-estatistica-cadeias-de-markov-e-equacao-mestra
title: "Cadeias de Markov e equação mestra"
---

Este tema conecta a mecânica estatística de equilíbrio à termodinâmica, passando por ensembles, funções de partição e distribuições quânticas até transições de fase.

**Neste tópico:** Analisar processos estocásticos e distribuições estacionárias. Este tópico pertence ao tema **Física estatística** e está no nível **avançado**.

### Conceitos essenciais

- **Cadeia de Markov** — processo em que o próximo estado depende apenas do estado atual.
- **Equação mestra** — equação de balanço que descreve a evolução das probabilidades entre estados.
- **Distribuição estacionária** — distribuição de probabilidades que não muda sob a dinâmica de transição.

### Fórmulas e propriedades

- $\frac{dp_i}{dt} = \sum_j (W_{ij} p_j - W_{ji} p_i)$.

### Exemplo

**Pergunta:** Uma cadeia de Markov de dois estados tem probabilidade de transição do estado 1 para o 2 igual a $0{,}3$ e do estado 2 para o 1 igual a $0{,}1$. Calcule a probabilidade estacionária do estado 1. (responda apenas com o número)

**Resolução:** No equilíbrio $\pi_1 \cdot 0{,}3 = \pi_2 \cdot 0{,}1$, com $\pi_1 + \pi_2 = 1$, logo $\pi_1 = \frac{1}{3+1} = 0,25$. Resposta: 0,25.
