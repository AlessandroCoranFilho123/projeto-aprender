# Revisão — mathematics/fundamentos

- Data: 24/12/2026
- Revisor: agente lote 1
- Status: precisa de correções
- Resumo: As lições 101–107, 201 e 202 são específicas, bem encadeadas e com exemplos corretos (201 e 202 são excelentes e servem de modelo). Porém as sete lições 203–205 e 301–304 são boilerplate idêntico ("Conceitos essenciais"/"Fórmulas e propriedades" genéricos) que não ensina nenhum skill específico. Das 160 questões, todas as 160 respostas conferem (verificadas uma a uma, inclusive com recálculo numérico), mas há dois `common_error` factualmente incorretos em MDC/MMC e as questões dos skills avançados (301–304) são todas easy/medium, muito abaixo do nível declarado.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | nat-multiplos-divisores — lessons/203-nat-multiplos-divisores.md | Lição é boilerplate genérico idêntico ao de 204/205/301–304: não define múltiplo/divisor, nem apresenta critérios de divisibilidade (o que o skill descreve), sem exemplos passo a passo, sem erros comuns, sem conexão com o pré-requisito (nat-grandes). O único exemplo ("Múltiplos de 12: 0,12,24...") ainda inclui 0, contradizendo a lição 101 (ℕ começa em 1). | Reescrever a lição: definição de múltiplo e divisor, como listar, critérios de divisibilidade (2, 3, 4, 5, 9, 10), exemplos passo a passo e erros comuns. |
| maior | nat-primos — lessons/204-nat-primos.md | Mesmo boilerplate genérico; o skill descreve fatoração, mas a lição só traz a definição de fatoração única e um exemplo de uma linha (60 = 2²·3·5), sem ensinos de crivo, teste de primalidade ou decomposição passo a passo. | Reescrever com definição de primo/composto, crivo de Eratóstenes, decomposição passo a passo (árvore ou divisões sucessivas) e erros comuns (achar 1 ou 2 compostos, errar 91). |
| maior | nat-mdc-mmc — lessons/205-nat-mdc-mmc.md | Mesmo boilerplate genérico; não ensina cálculo de MDC/MMC (fatoração, decomposição simultânea), apenas cita a fórmula mmc = ab/mdc sem exemplo resolvido. | Reescrever com exemplos resolvidos de MDC e MMC (fatoração e simultânea), aplicação em problemas e erros comuns (trocar MDC por MMC). |
| maior | nat-potenciacao — lessons/301-nat-potenciacao.md | Mesmo boilerplate genérico; não define base/expoente, não desenvolve as propriedades listadas nem traz exemplos resolvidos além de uma linha (2³·2²=2⁵). | Reescrever com definição, leitura de potências, propriedades com demonstração/intuição, exemplos passo a passo e erros comuns (a·a³ vs a⁴, (−2)⁴ vs −2⁴). |
| maior | nat-radiciacao — lessons/302-nat-radiciacao.md | Mesmo boilerplate genérico; não explora a relação potenciação↔radiciação prometida na descrição do skill, sem exemplos resolvidos de raízes não exatas ou simplificação de radicais. | Reescrever com definição de raiz n-ésima, tabelas de quadrados/cubos perfeitos, simplificação de radicais e erros comuns. |
| maior | nat-notacao-cientifica — lessons/303-nat-notacao-cientifica.md | Mesmo boilerplate genérico; a fórmula N=a×10ⁿ aparece sem ensinar o procedimento de deslocamento de vírgula, nem exemplos com números muito grandes e muito pequenos resolvidos. | Reescrever com procedimento passo a passo (para frente/para trás da vírgula), exemplos com expoentes positivos e negativos e erros comuns (sinal do expoente). |
| maior | nat-estimativas — lessons/304-nat-estimativas.md | Mesmo boilerplate genérico; não ensina arredondamento (caso do 5), estimativas por ordem deza/centena nem margem de erro, apesar de a descrição citar margens de erro. | Reescrever com regras de arredondamento, exemplos de estimativa de soma/produto/divisão e noção de margem de erro. |
| maior | nat-mdc-mmc-g07 — questions/questoes.yml | O `common_error` da alternativa d ($12$, "calculou o MMC e não o MDC") é incorreto: mmc(18,24) = 72, não 12. O distrator em si é plausível, mas o feedback ensina um fato errado. | Trocar o `common_error` por algo correto (ex.: "12 é divisor comum, mas não o maior") ou usar $72$ como distrator de quem calculou o MMC. |
| maior | nat-mdc-mmc-g08 — questions/questoes.yml | O `common_error` da alternativa a ($24$, "confundiu com o MDC") é incorreto: mdc(9,12) = 3, não 24. | Corrigir o texto do erro típico (ex.: "24 é múltiplo de 12, mas não de 9" ou "errou o MMC por menos um fator") ou trocar o distrator. |
| maior | nat-potenciacao, nat-radiciacao, nat-notacao-cientifica, nat-estimativas — questions/questoes.yml | Skills de nível avançado (order_index 301–304) com questões quase todas `easy` (2⁵, √144, "qual é o expoente?", 7×10²), apenas 1 `hard` em todo o bloco; dificuldade muito abaixo do nível declarado e sem explorar propriedades/operações com potências e raízes. | Elevar dificuldade: operações combinadas com potências, radicais não exatos, notação científica em problemas, margens de erro. |
| menor | nat-numeros-naturais-g03 — questions/questoes.yml | A explicação diz "Um número de cinco casas decimais tem 5 algarismos" — "casas decimais" é o termo errado para algarismos de um inteiro. | Dizer "86547 tem cinco algarismos (cinco casas)". |
| menor | nat-grandes-g04 — questions/questoes.yml | A pergunta é "Qual é a decomposição de 3.254?", mas os distratores (3.525, 554, 3.245) são outros números, não decomposições; só a correta tem formato de expressão. | Usar distratores que sejam decomposições erradas (ex.: 3.000+200+40+5, 3.000+250+4). |
| menor | nat-num-004 — questions/questoes.yml | Enunciado pergunta "7 ou 12?", mas as alternativas c ($5$) e d ($10$) são números nem citados no enunciado. | Substituir por distratores relacionados (ex.: $17$, $21$, ou reformular como "qual é menor entre..."). |
| menor | nat-notacao-cientifica-g03 e -g09 — questions/questoes.yml | Distratores 0,45×10⁵ e 0,5×10⁻² são numericamente iguais ao valor pedido (só não são forma canônica); o `common_error` salva, mas há risco de ambiguidade para quem responde só pelo valor. | Manter, mas reforçar no enunciado "na forma canônica (mantissa entre 1 e 10)", ou trocar esses distratores por valores distintos. |
| menor | nat-expressoes-g03 e -g04; nat-sub-single-digit-g06 — questions/questoes.yml | Dificuldade `hard` para contas de nível intermediário básico (2×3+4×2; 20−2×6+1; 13−5); na g06 de subtração a explicação é redundante ("13 − 5 = 8: 13 − 5 = 8"). | Rebaixar para `medium` quando o conteúdo for de aplicação direta de regra; enxugar a explicação redundante. |
## Correções aplicadas (24/12/2026)

