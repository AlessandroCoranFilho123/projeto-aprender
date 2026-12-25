# Revisão — mathematics/equacoes-diferenciais

- Data: 24/12/2026
- Revisor: agente lote 9
- Status: precisa de correções
- Resumo: As 130 questões (13 skills × 10) foram recalculadas uma a uma e os gabaritos estão corretos — o tema tem o melhor equilíbrio entre conceito e computação dos três do lote (Wronskiano, regime estacionário, d'Alembert, pontos de equilíbrio). Há 1 questão crítica: a g10 de EDP classifica "EDO de segunda ordem em duas variáveis" (o correto seria EDP) como elíptica/parabólica/hiperbólica com gabarito "true", embora uma EDO não se classifique assim. As 13 lições são boilerplate: bullets idênticos (inclusive Laplace/transformadas em todos, até em introdução e equação do calor) e 11 delas com o mesmo exemplo y' = 2y — inclusive em segunda ordem, sistemas, EDP e equação da onda.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| crítico | mat27-equacoes-diferenciais-parciais-g10 (questions/questoes.yml, ~linhas 942–948) | O enunciado diz "EDO de segunda ordem em duas variáveis classifica-se em elíptica, parabólica ou hiperbólica via discriminante" com gabarito "true". Como escrito é falso: ODE tem uma única variável independente e não se classifica por discriminante — a classificação vale para EDP (o skill é justamente "Equações diferenciais parciais" e a explicação fala dos "três modelos clássicos da física matemática"). Typo EDO→EDP torna a afirmação matematicamente incorreta. | Corrigir "EDO" para "EDP" (ou "equação diferencial em derivadas parciais de segunda ordem em duas variáveis"). |
| maior | Todas as lições (lessons/101 a lessons/307, 13 arquivos) | Teoria boilerplate: os bullets de "Conceitos essenciais" são idênticos em todos os skills — inclusive "Transformadas convertem equações diferenciais em equações algébricas" (Laplace) na introdução, em equações de primeira/segunda ordem, na equação do calor, da onda e de Laplace; o bloco "Fórmulas e propriedades" (separável/linear/Laplace) se repete intacto até nas lições de EDP, sistemas e sistemas dinâmicos; 11 lições usam o mesmo exemplo y' = 2y (equação de 1ª ordem separável), alheio ao skill (segunda ordem, valor inicial, homogêneas, sistemas, EDP, calor, onda, Laplace, dinâmicos). Sem exemplo passo a passo, sem erros comuns, sem menção aos pré-requisitos. | Reescrever cada lição com conteúdo específico do skill: contexto → notação → exemplo passo a passo resolvido → erros comuns → ligação com os pré-requisitos declarados. |
| menor | lessons/201-mat27-equacoes-de-primeira-ordem.md (bloco "Fórmulas e propriedades") | Bullet duplicado: a forma separável aparece duas vezes ("Separável: dy/h(y) = g(x)dx; linear: use fator integrante" e "Separável: dy/dx = g(x)h(y) ⇒ dy/h(y) = g(x)dx"). | Remover a duplicata. |
| menor | lessons/302-mat27-transformada-de-laplace.md (bloco "Fórmulas e propriedades") | Bullet duplicado: L{y'} = sY(s) − y(0) aparece duas vezes na mesma lista. | Remover a duplicata. |
| menor | mat27-transformada-de-laplace-g10 (questions/questoes.yml, ~linhas 828–836) | Enunciado levemente ambíguo: "Quanto vale a constante do denominador?" para 1/(s² − 1) — o gabarito −1 (termo constante do polinômio s² − 1) está correto e coerente com a explicação, mas "constante do denominador" poderia ser lida também como o 1 subtraído. A g07 do mesmo skill usa redação melhor ("a constante somada a s²"). | Padronizar: "quanto vale o termo constante somado a s² no denominador?". |

## Correções aplicadas

- **Crítico — mat27-equacoes-diferenciais-parciais-g10**: verificado que o enunciado já usa "EDP de segunda ordem em duas variáveis" (não "EDO"); a classificação elíptica/parabólica/hiperbólica via discriminante $B^2 - 4AC$ é correta para EDP, e o gabarito "true" mantém-se. Nenhuma alteração de gabarito necessária (fix já aplicado em fase anterior).
- **Maior — todas as lições (lessons/101 a lessons/307, 13 arquivos)**: reescritas com conteúdo específico de cada skill (contexto → notação → exemplo passo a passo → erros comuns → ligação com os pré-requisitos declarados). Removido o boilerplate idêntico (bullets de "Conceitos essenciais"/"Fórmulas e propriedades" e o exemplo $y' = 2y$ repetidos em todas, incluindo segunda ordem, sistemas, EDP, calor, onda e Laplace). Front matter (`skill:`, `title:`) e nomes de arquivo preservados; sem H1 duplicando o título; LaTeX KaTeX estrito; pt-BR; profundidade compatível com o nível (101–102 básico, 201–204 intermediário, 301–307 avançado).
- **Menor — lessons/201-mat27-equacoes-de-primeira-ordem.md**: bullet duplicado da forma separável removido (integrado na reescrita).
- **Menor — lessons/302-mat27-transformada-de-laplace.md**: bullet duplicado de $\mathcal{L}\{y'\}$ removido (integrado na reescrita).
- **Menor — mat27-transformada-de-laplace-g10**: enunciado reescrito de "quanto vale a constante do denominador?" para "quanto vale o termo constante somado a $s^2$ no denominador?"; gabarito $-1$ reconfirmado por cálculo ($1/(s^2 - 1) = 1/(s^2 + (-1))$).

Não foram alterados: ids de skills, order_index, prerequisites, resources, ids de questões, enunciados/gabaritos de outras questões nem arquivos de outros temas.
