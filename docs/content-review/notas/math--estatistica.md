# Revisão — mathematics/estatistica

- Data: 24/12/2026
- Revisor: agente lote 6
- Status: precisa de correções
- Resumo: As 20 lições são o mesmo template boilerplate do tema (mesmas 4 frases de "Conceitos essenciais", mesmas fórmulas de média/variância/z e o mesmo exemplo de média de 4,7,9,10), inclusive nas lições avançadas (testes de hipóteses, regressão múltipla), onde o exemplo não tem relação com o skill. As 200 questões (10 por skill) têm todas respostas corretas (todas recalculadas, variâncias/médias verificadas numericamente), boa qualidade conceptual em inferência/regressão e distratores bem construídos (ex.: interpretação frequenteira correta de IC); restam achados menores de formatação e alinhamento.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 20 lições (content/mathematics/estatistica/lessons/*.md) | Boilerplate: as lições 101 (introdução) e 307 (testes de hipóteses), por exemplo, trazem exatamente as mesmas frases, fórmulas (média, variância, desvio, escore z) e o mesmo exemplo de média — nenhuma trata do próprio skill (testes de hipóteses não menciona H0/H1/p-valor em lugar algum). Sem contexto → notação → exemplo passo a passo → erros comuns e sem conexão com pré-requisitos. | Reescrever cada lição com teoria específica do skill (ex.: 307: H0/H1, erros tipo I/II, p-valor, com exemplo resolvido passo a passo), erros típicos e ponte com pré-requisitos; ajustar profundidade ao order_index. |
| menor | mat18-tabelas-estatisticas-g09 e g10 (questions/questoes.yml) | O separador de classe aparece como "⊢" ("a classe 10 ⊢ 25"), caractere provavelmente corrompido (esperava-se "┊" ou "a"/"—"); pode confundir o estudante. | Usar notação clara: "a classe [10, 25]" ou "10 ┊ 25". |
| menor | mat18-graficos-estatisticos-g03 (questions/questoes.yml) | Typo no enunciado: "as barras são desenhadas unas com as outras". | Corrigir para "as barras são desenhadas umas contiguas às outras (sem intervalo)". |
| menor | mat18-assimetria-e-curtose-g10 (questions/questoes.yml) | A questão só pede a média de 1,2,3,4,100; a conexão com o skill (assimetria) existe apenas na explicação — o item em si não avalia assimetria/curtose. | Pedir explicitamente a comparação média × mediana ou classificar a assimetria a partir dos dados. |
| menor | mat18-distribuicoes-de-probabilidade (skill 301, avançado) — questões g01–g10 | Skill de nível avançado com questões majoritariamente easy (discreta × contínua, probabilidade básica de dado/urna); nada de distribuições de probabilidade como tal (binomial/Poisson aplicadas, esperança e variância de VA). | Incluir questões hard de nível avançado (ex.: E[X] e Var de binomial, aplicação de Poisson) ou reposicionar o nível em skills.yml. |

## Correções aplicadas

- **20 lições reescritas** (todas as boilerplate do tema): 101 introdução, 102 tabelas estatísticas, 103 gráficos estatísticos, 104 média aritmética, 201 média ponderada, 202 mediana, 203 moda, 204 amplitude, 205 variância, 206 desvio padrão, 207 quartis e percentis, 301 distribuições de probabilidade, 302 distribuição normal, 303 assimetria e curtose, 304 correlação, 305 regressão linear, 306 inferência estatística, 307 testes de hipóteses, 308 intervalos de confiança, 309 regressão múltipla. Cada lição traz conteúdo específico do skill (média/mediana/moda/variância/desvio padrão/H0-H1/p-valor/IC/regressão, etc.) no padrão contexto → notação → exemplo passo a passo → erros comuns, com profundidade compatível ao nível (101–104 básico, 201–207 intermediário, 301–309 avançado), front matter (`skill:`/`title:`) e nomes de arquivo preservados, LaTeX válido no KaTeX estrito, pt-BR, sem duplicar o título em H1.
- **4 achados menores de questões corrigidos** em `questions/questoes.yml`:
  - `mat18-tabelas-estatisticas-g09` e `-g10`: separador corrompido "⊢" substituído por "[10, 25]".
  - `mat18-graficos-estatisticos-g03`: typo "unas com as outras" corrigido para "umas contiguas às outras (sem intervalo)".
  - `mat18-assimetria-e-curtose-g10`: enunciado reescrito para avaliar assimetria (média − mediana = 22 − 3 = 19, com node); gabarito e explicação reverificados por cálculo.
  - `mat18-distribuicoes-de-probabilidade` (skill 301, avançado): as 10 questões (g01–g10) reescritas para nível avançado (Poisson/binomial, E[X] e Var de VA discreta, λ), mantendo ids e tipos; dificuldades reequilibradas (hard/medium).
- **Não alterados**: ids de skills, `order_index`, `prerequisites`, `resources`, ids de questões, nem arquivos de outros temas.
- **Gates após correção**: `analyze-questions.mjs` 0 erros (estatística sem avisos); `duplicates.mjs` 0 pares; `content-math.test.ts` estatística OK (2 falhas pré-existentes de teoria-dos-conjuntos, não tocadas); `check-depth.mjs` OK; `depth-build.mjs --check` OK (86 subjects); importador `--validate-only` OK (conteúdo válido).
