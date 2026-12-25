# Revisão — mathematics/trigonometria

- Data: 24/12/2026
- Revisor: agente lote 5
- Status: precisa de correções
- Resumo: As 120 questões estão majoritariamente corretas ao recálculo (ângulos notáveis, ciclo, identidades, leis dos senos/cossenos, equações, inequações, funções inversas, Fourier), com LaTeX válido e formato estrutural correto. Dois defeitos em questões: uma explicação matematicamente falsa (paridade do cosseno) e uma múltipla escolha com duas alternativas corretas (400 gons). A teoria é boilerplate: as 12 lições repetem o mesmo bloco, sem conteúdo sobre graus/radianos, ângulos notáveis, fórmulas de adição/duplicação, equações, inequações, funções inversas ou Fourier.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| crítico | `mat15-relacoes-trigonometricas-g03` (questions/questoes.yml) | A explicação "Simetria em torno do eixo x: reflexos horizontais têm a mesma abscissa" é falsa: cos(−x) = cos x (função par) significa simetria em torno do eixo y (das ordenadas), e o reflexo horizontal (x → −x) mantém a ordenada, não a abscissa. O gabarito (true) está correto, mas a explicação ensina a simetria errada e pode induzir erro conceitual. | Substituir por: "Função par é simétrica em relação ao eixo y: os pontos (x, cos x) e (−x, cos x) têm a mesma ordenada." |
| maior | Todas as 12 lições (lessons/101…304, ex.: `203-mat15-relacoes-trigonometricas.md`, `304-mat15-series-de-fourier.md`) | Boilerplate idêntico entre skills: mesmo bloco "Conceitos essenciais"/"Fórmulas e propriedades" e, na maioria das lições, o mesmo exemplo (hipotenusa dado sen 30° = 1/2). 101 não traz graus/minutos/segundos nem conversão radianos↔graus como conteúdo; 103 não traz o quadro nem a derivação dos valores de 30/45/60; 202 não usa a identidade fundamental no exemplo e omite 1 + tan² = sec² e 1 + cot² = cossec² (testados nas questões); 203 não traz NENHUMA fórmula de adição, subtração, duplicação ou metade (núcleo declarado do skill); 301–304 não têm nada sobre equações, inequações, funções inversas ou séries de Fourier. | Reescrever cada lição com conteúdo específico do skill, exemplo passo a passo e erros comuns (ex.: Fourier: harmônicos, coeficientes por integrais e ortogonalidade). |
| maior | `mat15-angulos-e-unidades-de-medida-g03` (questions/questoes.yml) | A opção d "400 gons" também é uma medida correta de uma volta completa (sistema centesimal: 400 gons = 360° = 2π rad): há duas alternativas corretas numa questão de resposta única. | Trocar a opção d por algo inequivocamente errado (ex.: "200 gons") ou restringir o enunciado ("Uma volta completa mede, em graus sexagesimais ou radianos:"). |
| maior | `mat15-identidades-trigonometricas-fundamentais-g07`, `-g08`, `-g09` (questions/questoes.yml) | As fórmulas do arco duplo (g07, g08) e da adição para o cosseno (g09) estão taggeadas no skill 202, mas são exatamente o conteúdo declarado do skill 203 ("Aplicar fórmulas de adição, subtração, duplicação e metade de ângulos"); e nenhuma das 10 questões do skill 203 testa esse escopo (cobrem período, paridade, amplitude e ângulos suplementares). O estudante encontra duplicação/adição no 202 antes de o 203 ensiná-las. | Mover g07–g09 para mat15-relacoes-trigonometricas e criar questões do 203 sobre adição/duplicação/metade (ou ajustar as descriptions dos skills). |
| maior | `mat15-lei-dos-senos-g02` (questions/questoes.yml) | "A lei dos senos resolve triângulos nos casos AA e AAL": o caso "AA" isolado (apenas dois ângulos) NÃO determina o triângulo — ficam infinitos triângulos semelhantes; é preciso ao menos um lado. O enunciado é ambíguo e torna o gabarito (true) contestável; a explicação "a proporção entrega os lados" só vale havendo um lado conhecido. | Reescrever: "A lei dos senos resolve triângulos nos casos ALA/AAL (ângulo-lado-ângulo) e no caso ambíguo LALa." |
| menor | `102-mat15-razoes-trigonometricas.md`, `204-mat15-lei-dos-senos.md`, `205-mat15-lei-dos-cossenos.md` (lessons/) | Linhas de fórmula duplicadas no mesmo bloco: sen² + cos² = 1 duas vezes em 102; lei dos senos duas vezes em 204; lei dos cossenos duas vezes em 205. | Remover as duplicatas. |
| menor | `mat15-equacoes-trigonometricas-g02`, `-g08` (questions/questoes.yml) | O enunciado não especifica a unidade do ângulo ("MENOR solução positiva de cos x = 1/2" / "tan x = √3"); a resposta exact_integer (60) só funciona em graus, enquanto o padrão matemático é radianos (π/3, não inteiro). As irmãs g01 e g05 explicitam graus. | Acrescentar "em graus" aos dois enunciados. |
| menor | `mat15-inequacoes-trigonometricas-g02` (questions/questoes.yml) | A opção correta "(0°, 90°) ∪ (270°, 360°)" omite os pontos 0° e 360°, onde cos x = 1 > 0 dentro do intervalo fechado [0°, 360°]; o conjunto-solução estrito é [0°, 90°) ∪ (270°, 360°]. As demais opções são claramente falsas, então o gabarito segue sendo o único exequível. | Usar "[0°, 90°) ∪ (270°, 360°]" ou restringir o enunciado ao intervalo aberto (0°, 360°). |
| menor | `mat15-angulos-notaveis-g04`, `-g05`, `-g06`, `-g07` (questions/questoes.yml) | Quatro questões testam valores de 0° e 90°, fora do escopo declarado do skill ("Identificar razões trigonométricas de 30°, 45° e 60°"); são conteúdo do círculo unitário (skill 201). | Substituir por questões com 30/45/60 (ex.: tan 30°, cos 45°) ou movê-las para mat15-circulo-trigonometrico. |
| menor | Questões de `mat15-angulos-e-unidades-de-medida` (questions/questoes.yml) | A description do skill promete "graus, minutos, segundos e radianos", mas nenhuma questão envolve minutos e segundos (conversão DMS). | Incluir uma questão DMS (ex.: 30°30' em graus decimais) ou ajustar a description. |
| menor | Skill `mat15-funcoes-trigonometricas-inversas` (questions/questoes.yml) | Skill avançado (order 303) sem nenhuma questão "hard" (4 easy, 6 medium), abaixo do esperado para o topo da trilha. | Incluir itens mais duros (ex.: arcsen(sen 120°), exigindo redução ao ramo principal — resultado 60°). |

## Correções aplicadas

### Questões (questions/questoes.yml) — ids, tipos e 10 por skill preservados
- **Crítico** `mat15-relacoes-trigonometricas-g03`: explicação da paridade do cosseno reescrita ("cos(−x)=cos x: no ciclo unitário os pontos de x e −x têm a mesma abscissa; no gráfico, simetria em relação ao eixo y"). Gabarito (true) mantido.
- **Maior** `mat15-angulos-e-unidades-de-medida-g03`: opção d "400 gons" trocada por "200 gons", eliminando a segunda alternativa correta (volta completa).
- **Maior** `mat15-lei-dos-senos-g02`: enunciado reescrito ("casos ALA e caso ambíguo LALa"); removido o "AA isolado" que não determina triângulo.
- **Menor** `mat15-equacoes-trigonometricas-g02` e `-g08`: acrescentado "em graus" aos enunciados (cos x = 1/2 e tan x = √3).
- **Menor** `mat15-inequacoes-trigonometricas-g02`: opção correta passada para "[0°, 90°) ∪ (270°, 360°]" (inclui 0° e 360°, onde cos = 1 > 0).
- **Menor** `mat15-angulos-notaveis-g04`, `-g05`, `-g06`, `-g07`: substituídas questões de 0°/90° (fora do escopo do skill) por 30°/45°/60° (sen 60°, cos 45°, sen 30° + cos 60°, cos 30°).
- **Menor** `mat15-angulos-e-unidades-de-medida-g10: substituída por questão DMS (1,5° = 90 minutos de arco).
- **Menor** `mat15-funcoes-trigonometricas-inversas-g05`: substituída por item hard "arcsen(sen 120°)" (resultado 60°, redução ao ramo principal).

### skills.yml (apenas descriptions; ids, order_index, prerequisites, resources intocados)
- `mat15-identidades-trigonometricas-fundamentais` (202): description agora cobre identidade fundamental, derivadas, arcos duplos e adição de ângulos.
- `mat15-relacoes-trigonometricas` (203): description agora cobre redução, paridade, período, amplitude e ângulos suplementares (coerente com suas 10 questões).

### Lições (lessons/) — todas as 12 reescritas, boilerplate removido
- 101: graus/minutos/segundos/radianos, conversão graus↔radianos, DMS (nível básico).
- 102: razões no triângulo retângulo (SOH CAH TOA), recíprocas, tan indefinida em 90° (básico).
- 103: valores exatos de 30°/45°/60° via triângulos especiais e complementaridade (básico).
- 201: ciclo unitário P(cos θ, sen θ), quadrantes, ângulos co-terminais (intermediário).
- 202: identidade fundamental, 1+tan²=sec², 1+cot²=csc², arcos duplos, adição do cosseno (intermediário).
- 203: período, paridade, amplitude, ângulos relacionados/suplementares (intermediário).
- 204: lei dos senos, ALA e LALa ambíguo, razão = 2R (intermediário).
- 205: lei dos cossenos, LAL/LLL, redução a Pitágoras (intermediário).
- 301: equações trigonométricas, soluções gerais e em intervalo (avançado).
- 302: inequações, intervalos de seno/cosseno/tangente, cos x > 0 corrigido (avançado).
- 303: inversas, ramos principais, arcsen(sen 120°)=60° (avançado).
- 304: séries de Fourier, harmônicos, coeficientes por integrais, paridade, fenômeno de Gibbs (avançado).

Todas as lições seguem contexto → notação → exemplo passo a passo → erros comuns, LaTeX KaTeX estrito, pt-BR, front matter e nomes de arquivo preservados, sem H1 duplicando o título.

### Verificação (gates)
- `npm --prefix frontend run test` (content-math KaTeX estrito): 17.353 testes OK.
- `node tools/quality/analyze-questions.mjs`: 0 erros editoriais; trigonometria 12 skills / 120 questões (10/skill).
- `node tools/quality/duplicates.mjs --subject trigonometria`: 0 pares duplicados.
- `mvn -f tools/content-importer/pom.xml exec:java "-Dexec.args=--validate-only"`: validação de conteúdo OK.
- `node tools/quality/check-depth.mjs`: política de profundidade cumprida.

Nenhum item deixado pendente: todos os achados (1 crítico, 4 maiores, 6 menores) da nota foram corrigidos.
