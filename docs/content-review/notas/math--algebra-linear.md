# Revisão — mathematics/algebra-linear

- Data: 24/12/2026
- Revisor: agente lote 10
- Status: precisa de correções
- Resumo: As 130 questões foram recalculadas individualmente e todos os gabaritos estão corretos (normas, dimensões, teorema posto-núcleo, autovalores/traço/determinante, produto interno, valores singulares), com explicações que em geral justificam bem o gabarito. A teoria, porém, é boilerplate: as 13 lições têm texto praticamente idêntico, e a maioria não apresenta a fórmula nem o exemplo do próprio tópico (núcleo/imagem, diagonalização, produto interno, Gram-Schmidt, formas quadráticas e SVD não aparecem nas respectivas lições). Duas questões de múltipla escolha têm distrator que também torna a afirmação verdadeira.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 13 lições (lessons/101…306, ex.: `205-mat28-nucleo-e-imagem.md`, `306-mat28-decomposicao-em-valores-singulares-svd.md`) | Boilerplate idêntico entre skills: mesmos 4 bullets de "Conceitos essenciais", mesmas fórmulas (combinação linear, transformação linear, autovalor, polinômio característico) e o mesmo exemplo "(1,0) e (0,1) formam a base canônica de ℝ²" em 10 das 13 lições. Lições não desenvolvem o próprio tópico: 205 não menciona núcleo/imagem/posto-núcleo; 302 não fala de P, D e P⁻¹AP; 303 não traz produto interno/norma; 304 não traz a fórmula de Gram-Schmidt; 305 não traz xᵀAx; 306 não menciona valores singulares, U, Σ, V. Além disso, lições básicas (101, 102) já trazem autovalor e polinômio característico (conteúdo de 301), sem exemplos passo a passo do tópico, erros comuns ou conexão com pré-requisitos. | Reescrever cada lição com conteúdo específico do skill: definição, notação, exemplo resolvido passo a passo e erro típico (ex.: SVD: A = UΣVᵀ com exemplo numérico 2×2 e σ = raízes de AᵀA; núcleo: ker(T) com exemplo T(x,y)=x−y). |
| maior | `mat28-dependencia-e-independencia-linear-g01` (questions/questoes.yml) | A alternativa c "todos são nulos" também torna a afirmação verdadeira (um conjunto só de vetores nulos é dependente), criando duas opções defensáveis; apenas a d é a caracterização se e somente se. | Trocar a alternativa c por uma opção claramente falsa (ex.: "todos têm norma 1"). |
| maior | `mat28-diagonalizacao-g01` (questions/questoes.yml) | A alternativa b "é simétrica" também torna a afirmação verdadeira (pelo teorema espectral, simétrica ⇒ diagonalizável); a questão pede caracterização mas oferece condição suficiente que também está correta. | Reformular o enunciado ("é diagonalizável, entre outras condições, quando…") ou trocar a alternativa b por algo francamente falso (ex.: "tem entradas distintas"). |
| menor | `mat28-espacos-vetoriais-g03` (questions/questoes.yml) | Depende da convenção de ℕ: se ℕ = {1, 2, …} (sem 0), as alternativas b "não tem vetor nulo" e c "não tem elemento neutro" tornam-se verdadeiras e equivalentes, criando duas corretas. | Explicitar a convenção no enunciado ou substituir b/c por distratores independentes da convenção. |
| menor | `mat28-base-e-dimensao-g09` (questions/questoes.yml) | Dificuldade "hard" para "dimensão do espaço das matrizes 2×2 = 4", recall trivial. | Rebaixar para "easy" ou "medium". |
| menor | `mat28-formas-quadraticas-g08` (questions/questoes.yml) | Erro de concordância na explicação: "Alguns direções sobem" (o correto é "Algumas direções"). | Corrigir o typo. |
| menor | `mat28-decomposicao-em-valores-singulares-svd-g01` (questions/questoes.yml) | Alternativa c "$A = L + U$ ( triangular + superior )": espaços estranhos dentro dos parênteses e soma "L + U" que confunde com a decomposição LU (A = LU), distrator confuso em vez de plausível. | Limpar a formatação ou trocar por distrator mais claro (ex.: "$A = \Sigma U V^T$ com U e V triangulares"). |

## Correções aplicadas

### Questões (questions/questoes.yml)
- `mat28-dependencia-e-independencia-linear-g01`: alternativa c trocada de "todos são nulos" para "todos têm norma 1" (era verdadeira por acidente, criando duas opções defensáveis). Gabarito mantido em d.
- `mat28-diagonalizacao-g01`: alternativa b trocada de "é simétrica" para "tem entradas todas distintas" (simétrica ⇒ diagonalizável tornava b também verdadeira). Gabarito mantido em d.
- `mat28-espacos-vetoriais-g03`: enunciado agora explícita a convenção ℕ = {0, 1, 2, …}, removendo a ambiguidade entre b e c quando ℕ não inclui 0. Gabarito mantido em a.
- `mat28-base-e-dimensao-g09`: dificuldade rebaixada de "hard" para "easy" (dimensão do espaço das matrizes 2×2 = 4 é recall trivial).
- `mat28-formas-quadraticas-g08`: corrigido typo de concordância "Alguns direções" → "Algumas direções".
- `mat28-decomposicao-em-valores-singulares-svd-g01`: alternativa c trocada de "$A = L + U$ ( triangular + superior )" para "$A = \Sigma \, U \, V^T$ com U e V triangulares" (distrator confuso e mal formatado).

