# Revisão — mathematics/matrizes-e-determinantes

- Data: 24/12/2026
- Revisor: agente lote 8
- Status: precisa de correções
- Resumo: As 130 questões estão com gabaritos corretos (determinantes, adjunta, autovalores, LU e dimensões conferidos um a um, inclusive com verificação numérica). Há porém uma explicação factualmente errada em mat23-matriz-transposta-g01 (achado crítico). A teoria sofre do mesmo mal dos demais temas do lote: as 13 lições são boilerplate idêntico, com o exemplo de determinante 2×2 repetido em lições de adição, transposta, identidade, adjunta, diagonalização e decomposição.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| crítico | mat23-matriz-transposta-g01 (questions/questoes.yml, ~linha 515) | Explicação incorreta: "a 2ª linha da transposta é a 1ª coluna original (1, 2, 3)". Para [[1,2,3],[4,5,6]], a transposta é [[1,4],[2,5],[3,6]]: a 2ª linha da transposta é (2,5) e a 1ª coluna original é (1,4); (1,2,3) é a 1ª LINHA original. O gabarito (2) está certo, mas a explicação ensina a regra trocada. | Corrigir a explicação: "a linha 2 da transposta é a coluna 2 da original: (2,5); o elemento (2,1) da transposta é o (1,2) da original, ou seja, 2". |
| maior | Todas as 13 lições (lessons/101-mat23-introducao-as-matrizes.md … 305-mat23-decomposicao-matricial.md) | Boilerplate idêntico: os mesmos 4 "Conceitos essenciais" e as mesmas fórmulas (det 2×2, inversa via adjunta, sistema Ax=b) em todas as lições; lições de Adição/subtração, Multiplicação por escalar, Transposta, Identidade, Adjunta, Diagonalização e Decomposição usam como exemplo o determinante de [[2,3],[1,4]], nada têm a ver com o skill; a lição de Matriz adjunta não define cofator/adjunta; lições avançadas (301–305) sem profundidade de nível avançado. | Reescrever cada lição com a operação/objeto do skill: definição, exemplo passo a passo com resultado final (ex.: soma elemento a elemento em 2×2; (AB)ᵀ = BᵀAᵀ com cálculo; adjunta por cofatores), erros comuns e conexão com pré-requisitos. |
| menor | lesson 301-mat23-matriz-inversa.md (linhas 22 e 24) | A fórmula $A^{-1}=\frac{1}{\det A}\operatorname{adj}(A)$ aparece duplicada na seção "Fórmulas e propriedades" (uma com a hipótese det≠0, outra sem). | Manter apenas a versão com a hipótese $\det A\ne 0$ e completar a lista com algo específico (ex.: método de Gauss-Jordan ou adj(A)·A = det(A)·I). |
| menor | mat23-matriz-identidade-g08 e mat23-matriz-inversa-g01 (questions/questoes.yml) | Questões quase idênticas: ambas cobram a propriedade definidora da inversa (A·A⁻¹ = A⁻¹·A = I) com o mesmo conjunto de distratores, em skills vizinhos. | Diferenciar: manter a propriedade em uma e na outra cobrar aplicação (cálculo de inversa 2×2 ou condição de inversibilidade). |
| menor | mat23-autovalores-e-autovetores-g04 (questions/questoes.yml) | Explicação usa notação descuidada "A0 = λ0 valeria para qualquer λ" (sem pontos de multiplicação), podendo ler-se como variáveis "A0"/"λ0". | Reescrever como "A·0 = λ·0 valeria para qualquer λ". |
