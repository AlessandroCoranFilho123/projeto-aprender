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

## Correções aplicadas

Data: 24/12/2026 (agente de correção). Todos os achados da tabela foram corrigidos; nenhum item ficou pendente.

### Lições (achado maior + duplicação de fórmula)

- As **10 lições do tema foram reescritas** do zero (101 a 303), removendo o boilerplate ("Conceitos essenciais"/"Fórmulas e propriedades" copiados) e o exemplo fixo "15% de 240 e aumento de 10%" reaproveitado fora de contexto. Front matter (`skill:`, `title:`) e nomes de arquivo preservados; sem H1 com o título.
- Cada lição agora segue o estilo das referências (contexto → notação → exemplos passo a passo → erros comuns → conexões), com teoria específica do skill e profundidade compatível com o nível:
  - 101 conceito: razão de denominador 100, leitura "por cem", % > 100 (básico).
  - 102 conversão: % ↔ fração ↔ decimal, vírgula duas casas, zeros em % pequenos (básico).
  - 103 cálculo: método formal + decomposição em 10%/5%/1% + caminho inverso (básico).
  - 201 aumentos: acréscimo+soma vs. fator $1+\frac{p}{100}$, tabela de fatores (intermediário). Duplicação das linhas de fórmula removida.
  - 202 descontos: fator $1-\frac{p}{100}$, leitura "pagar 75%", economia × preço final. Duplicação removida.
  - 203 variação: fórmula com base correta, assimetria ida/volta ($200\to250$ = +25% vs $250\to200$ = −20%) (intermediário).
  - 204 sucessivas: fatores se multiplicam ($1{,}1\times0{,}9=0{,}99$), $(1+\frac{p}{100})^2-1$, casos-limite (2×50%, 2×50%) (intermediário).
  - 301 inversa: equação $x\times\text{fator}=\text{final}$, erro clássico de subtrair % do valor final, sucessivas ($198/0{,}99=200$), lucro sobre custo (avançado).
  - 302 taxas equivalentes: $i_{\text{período}}=n\,i$ (simples) vs $(1+i)^n-1$ (composto), pegadinha 4% vs 4,04%, anual↔mensal nos dois regimes (avançado).
  - 303 aplicações: juros simples/compostos ($J=Cin$, $M=C(1+i)^n$), impostos com fator $(1+t)$, inflação e poder de compra, rentabilidade/perda, desconto à vista (avançado).
- LaTeX conferido pelo gate KaTeX estrito (`content-math.test.ts`): 15.475 testes, 0 falhas. Cifrões de moeda escritos como `R\$` (escapados), conforme o renderer.

### Questões (achados menores)

- `mat06-aumentos-percentuais-g06`: enunciado clarificado para "O acréscimo de $20\%$ sobre 50 é 10." (gabarito `true` mantido; explicação agora distingue acréscimo de valor final). Conferido: $0{,}2\times50=10$.
- `mat06-descontos-percentuais-g06`: enunciado clarificado para "O desconto de $10\%$ sobre 200 corresponde a R\$ 20,00." (gabarito `true` mantido). Conferido: $200\div10=20$.
- `mat06-porcentagens-sucessivas-g04`: duplicada de g01; substituída por variação nova — "R\$ 200,00 com aumento de $20\%$ seguido de desconto de $10\%$". Gabarito recalculado: $200\times1{,}2\times0{,}9=216$ (`exact_integer` 216, medium, mesmo id/tipo). ids, tipos e contagem (10 por skill, 100 no tema) preservados; nenhum outro gabarito alterado.

### Verificação executada

- `node tools/quality/analyze-questions.mjs`: `OK porcentagem skills=10 questoes=100`, 0 erros.
- `node tools/quality/duplicates.mjs`: 0 pares duplicados.
- `npm --prefix frontend test -- --run src/lib/content-math.test.ts`: 15.475 testes, todos passando (inclui LaTeX das lições e questões reescritas).
- `node tools/content-generator/depth-build.mjs --check`: OK.
- Aritmética de todos os exemplos novos e das questões alteradas conferida com `node -e`.
