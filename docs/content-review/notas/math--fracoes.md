# Revisão — mathematics/fracoes

- Data: 24/12/2026
- Revisor: agente lote 1
- Status: precisa de correções
- Resumo: As 110 questões têm todas as respostas e explicações corretas (conferidas uma a uma, com recálculo numérico), com bons distratores baseados em erros típicos. Mas as 11 lições são o mesmo boilerplate idêntico — inclusive com o mesmo exemplo (2/3 + 1/4) em skills de divisão, números mistos e frações algébricas. Nas questões há um descompasso relevante: o skill "frações complexas" (frações no numerador/denominador) é testado só com "fração de um número", e "frações algébricas" (nível avançado) tem apenas substituição de valor.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | mat03-conceito-de-fracao — lessons/101-mat03-conceito-de-fracao.md | Boilerplate genérico idêntico às 10 demais lições do tema; o exemplo é uma soma de frações (2/3+1/4), fora do skill (conceito de fração: partes de um todo, numerador/denominador). | Reescrever com fração como parte do todo e como divisão, exemplos com figuras/retas, leitura por extenso e erros comuns. |
| maior | mat03-leitura-e-comparacao-de-fracoes — lessons/102-mat03-leitura-e-comparacao-de-fracoes.md | Mesmo boilerplate; não ensina leitura por extenso, equivalência nem comparação (denominadores diferentes, MMC, produto cruzado). | Reescrever com procedimentos de comparação passo a passo e exemplos resolvidos. |
| maior | mat03-fracoes-proprias-improprias-e-aparentes — lessons/103-mat03-fracoes-proprias-improprias-e-aparentes.md | Mesmo boilerplate; as definições de própria/imprópria/aparente não aparecem em lugar nenhum da lição. | Reescrever com as três definições, exemplos classificados e erro comum (chamar 5/5 de imprópria não aparente). |
| maior | mat03-simplificacao-de-fracoes — lessons/201-mat03-simplificacao-de-fracoes.md | Mesmo boilerplate; não ensina a simplificar (divisor comum, MDC, forma irredutível), apesar de ser o conteúdo do skill. | Reescrever com simplificação por sucessivas divisões e por MDC, exemplos e erros comuns (simplificar somando/subtraindo). |
| maior | mat03-adicao-e-subtracao-de-fracoes — lessons/202-mat03-adicao-e-subtracao-de-fracoes.md | Mesmo boilerplate; o exemplo 2/3+1/4 é o único conteúdo próximo do skill, mas não há procedimento com denominadores diferentes nem subtração. | Reescrever com MMC passo a passo, subtração, mistos e erros comuns (somar denominadores). |
| maior | mat03-multiplicacao-de-fracoes — lessons/203-mat03-multiplicacao-de-fracoes.md | Mesmo boilerplate; o exemplo é uma ADIÇÃO (2/3+1/4) num skill de multiplicação — não há fórmula nem exemplo de produto de frações. | Reescrever: produto de numeradores e denominadores, simplificação antes de multiplicar, exemplos e erros comuns. |
| maior | mat03-divisao-de-fracoes — lessons/204-mat03-divisao-de-fracoes.md | Mesmo boilerplate; o exemplo é uma adição; inverso multiplicativo e regras de divisão não são desenvolvidos. | Reescrever: regra do inverso, exemplos (fração÷fração, inteiro÷fração) e erros comuns (inverter o dividendo). |
| maior | mat03-numeros-mistos — lessons/205-mat03-numeros-mistos.md | Mesmo boilerplate; o exemplo é uma adição; conversão imprópria↔misto (conteúdo do skill) não aparece. | Reescrever: conversões nos dois sentidos passo a passo, soma com mistos e erros comuns (esquecer de converter o resto de volta a fração). |
| maior | mat03-fracoes-complexas — lessons/301-mat03-fracoes-complexas.md | Mesmo boilerplate; o skill (fração no numerador e/ou denominador, ex.: (1/2)/(1/3)) não é abordado em nenhuma linha. | Reescrever com simplificação de fração complexa (multiplicar por/MMC do "de dentro"), exemplos e erros comuns. |
| maior | mat03-expressoes-fracionarias — lessons/302-mat03-expressoes-fracionarias.md | Mesmo boilerplate; não trata ordem de operações com frações, nem potências/raízes com frações citados na descrição do skill. | Reescrever com expressão composta resolvida passo a passo respeitando prioridade, e erros comuns. |
| maior | mat03-fracoes-algebricas — lessons/303-mat03-fracoes-algebricas.md | Mesmo boilerplate; não há qualquer expressão algébrica (simplificar (x+1)/(x+2), MMC dos denominadores, condições de existência x≠...). | Reescrever: fatoração, simplificação de frações algébricas, operações e condições de existência, com exemplos. |
| maior | mat03-fracoes-complexas-g01..g10 — questions/questoes.yml | As 10 questões testam apenas "fração de um número" (½ de ⅓, ¾ de 8...), que é conteúdo de multiplicação de frações (skill 203); nenhuma explora fração no numerador/denominador, e todas estão em nível easy para um skill avançado (301). | Substituir por questões de frações complexas reais (simplificar (½)/(⅓), (1+½)/(2−⅓) etc.) em dificuldade compatível com 301. |
| maior | mat03-fracoes-algebricas-g01..g10 — questions/questoes.yml | Questões são substituição direta de valor ("para x=2, quanto vale (x+1)/2?"), não "operar frações algébricas" como descreve o skill; nível avançado (303) com conteúdo de nível básico. | Incluir simplificação de frações algébricas, operações entre elas e condições de existência, elevando a dificuldade. |
| maior | mat03-leitura-e-comparacao-de-fracoes-g10 — questions/questoes.yml | A questão pede 3/2 "na forma mista" — conteúdo do skill mat03-numeros-mistos (205) — mas está marcada para leitura/comparação (102). | Remarcar para [mat03-numeros-mistos] ou trocar por questão de equivalência/comparação. |
| maior | mat03-multiplicacao-de-fracoes-g06 — questions/questoes.yml | Afirmação V/F ambígua: "multiplicar duas frações menores que 1 sempre dá resultado menor que cada fator" é falsa para frações negativas (ex.: (−½)×(−⅓)=⅙ é maior que cada fator); a explicação assume 0<a,b<1 sem o enunciado restringir. | Restringir o enunciado: "duas frações positivas menores que 1". |
| menor | mat03-adicao-e-subtracao-g03 e -g07; mat03-multiplicacao-g09 — questions/questoes.yml | Dtratores com expressões indefinidas (2/0, 4/0, 0/0) como alternativas — ilustram o erro, mas oferecem objeto matemático inválido como opção. | Trocar por valores definidos que representem o mesmo erro (ex.: 2/8 no lugar de 2/0). |
| menor | mat03-divisao-de-fracoes-g03 e -g07 — questions/questoes.yml | Questões quase idênticas (3/4÷3/4 e 3/8÷3/8, ambas =1, mesmo formato); leitura-g04 e -g07 também repetem a mesma ideia (comparar com denominador igual). | Variar: um caso com inteiro÷fração ou fração÷inteiro não trivial. |
| menor | mat03-conceito-g06 e -g07; mat03-simplificacao-g09; mat03-adicao-g08; mat03-mistos-g08 — questions/questoes.yml | Rótulos de dificuldade inconsistentes: `medium` para "qual é o denominador de 7/9?" e `hard` para 14/21→a/3, 1/3+1/6 e 2½−½, todos de aplicação direta. | Ajustar rótulos (easy/medium) ou trocar por itens realmente mais difíceis. |
## Correções aplicadas (24/12/2026)

