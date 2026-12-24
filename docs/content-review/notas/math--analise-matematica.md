# Revisão — mathematics/analise-matematica

- Data: 24/12/2026
- Revisor: agente lote 11
- Status: precisa de correções
- Resumo: As 130 questões estão corretas (todas as respostas recalculadas: séries, resíduos, métricas, produtos internos conferem) e bem distribuídas por nível. A teoria, porém, é boilerplate: as 13 lições repetem os mesmos blocos "Conceitos essenciais"/"Fórmulas e propriedades", e 10 delas (incluindo séries de potências, convergência uniforme, Banach, Hilbert, análise complexa e Cauchy/resíduos) usam o mesmo exemplo "lim 1/n = 0" sem relação com o skill.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Lições 101, 201, 203, 204, 301, 302, 303, 304, 305, 306 — `lessons/*.md` | Exemplo único repetido sem relação com o skill: dez lições terminam com "Mostre que lim 1/n = 0", inclusive lições sobre conjuntos numéricos, continuidade rigorosa, séries de potências, convergência uniforme, espaços métricos, Banach, Hilbert, análise complexa e resíduos — nenhum dos conceitos centrais desses skills aparece. As lições seguem o template genérico "Conceitos essenciais"/"Fórmulas e propriedades" idêntico entre temas, sem contexto → notação → exemplo passo a passo → erros comuns. | Reescrever cada lição com a definição do conceito do skill (ex.: norma e completude em Banach; ∮f(z)dz = 2πiΣ Res em Cauchy) e exemplo resolvido específico. |
| menor | skill mat32-supremo-e-infimo, questão g09 — `questions/questoes.yml` (linha 194) | Typo na alternativa d: "superímo igual a 0 e nenhum máximo" (correto: "supremo"). | Corrigir a grafia. |
| menor | questões g03 e g10 de mat32-convergencia-de-sequencias-e-series | Redundância: g03 ("soma de 1/2 + 1/4 + 1/8 + ...") e g10 ("Σ 1/2ⁿ de n=1 ao infinito") são a mesma questão com resposta idêntica (1). | Substituir uma por outro tipo (ex.: divergência, critério da comparação). |
| menor | questões g02 e g06 de mat32-espacos-de-banach | Redundância: ambas testam o mesmo fato ("espaço normado de dimensão finita é completo/Banach"), uma como V/F e outra como definição. | Manter apenas uma ou variar (ex.: contraexemplos já cobertos em g04/g05). |
| menor | questões g07/g10 de mat32-conjuntos-numericos e g06/g09 de mat32-supremo-e-infimo | Dificuldade "hard" em habilidades básicas (order_index 101–102) para conteúdo de nível intermediário básico (racional + irracional; sup de {1−1/n}). | Rebaixar para medium ou reservar "hard" para itens realmente desafiadores do nível. |