### Lições (13 reescritas, front matter, ids e nomes de arquivo preservados)
Todas as 13 lições do tema tinham boilerplate idêntico e não desenvolviam o próprio tópico. Foram reescritas com conteúdo específico do skill (contexto → notação → exemplo passo a passo → erros comuns → para aprofundar), pt-BR, LaTeX KaTeX estrito, sem título duplicado em H1:
- `101-mat28-vetores.md` (básico): vetores, operações, norma, combinação linear; exemplo (1,2)+(3,4), ‖(3,4)‖=5, 2·(1,3)=(2,6).
- `102-mat28-espacos-vetoriais.md` (básico): 10 axiomas, ℝⁿ, vetor nulo, inverso aditivo, por que ℕ² não é espaço vetorial.
- `201-mat28-subespacos-vetoriais.md` (intermediário): teste de fechamento (nulo + soma + escala), reta pela origem/not, plano xy em R³, núcleo de Ax=0, interseção vs. união.
- `202-mat28-dependencia-e-independencia-linear.md` (intermediário): combinação não trivial = 0, colinearidade em R², vetor nulo, det≠0; exemplos (2,4)/(1,2) dependentes e (1,2)/(3,1) independentes.
- `203-mat28-base-e-dimensao.md` (intermediário): base = independente + geradora, dim(R^n)=n, polinômios (k+1), matrizes 2×2 (dim 4); exemplo {(1,1),(1,-1)} base de R² (det=-2) e coordenadas de (3,5) → (4,-1).
- `204-mat28-transformacoes-lineares.md` (intermediário): aditividade/homogeneidade, T(0)=0, translação e x² não lineares, matriz associada; exemplo T(x,y)=(2x,3y) → T(1,2)=(2,6).
- `205-mat28-nucleo-e-imagem.md` (intermediário): ker(T), Im(T), teorema posto-núcleo dim(ker)+dim(Im)=dim(domínio), injetora sse núcleo trivial; exemplo T(x,y)=x−y com verificação 1+1=2.
- `301-mat28-autovalores-e-autovetores.md` (avançado): Av=λv, polinômio característico, traço/determinante como invariantes; exemplo A=[[3,1],[0,2]] com autovalores 3 e 2 e autovetores (1,0), (1,−1).
- `302-mat28-diagonalizacao.md` (avançado): D=P⁻¹AP, colunas de P = autovetores, Aⁿ=P·Dⁿ·P⁻¹, matrizes defeituosas, teorema espectral; exemplo completo com verificação P⁻¹AP=D e A².
- `303-mat28-espacos-com-produto-interno.md` (avançado): axiomas do produto interno, norma, ortogonalidade, Cauchy-Schwarz; exemplo u=(1,2), v=(3,4) com ⟨u,v⟩=11 e verificação da desigualdade.
- `304-mat28-ortogonalizacao-de-gram-schmidt.md` (avançado): fórmula recursiva u_k = v_k − Σ proj, normalização, decomposição QR; exemplo v₁=(1,1,1), v₂=(1,0,1) com u₂=(1/3,−2/3,1/3) e ⟨u₁,u₂⟩=0.
- `305-mat28-formas-quadraticas.md` (avançado): Q(x)=xᵀAx com A simétrica, classificação por autovalores, critério de Sylvester, x²+y²+1 não é forma quadrática; exemplo Q=x²+4xy+y² com A=[[1,2],[2,1]], autovalores 3 e −1, indefinida.
- `306-mat28-decomposicao-em-valores-singulares-svd.md` (avançado): A=UΣVᵀ, σᵢ=√λᵢ(AᵀA), posto = σᵢ≠0, Eckart-Young; exemplo A=diag(3,4) com σ=3,4, posto=2, maior=4.

### Verificação (gates)
- `node tools/quality/analyze-questions.mjs`: 0 erros editoriais; algebra-linear com 130 questões (10/skill × 13 skills).
- `npm --prefix frontend run test -- content-math.test.ts`: 20.576 testes KaTeX estrito OK.
- `node tools/quality/check-depth.mjs`: OK (matemática cumpre política de profundidade).
- `mvn -f tools/content-importer/pom.xml exec:java "-Dexec.args=--validate-only"`: validação de conteúdo OK.

Não foram alterados: ids de skills, order_index, prerequisites, resources, ids de questões, nem arquivos de outros temas.