### Lições (achados maiores)
- As **11 lições foram reescritas** (`101`…`303`) removendo o boilerplate e o exemplo único `2/3+1/4` reaproveitado fora do contexto. Cada lição agora é específica do skill:
  - 101 conceito: fração como parte do todo e como divisão; leitura por extenso; reta numérica; denominador não nulo.
  - 102 leitura e comparação: equivalência (multiplicar num/den pelo mesmo), comparação com MMC e produto cruzado.
  - 103 próprias/impróprias/aparentes: três definições com exemplos classificados.
  - 201 simplificação: divisão sucessiva e por MDC; forma irredutível.
  - 202 adição/subtração: denominadores iguais; MMC para diferentes; números mistos.
  - 203 multiplicação: numeradores×numeradores, denominadores×denominadores; simplificação cruzada.
  - 204 divisão: regra do inverso multiplicativo; inteiro÷fração e fração÷inteiro.
  - 205 números mistos: conversão nos dois sentidos; operações via fração imprópria.
  - 301 frações complexas: divisão de cima por baixo; método do MMC interno; variáveis.
  - 302 expressões fracionárias: ordem de operações; potências/raízes de frações.
  - 303 frações algébricas: simplificação de fatores (não parcelas); MMC de polinômios; condições de existência.
- Front matter (`skill:`, `title:`), nomes de arquivo e ids preservados; sem H1 duplicado.

### Questões (achados maiores)
- `mat03-leitura-e-comparacao-de-fracoes-g10`: trocada por questão de equivalência ($rac{2}{3}$ vs $rac{4}{6}$), ajustada ao skill 102.
- `mat03-leitura-e-comparacao-de-fracoes-g04`: trocada por verdadeiro/falso de equivalência (deduplicada com g07).
- `mat03-multiplicacao-de-fracoes-g06$: restrita a frações positivas menores que 1.
- `mat03-multiplicacao-de-fracoes-g09$, `adicao-g03$, `adicao-g07$: distratores indefinidos (`2/0`, `4/0`, `0/0`) substituídos por alternativas definidas.
- `mat03-divisao-de-fracoes-g07$: substituída por caso de inteiro ÷ fração ($rac{2}{3} div 4 = rac{1}{6}$).
- `fracoes-complexas-g01…g10$: reescritas como verdadeiras frações complexas (divisão de frações por frações), dificuldade compatível com 301 (médio/hard).
- `fracoes-algebricas-g01…g10$: reescritas com simplificação algébrica, condições de existência e resolução de equações fracionárias, dificuldade compatível com 303.
- Dificuldades ajustadas: conceito-g06/g07 → easy; simplificação-g09, adição-g08, mistos-g08 → medium.

### Verificação
- `analyze-questions.mjs`: 0 erros, 110 questões.
- Arreconduta: nenhum id, tipo de questão, order_index ou pré-requisito alterado; 10 questões por skill preservadas (110 no tema).
- `depth-build.mjs --check` e `content-math.test.ts` (KaTeX estrito) executados na consolidação.
