# Revisão — mathematics/logica-matematica

- Data: 24/12/2026
- Revisor: agente lote 7
- Status: precisa de correções
- Resumo: As 130 questões são majoritariamente sólidas (De Morgan, quantificadores, indução, Gödel e compacidade conferem), mas há um gabarito incorreto em De Morgan (g10). As 13 lições são boilerplate idêntico entre skills: a lição de indução matemática, por exemplo, mostra um exemplo de De Morgan e não fala de indução em nenhum momento.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| crítico | `mat21-leis-de-de-morgan-g10` (questions/questoes.yml) | Gabarito incorreto. A afirmação "se uma composta é tautologia, sua dual (trocando ∧ por ∨ e V por F) também é tautologia" está marcada como Verdadeira, mas é FALSA: contraexemplo direto — $p \lor \neg p$ é tautologia e seu dual $p \land \neg p$ é contradição. O princípio da dualidade vale para identidades/ equações booleanas (ex.: $x\lor\neg x = 1 \Leftrightarrow x\land\neg x = 0$) ou exige negar também as variáveis ($\neg\varphi(\neg x_1,\dots,\neg x_n)$), não como enunciado está. | Reescrever como identidade ("a dual de uma identidade booleana válida também é válida", com o par $x\lor\neg x=1$ / $x\land\neg x=0$) ou trocar o gabarito para Falso com a explicação do contraexemplo. |
| maior | Todas as 13 lições (lessons/101…305, ex.: `303-mat21-inducao-matematica.md`, `305-mat21-logica-matematica-avancada.md`) | Boilerplate idêntico entre skills: mesmo bloco "Conceitos essenciais"/"Fórmulas e propriedades" (De Morgan, equivalências) e mesmo exemplo ("Mostre que ¬(p∧q) ≡ ¬p∨¬q") em todas as lições. A lição de indução matemática (303) não enuncia o princípio da indução nem tem exemplo indutivo; a de lógica formal (304) e a avançada (305) não tratam de sistemas formais, completude/incompletude nem decidibilidade. A "prova" do exemplo é uma frase informal, sem demonstração. | Reescrever cada lição com conteúdo específico do skill (ex.: indução: base + passo indutivo + exemplo completo 1+3+…+(2n−1)=n²; avançada: enunciados de completude, incompletude e Church-Turing), com exemplo passo a passo e erros comuns. |
| menor | `mat21-proposicoes-g08` (questions/questoes.yml) | Typo na explicação: "terc excluso" por "terceiro excluído". | Corrigir o texto. |
| menor | `mat21-metodos-de-demonstracao-g06` (questions/questoes.yml) | Typo na alternativa d: "não há casos possível" por "não há casos possíveis". | Corrigir o texto. |
| menor | `mat21-tabelas-verdade-g07` (questions/questoes.yml) | Dificuldade "hard" para conta trivial 2⁵ = 32, repetindo o padrão de g01–g03 (já cobertos como easy/medium). | Rebaixar para "easy"/"medium" ou substituir por item que exija construção de tabela/analise de linhas. |
