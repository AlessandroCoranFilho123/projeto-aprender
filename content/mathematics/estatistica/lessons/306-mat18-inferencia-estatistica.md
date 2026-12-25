---
skill: mat18-inferencia-estatistica
title: "Inferência estatística"
---

A **inferência estatística** usa dados de uma amostra para estimar parâmetros e tirar conclusões sobre a população. Enquanto a estatística descritiva resume os dados coletados, a inferência vai além deles: da parte (amostra) para o todo (população).

Esta lição é avançada (306) e pressupõe regressão linear (lição anterior, 305).

### Estimativa pontual vs. intervalar

- **Estimativa pontual**: um único valor calculado a partir da amostra (ex.: média amostral como estimativa da média populacional).
- **Estimativa intervalar**: uma faixa de valores plausíveis para o parâmetro (intervalo de confiança, lição 308).

### Erro amostral

O erro amostral é a diferença entre o estimado da amostra e o valor verdadeiro da população. É esperado (não é falha): reflete a variação natural entre amostras diferentes. Amostras maiores tendem a produzir estimativas mais confiáveis (menor erro amostral).

### Amostragem aleatória

O objetivo principal é evitar viés de seleção: dando a cada elemento da população uma chance conhecida de ser selecionado, a amostra tende a representar o todo. Amostras não probabilísticas não permitem generalizações estatísticas rigorosas, pois não se pode medir o erro amostral.

### Censo vs. amostragem

- **Censo**: investiga todos os elementos da população. Preciso, mas caro e, às vezes, impossível.
- **Amostragem**: investiga uma parte representativa. Mais rápido e barato, com erro amostral controlável.

### Exemplo

Uma pesquisa ouve 200 pessoas de uma população de 20.000. A amostra representa:

$$
200 / 20.000 = 0,01 = 1\%
$$

da população.

Em outra amostra, 45 de 150 pessoas apoiam um candidato. A proporção amostral é:

$$
45 / 150 = 0,3 = 30\%
$$

Essa é a estimativa pontual para a proporção populacional.

### Erros comuns

- **Achar que amostra maior elimina o erro amostral.** Ele diminui, mas não some (exceto no censo).
- **Confundir estatística descritiva com inferência.** Descritiva resume; inferência conclui sobre a população.
- **Generalizar a partir de amostra não probabilística.** Sem sorteio, não há base científica para a conclusão.

### Conexões

A inferência estatística se desdobra em testes de hipóteses (lição 307) e intervalos de confiança (lição 308), que formalizam a conclusão sobre a população.
