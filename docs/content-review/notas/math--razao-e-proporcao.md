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
