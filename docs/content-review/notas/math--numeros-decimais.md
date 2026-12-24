# Revisão — mathematics/numeros-decimais

- Data: 24/12/2026
- Revisor: agente lote 2
- Status: precisa de correções
- Resumo: As 80 questões estão corretas e bem explicadas (todas as respostas e explicações foram recalculadas e conferem, com bons distratores e `common_error` adequado). A teoria, porém, é inteiramente boilerplate: as 8 lições são cópias idênticas do mesmo texto genérico, nenhuma ensina o skill correspondente e o único exemplo resolvido (uma adição) é reaproveitado em lições de multiplicação, divisão, conversão e operações combinadas. Há ainda 1 questão crítica com gabarito que não responde ao enunciado escrito.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| crítico | mat04-comparacao-de-numeros-decimais-g04 (questions/questoes.yml, linhas 146–157) | Enunciado "Qual símbolo completa corretamente: $0{,}6$ ___ $6$?" com gabarito "Depende do contexto" (opção d). Como escrito, 0,6 < 6, então a resposta correta seria "<" (opção a). A explicação justifica "=" via zeros à direita (0,6 = 0,60), o que não corresponde nem ao enunciado nem ao gabarito dado. | Corrigir o enunciado para "$0{,}6$ ___ $0{,}60$" (gabarito "=") ou manter o enunciado e trocar o gabarito para "<" reescrevendo a explicação. |
| maior | Todas as 8 lições (lessons/101 a 302-*.md) | Boilerplate idêntico: seções "Conceitos essenciais" e "Fórmulas e propriedades" copiadas literalmente entre todas as lições (variam só o texto de nível). Nenhuma lição traz teoria específica do skill, exemplo passo a passo do tópico ou erros comuns — a lição de Multiplicação, por exemplo, não explica multiplicação em nenhum ponto. | Reescrever cada lição com a sequência contexto → notação → exemplo passo a passo → erros comuns, específica do skill. |
| maior | Lições 101, 102, 201, 202, 203 e 302 (lessons/*.md) | O único exemplo resolvido é uma adição ($3{,}75+1{,}2=4{,}95$), reaproveitado em lições de Introdução, Comparação, Multiplicação, Divisão, Conversão e Operações combinadas — não ilustra nenhum desses skills. Além disso, a lição 101 (Introdução) já traz a fórmula de dízima periódica/frção geratriz, fora do escopo do skill introdutório. | Trocar o exemplo de cada lição por um resolvido específico do skill (ex.: posicionar vírgula em 1,2 × 0,3 na lição de multiplicação) e remover conteúdo adiantado da introdução. |
| menor | mat04-comparacao-de-numeros-decimais-g07 (questions/questoes.yml, linhas 180–191) | Explicação usa números que não pertencem à questão: "0,5 = 0,50 > 0,05" quando a questão compara 1,05 e 1,5 (o correto seria 1,50 > 1,05). Conclusão final está correta. | Reescrever a explicação com os números da questão: "1,5 = 1,50 > 1,05: 5 décimos > 0 décimos". |
| menor | mat04-multiplicacao-de-decimais-g10 (questions/questoes.yml, linhas 434–440) | Afirmação "Se um fator é menor que 1 (e positivo), o produto é menor que o outro fator" não vale se o outro fator for 0 (produto igual) ou negativo (produto maior). No nível básico é uma simplificação aceitável, mas a afirmação não é estritamente verdadeira. | Restringir o enunciado: "Se um fator é menor que 1 (e positivo) e o outro fator também é positivo, o produto é menor que o outro fator." |
| menor | mat04-operacoes-combinadas-com-decimais (questions/questoes.yml, habilidades 302) | Skill avançado (order_index 302), mas as 10 questões são todas easy/medium, sem nenhuma hard; profundidade abaixo do nível declarado. | Incluir ao menos 1–2 questões hard (ex.: expressão combinada com parênteses aninhados, potência e raiz juntas). |
## Correções aplicadas (24/12/2026)

### Lições (achado maior)
- As **8 lições foram reescritas** (`101`…`302`), removendo o boilerplate e o exemplo único `3,75+1,2` reaproveitado em lições alheias. Cada lição agora é específica do skill: introdução (valor posicional e vírgula), comparação, adição/subtração, multiplicação (posicionamento da vírgula), divisão, conversão fração↔decimal, dízimas periódicas (geratriz) e operações combinadas; a lição 101 não antecipa mais dízima periódica. Front matter, nomes de arquivo e ids preservados.

### Questões
- **Crítico** `mat04-comparacao-de-numeros-decimais-g04`: gabarito trocado para `<` com explicação correta (`0,6 < 6`) — corrigido pela sessão coordenadora.
- `mat04-comparacao-de-numeros-decimais-g07`: explicação reescrita com os números da questão (`1,5 = 1,50 > 1,05`).
- `mat04-multiplicacao-de-decimais-g10`: enunciado restringido a ambos os fatores positivos.
- `mat04-operacoes-combinadas-com-decimais-g09`: dificuldade → hard e enunciado substituído por expressão com parênteses e potência ((1,5+0,5)² ÷ √4); `g10` substituída por expressão com raiz quadrada e potência (resposta: 3,25), elevando o skill 302 para o nível avançado. Ambas conferidas com node.

### Verificação
- `analyze-questions.mjs`: 0 erros, 80 questões; `depth-build.mjs --check` OK; KaTeX validado por `content-math.test.ts` (15.475 testes OK).
- Nenhum id, tipo de questão, order_index ou pré-requisito alterado.
