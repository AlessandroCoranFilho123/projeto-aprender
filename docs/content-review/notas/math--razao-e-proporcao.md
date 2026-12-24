# Revisão — mathematics/razao-e-proporcao

- Data: 24/12/2026
- Revisor: agente lote 2
- Status: precisa de correções
- Resumo: As 100 questões estão corretas: todas as respostas, explicações e verificações cruzadas foram recalculadas e conferem, com bons distratores e cobertura adequada de todos os 10 skills. A teoria, porém, é boilerplate: as 10 lições são cópias idênticas com um único exemplo (regra de três com arroz) repetido em todas, inclusive em lições onde ele não ilustra o skill (razão, proporções, escalas, divisão proporcional). Além disso, a fórmula "Inversa: a/b = d/c", apresentada como propriedade da proporcionalidade inversa, está matematicamente incorreta.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 10 lições (lessons/101 a 303-*.md) | Boilerplate idêntico: seções "Conceitos essenciais" e "Fórmulas e propriedades" copiadas entre todas as lições. O único exemplo resolvido (3 kg de arroz por R$ 12 → 5 kg por R$ 20, uma regra de três direta) é repetido em todas as lições, inclusive em Conceito de razão, Proporções, Escalas e Divisão proporcional, onde não ilustra o skill específico. Nenhuma lição traz teoria dedicada ao seu skill (ex.: a lição de Escalas não tem exemplo de conversão de escala; a de Divisão proporcional não explica o método de divisão em partes proporcionais). | Reescrever cada lição com teoria específica do skill e um exemplo resolvido próprio (ex.: conversão 1:50.000 na lição de Escalas; divisão de R$ 100 em partes inversas na de Divisão proporcional). |
| maior | Todas as lições, seção "Fórmulas e propriedades" (lessons/*.md, linha 23) | A fórmula "Inversa: $\frac{a}{b}=\frac{d}{c}$", apresentada como propriedade de grandezas inversamente proporcionais, está matematicamente incorreta/confusa. Grandezas inversamente proporcionais se caracterizam por produto constante ($x \cdot y = k$), não por essa igualdade de razões sem contexto. | Substituir por: "Inversa: $x \cdot y = k$ (produto constante); ao montar regra de três, inverte-se uma das razões." |
| menor | mat05-divisao-proporcional e mat05-escalas (questions/questoes.yml) | Skills avançados (order_index 301 e 302), mas as questões são predominantemente easy/medium (escalas não tem nenhuma questão hard; divisão proporcional tem apenas 1 hard de 10). Profundidade abaixo do nível declarado. | Incluir questões hard nos dois skills (ex.: divisão proporcional inversa com 3 grandezas; escala com Ampliação + conversão de unidades compostas). |
## Correções aplicadas (24/12/2026)

### Lições (achado maior)
- As **10 lições foram reescritas** (`101`…`303`), removendo o boilerplate e o exemplo único do arroz repetido em todas. Cada lição agora é específica do skill: razão como comparação, proporções, propriedade fundamental (produtos cruzados), grandezas direta/inversamente proporcionais, regra de três simples e composta, divisão proporcional (direta/inversa, 2 e 3 partes), escalas (conversão km↔cm e áreas com escala ao quadrado) e proporcionalidade múltipla (3 e 4 grandezas, inversa aninhada). A fórmula incorreta "Inversa: a/b = d/c" foi eliminada de todas as lições; a relação de inversão agora usa produto constante e/ou inversão de razões. Front matter, nomes de arquivo, ids e pré-requisitos preservados.

### Questões (achado menor)
- `mat05-divisao-proporcional-g06`: trocada por divisão inversa de 3 partes (120 em partes inversas a 2, 3 e 6; maior = 60), dificuldade hard — conferida.
- `mat05-escalas-g07`: substituída por questão de área real em planta 1:50 (4 m × 2,5 m = 10 m²), dificuldade hard — conferida.
- Distribuição de dificuldade dos skills avançados (301/302) agora inclui itens hard.

### Verificação
- `analyze-questions.mjs`: 0 erros, 100 questões; `depth-build.mjs --check` OK; KaTeX validado por `content-math.test.ts`.
- Nenhum id, tipo de questão, order_index ou pré-requisito alterado; 10 questões por skill preservadas.
