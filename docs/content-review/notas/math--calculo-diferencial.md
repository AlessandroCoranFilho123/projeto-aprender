# Revisão — mathematics/calculo-diferencial

- Data: 24/12/2026
- Revisor: agente lote 8
- Status: precisa de correções
- Resumo: As 150 questões têm todas os gabaritos corretos (derivadas, cadeia, trigonométricas, implícitas, otimização, TVM/Rolle e derivadas sucessivas recalculadas uma a uma, com verificação numérica). O problema é a teoria: as 15 lições são boilerplate idêntico — o exemplo f(x)=x²+3x → f'(x)=2x+3 aparece até em lições de Limites, Trigonometrias, Teoremas e Derivadas de ordem superior — sem nenhum conteúdo específico por skill.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 15 lições (lessons/101-mat24-limites.md … 306-mat24-derivadas-de-ordem-superior.md) | Boilerplate idêntico: mesmos 4 "Conceitos essenciais" genéricos e mesmas fórmulas (definição de derivada, potência, cadeia, quociente) em todas as lições; lições de Limites, Limites laterais, Continuidade, Trigonométricas, Exponenciais/Logarítmicas, Implícitas, Aplicações, Otimização, Concavidade, Teoremas e Ordem superior repetem o exemplo f(x)=x²+3x. A lição de Derivadas trigonométricas não traz sen/cos/tan; a de Teoremas não enuncia Rolle/TVM; não há erros comuns nem conexão com pré-requisitos. | Reescrever cada lição com conteúdo do skill: definição/notação, exemplo passo a passo com resultado final (ex.: d/dx sen(3x) = 3cos(3x) detalhado; enunciado e aplicação de Rolle/TVM), erros comuns (esquecer a cadeia; trocar o sinal em (cos x)') e remissão aos pré-requisitos. |
| menor | lesson 202-mat24-regras-de-derivacao.md (linhas 22 e 24) | "$(x^n)'=nx^{n-1}$" duplicado na seção "Fórmulas e propriedades". | Remover a duplicata e aproveitar o espaço para regra do som/produto/quociente já usadas no exemplo. |
| menor | mat24-limites-laterais-g03 (questions/questoes.yml) | "salto (diferença entre os limites laterais)" não especifica a ordem da subtração; a resposta 1 pressupõe direita−esquerda (ou módulo). A explicação desambigua, mas o enunciado poderia ser inequívoco. | Reformular: "qual é a magnitude do salto (|direita − esquerda|)?" ou "quanto vale limite pela direita menos o pela esquerda?". |
| menor | mat24-limites-g08 (questions/questoes.yml) | Questão do skill 101 (Limites) já exige o critério dos limites laterais, conteúdo do skill 102 (pré-requisito declarado depois). Referência adiantada leve. | Manter, mas marcar como medium/ponte para o skill seguinte, ou reposicionar no bloco de limites laterais. |
| menor | mat24-derivadas-implicitas-g02/g03/g04/g08/g09 (questions/questoes.yml) | Skill de nível intermediário (order 206) com 5 das 10 questões marcadas hard; padrão semelhante (mais contido) em regra-da-cadeia, trigonométricas e exponenciais (também intermediários). Dificuldade sistematicamente acima do nível declarado. | Rebalancear rótulos (a maioria dessas é medium) ou reservar hard para as realmente exigentes (ex.: g09 tangente vertical). |
