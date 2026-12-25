---
skill: mat18-intervalos-de-confianca
title: "Intervalos de confiança"
---

Um **intervalo de confiança** é uma faixa de valores prováveis para um parâmetro populacional (média, proporção), calculada a partir dos dados de uma amostra. É a ferramenta central da inferência estatística: da estatística da amostra para o parâmetro da população.

Esta lição é avançada (308) e pressupõe testes de hipóteses (lição anterior, 307).

### Interpretação correta (frequentista)

A interpretação correta de um intervalo de confiança de 95% é:

> Se o processo de amostragem se repetisse muitas vezes, cerca de 95% dos intervalos construídos conteriam o parâmetro verdadeiro.

O parâmetro é fixo (não varia); a aleatoriedade está no método (nos intervalos construídos a partir de diferentes amostras). Não se diz "há 95% de certeza de que o parâmetro está neste intervalo específico", porque o parâmetro ou está ou não está nele — o que é aleatório é o intervalo.

### Estrutura

$$
\text{estimativa pontual} \pm \text{margem de erro}
$$

A estimativa pontual fica no centro do intervalo; a margem de erro é metade da amplitude do intervalo.

### Como a margem se comporta

- Aumentando o **tamanho da amostra** (mesmo nível de confiança), o intervalo fica **mais estreito** (erro $\sim \sigma/\sqrt{n}$).
- Aumentando o **nível de confiança** (mesma amostra), o intervalo fica **mais largo** (99% > 95% > 90% em amplitude).

### Exemplo passo a passo

Uma pesquisa estima média 50 com margem de erro ±4.

- Limite inferior: $50 - 4 = 46$.
- Limite superior: $50 + 4 = 54$.
- Intervalo: $[46, 54]$.
- Estimativa pontual (ponto médio): $(46 + 54) / 2 = 50$.
- Margem de erro: $(54 - 46) / 2 = 4$.

Outro exemplo: intervalo $[20, 30]$.

- Estimativa pontual: $(20 + 30) / 2 = 25$.
- Margem de erro: $(30 - 20) / 2 = 5$.

### Erros comuns

- **Interpretar o parâmetro como variável.** O parâmetro é fixo; é o intervalo que varia de amostra para amostra.
- **Dizer "95% dos dados estão dentro do intervalo".** O intervalo estima o parâmetro, não abriga 95% dos dados observados.
- **Achar que maior nível de confiança dá intervalo mais preciso.** Pelo contrário: maior confiança exige intervalo mais largo (menos preciso).

### Conexões

Intervalos de confiança completam a inferência estatística. A última lição do tema, **Regressão múltipla** (lição 309), estende a regressão linear para vários preditores.
