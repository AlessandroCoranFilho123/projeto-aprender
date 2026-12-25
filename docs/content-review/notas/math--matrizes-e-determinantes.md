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

## Correções aplicadas

- **Questões (questions/questoes.yml):**
  - `mat23-autovalores-e-autovetores-g04`: reescrita a explicação de `"A0 = λ0 valeria para qualquer λ"` para `"A·0 = λ·0 valeria para qualquer λ"` (notação com pontos de multiplicação). Gabarito mantido (`true`).
  - `mat23-matriz-inversa-g01`: transformada de múltipla escolha (propriedade definidora da inversa, duplicada de `mat23-matriz-identidade-g08`) para questão numérica de aplicação — elemento (1,2) da inversa de `[[2,1],[1,1]]` (gab. `-1`, conferido por cálculo: det=1, inversa `[[1,-1],[-1,2]]`). `mat23-matriz-identidade-g08` mantida com a propriedade definidora.
  - `mat23-matriz-transposta-g01`: verificada — o questoes.yml publicado já trazia a explicação correta ("o elemento (2,1) da transposta é o (1,2) da original"); gabarito `2` conferido por cálculo (transposta `[[1,4],[2,5],[3,6]]`).
- **Lições (lessons/):** reescritas todas as 13 lições (101, 102, 201, 202, 203, 204, 205, 206, 301, 302, 303, 304, 305) que eram boilerplate idêntico. Cada lição agora tem conteúdo específico do skill (definição/notação, exemplo passo a passo com resultado final, erros comuns), na ordem contexto → notação → exemplo → erros comuns, com profundidade compatível ao nível (101–102 básico, 201–206 intermediário, 301–305 avançado). LaTeX KaTeX estrito, pt-BR, sem H1 duplicando o título. Front matter (`skill:`, `title:`) e nomes de arquivo preservados. A lição 301 não tem mais a fórmula duplicada da inversa.
- **Não alterados:** ids de skills, `order_index`, `prerequisites`, `resources`, ids de questões, arquivos de outros temas.

### Verificação (gates)
- `node tools/quality/analyze-questions.mjs`: 0 erros para o tema (13 skills × 10 = 130 questões).
- `node tools/quality/duplicates.mjs`: 0 pares duplicados.
- `node tools/quality/check-depth.mjs`: OK (profundidade por nível mantida).
- `npm --prefix frontend test`: 19.392 testes OK (inclui LaTeX KaTeX estrito).
- `mvn -f tools/content-importer/pom.xml exec:java "-Dexec.args=--validate-only"`: BUILD SUCCESS.
