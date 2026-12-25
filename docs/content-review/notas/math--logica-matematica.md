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

## Correções aplicadas

- **Questões (`content/mathematics/logica-matematica/questions/questoes.yml`)**
  - `mat21-leis-de-de-morgan-g10` (crítico): verificado e mantido com `answer: false` e explicação do contraexemplo ($p \lor \neg p$ tautologia, dual $p \land \neg p$ contradição). O gabarito já estava correto conforme sugestão da nota; nenhuma alteração de gabarito foi necessária. Id, tipo e dificuldade preservados.
  - `mat21-proposicoes-g08` (menor): corrigido typo na explicação, "terc excluso" → "terceiro excluído". Id, tipo, dificuldade e gabarito preservados.
  - `mat21-metodos-de-demonstracao-g06` (menor): corrigido typo na alternativa d (distrator), "não há casos possível" → "não há casos possíveis". Id, tipo, dificuldade, gabarito (`a`) e outras alternativas preservados.
  - `mat21-tabelas-verdade-g07` (menor): dificuldade rebaixada de `hard` para `medium`, pois 2⁵ = 32 é conta trivial, consistente com g01–g03 (2²=4 easy, 2³=8 easy, 2⁴=16 medium). Aritmética confirmada com `node -e` (2⁵ = 32). Id, tipo, resposta (32) e habilidade preservados.
  - Mantidos: 10 questões por skill, ids, tipos de questão e todos os demais gabaritos inalterados.

- **Lições (`content/mathematics/logica-matematica/lessons/`)**
  - Reescritas as 13 lições (101…305), uma por skill, com conteúdo específico do skill (proposições; conectivos; tabelas-verdade; equivalências; implicação; De Morgan; quantificadores; predicados; lógica de predicados; métodos de demonstração; indução matemática; lógica formal; lógica matemática avançada).
  - Estrutura seguida: contexto → notação → exemplo passo a passo (com tabela-verdade ou cálculo explícito e resultado final) → erros comuns → conexão.
  - Profundidade compatível com o nível: 101–103 básico, 201–205 intermediário, 301–305 avançado.
  - LaTeX KaTeX estrito (`$...$` / `$$...$$`, `\neg`, `\land`, `\lor`, `\to`, `\leftrightarrow`, `\equiv`, `\forall`, `\exists`, `\mathbb{N}`, `array`).
  - pt-BR. Sem H1 duplicando o título (título vem do front matter).
  - Preservados: front matter (`skill:`, `title:`), nomes de arquivo, ids de skills, `order_index`, `prerequisites` e `resources` do `skills.yml` (não alterados).

- **Não alterados:** ids de skills, `order_index`, `prerequisites`, `resources`, `questions/*.yml` ids (exceto os 3 textos acima), front matter/nomes de arquivo das lições, e arquivos de outros temas.

- **Pendente:** nenhum achado da nota ficou pendente. O crítico g10 já estava com gabarito correto e foi verificado; as 3 questões menores foram corrigidas; as 13 lições boilerplate foram reescritas.