### Lições (achados maiores)
- As **7 lições boilerplate foram reescritas** (`203`, `204`, `205`, `301`, `302`, `303`, `304`):
  - 203 múltiplos e divisores: definição, listagem em pares, critérios de divisibilidade (2, 3, 4, 5, 9, 10), fechamento.
  - 204 primos e compostos: crivo de Eratóstenes, decomposição passo a passo, teste de primalidade até √n, 1 não é primo, 91 é composto.
  - 205 MDC e MMC: por fatoração e decomposição simultânea, relação MDC×MMC = a×b, problema de evento repetido.
  - 301 potenciação: propriedades da mesma base, expoente zero, (-a)^n vs -a^n.
  - 302 radiciação: raiz principal, relação potência↔raiz, simplificação de radicais, quadrados/cubos perfeitos.
  - 303 notação científica: forma canônica (mantissa em [1,10)), deslocamento de vírgula, expoente positivo/negativo.
  - 304 estimativas: arredondamento (caso do 5), estimativa de soma/produto/divisão, margem de erro.
- As lições 101–107, 201 e 202 (já específicas e corretas) não foram mexidas. Front matter, nomes de arquivo e ids preservados.

### Questões (achados maiores e menores)
- **Críticos de feedback**: `nat-mdc-mmc-g07` (distrator d agora "$72$", MMC real de 18 e 24) e `nat-mdc-mmc-g08` (distrator a agora "$3$", MDC real de 9 e 12) — os `common_error` antigos ensinavam fatos errados.
- `nat-numeros-naturais-g03`: explicação "casas decimais" → "algarismos".
- `nat-sub-single-digit-g06`: explicação redundante enxugada.
- `nat-expressoes-g03/g04`: dificuldade hard → medium.
- `nat-grandes-g04`: distratores agora são decomposições erradas (não números soltos).
- `nat-notacao-cientifica-g03/g09`: enunciados reforçados com "forma canônica (mantissa entre 1 e 10)".
- Skills avançados (301–304) tiveram dificuldades elevadas: potência-g02/g06/g08/g10, raiz-g05/g09, estimativas-g02/g04/g08/g10 → hard/medium.

### Verificação
- `analyze-questions.mjs`: 0 erros, 160 questões.
- Nenhum id, tipo de questão, order_index ou pré-requisito alterado; 10 questões por skill preservadas (160 no tema).
- `depth-build.mjs --check` e `content-math.test.ts` (KaTeX estrito) executados na consolidação.
