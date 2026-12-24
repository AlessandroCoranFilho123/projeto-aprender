# Revisão — mathematics/porcentagem

- Data: 24/12/2026
- Revisor: agente lote 2
- Status: precisa de correções
- Resumo: As 100 questões estão corretas: todas as respostas, explicações e aritméticas foram recalculadas e conferem, com bons distratores (ex.: 4,04% como pegadinha de juros compostos em questão de juros simples) e dificuldade bem distribuída. A teoria, porém, é boilerplate: as 10 lições são cópias idênticas e o mesmo exemplo ("15% de 240 e aumento de 10%") é reaproveitado em lições onde não ilustra o skill (conversão, variação percentual, porcentagem inversa, taxas equivalentes, aplicações financeiras).

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 10 lições (lessons/101 a 303-*.md) | Boilerplate idêntico: seções "Conceitos essenciais" e "Fórmulas e propriedades" copiadas entre todas as lições, sem erros comuns nem exemplo passo a passo do tópico. O exemplo fixo ("15% de 240 e depois um aumento de 10%") aparece também nas lições de Conversão (102), Variação percentual (203), Porcentagem inversa (301), Taxas equivalentes (302) e Aplicações financeiras (303), nenhuma delas ilustrando o skill: a lição 301 (avançado) não mostra equação de porcentagem inversa, a 302 não trata de equivalência entre taxas em períodos diferentes e a 303 não menciona juros, inflação, impostos ou investimentos. | Reescrever cada lição com teoria e exemplo específicos do skill (ex.: $x \cdot 1{,}25 = 100 \Rightarrow x = 80$ na lição de porcentagem inversa; $i_{período} = (1+i)^n - 1$ na de taxas equivalentes). |
| menor | Lições 201 e 202 (lessons/201-*.md e 202-*.md, linhas 22–24) | Linha de fórmula duplicada na mesma seção: "Aumento de $p\%$: multiplique por $1+\frac{p}{100}$" e, logo abaixo, "Aumento de $p\%$: fator $1+\frac{p}{100}$" (idem para desconto na lição 202). | Remover a duplicação, mantendo uma formulação por lição. |
| menor | mat06-porcentagens-sucessivas-g01 e g04 (questions/questoes.yml) | Questões duplicadas: ambas pedem dois aumentos sucessivos de 10% sobre 100 (resposta 121, mesma dificuldade medium), variando só o enunciado ("um valor" vs "um preço de R$ 100,00"). | Substituir uma delas por variação diferente (ex.: aumento de 20% seguido de desconto de 10%). |
| menor | mat06-aumentos-percentuais-g06 e mat06-descontos-percentuais-g06 (questions/questoes.yml) | Enunciado passível de dupla leitura: "Um aumento de 20% sobre 50 é igual a 10" pode ser lido como valor final (60) em vez do acréscimo (10); o gabarito (true) só é inequívoco sob a leitura do acréscimo. Idem "Um desconto de 10% sobre 200 é igual a R$ 20,00". | Clarificar: "O acréscimo de 20% sobre 50 é 10" e "O desconto de 10% sobre 200 corresponde a R$ 20,00". |
