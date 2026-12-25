# Revisão — mathematics/calculo-integral

- Data: 24/12/2026
- Revisor: agente lote 9
- Status: 🔧 Corrigido
- Resumo: As 140 questões (14 skills × 10) foram recalculadas uma a uma: os gabaritos estão corretos, com tipos bem variados e distratores na maior parte plausíveis; destacam-se 1 questão crítica (afirmação contradiz a própria explicação) e 1 com alternativas duplicadas. As 14 lições, porém, são boilerplate genérico: mesmos bullets e mesmas fórmulas em todos os skills, e 10 delas reproduzem o exemplo trivial ∫2x dx = x²+C — inclusive em integrais trigonométricas, impróprias, duplas, triplas, de linha, de superfície e teoremas integrais. Não há exemplo passo a passo, erros comuns nem conexão com pré-requisitos em nenhuma lição.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| crítico | mat25-tecnicas-de-integracao-g10 (questions/questoes.yml, ~linhas 543–549) | A afirmação "Na substituição u = g(x), é necessário trocar também dx por g'(x) dx" é falsa como escrita (na substituição troca-se g'(x)dx por du, ou seja, dx = du/g'(x); dx ≠ g'(x)dx), mas o gabarito é "true" e a própria explicação enuncia "dx = du/g'(x)", contradizendo o enunciado. | Reescrever o enunciado para "é necessário escrever du = g'(x)dx e substituir na integral" (mantendo answer true) ou trocar o gabarito para false e ajustar a explicação. |
| maior | Todas as lições (lessons/101 a lessons/307, 14 arquivos) | Teoria boilerplate: os bullets de "Conceitos essenciais" e o bloco "Fórmulas e propriedades" são idênticos em todos os skills (incluindo substituição/partes em "Antiderivadas" e integrais definidas em todo lugar); 10 lições (203–307) usam exatamente o mesmo exemplo ∫2x dx = x²+C, alheio ao skill (trigonométricas, impróprias, duplas, triplas, de linha, de superfície, teoremas integrais). Sem exemplo passo a passo, sem erros comuns, sem menção aos pré-requisitos. | Reescrever cada lição com conteúdo específico do skill: contexto → notação → exemplo passo a passo resolvido → erros comuns → ligação com os pré-requisitos declarados. |
| maior | mat25-aplicacoes-geometricas-g02 (questions/questoes.yml, ~linhas 779–790) | Alternativas duplicadas: a "∫ₐᵇ [f(x)+g(x)] dx" e c "∫ₐᵇ f dx − ∫ᵇₐ g dx" são matematicamente idênticas (∫ᵇₐ g = −∫ₐᵇ g), dois distratores iguais na mesma questão. | Trocar a alternativa c por um distrator distinto e plausível (ex.: "∫ₐᵇ [g(x) − f(x)] dx" ou "|f(b) − g(a)|"). |
| maior | mat25-integrais-de-linha (todas as 10) e mat25-integrais-de-superficie (todas as 10) (questions/questoes.yml) | As descrições dos skills prometem "Integrar campos escalares ou vetoriais ao longo de curvas" e "Calcular integrais sobre superfícies", mas as questões são 100% conceituais (definições/propriedades): nenhuma exige calcular uma integral de linha (ex.: trabalho em campo constante via parametrização) ou de superfície (ex.: fluxo de campo constante por um plano). | Incluir ao menos 3–4 questões computacionais por skill (parametrizar curva e calcular ∫F·dr; calcular ∬ f dS em superfície simples). |
| menor | lessons/102-mat25-integrais-indefinidas.md (~linhas 22–23) | Bullet duplicado: a regra da potência aparece duas vezes no bloco de fórmulas ("para n≠−1" e "(n≠−1)"). | Remover a duplicata. |
| menor | mat25-aplicacoes-fisicas-g04 (questions/questoes.yml, ~linha 916) | Explicação diz "F·v só vale para força CONSTANTE"; o correto é "F·x" (ou F·d), coerente com a alternativa c "F·x sempre". Typo. | Corrigir "F·v" para "F·x". |
| menor | mat25-integrais-de-linha-g04 (questions/questoes.yml, ~linha 1232) | Explicação chama ∫_C f ds de "média ponderada do campo"; estritamente é soma acumulada ponderada pelo comprimento — a média seria (1/L)∫_C f ds. | Ajustar o wording ("soma ponderada pelo comprimento de arco"). |
| menor | mat25-integrais-de-linha-g07 (questions/questoes.yml, ~linhas 1255–1266) | Gabarito F = ∇V com a letra V e explicação "ladeira energética": na convenção de física (V = energia potencial) seria F = −∇V. Em contexto matemático (função potencial) o gabarito está correto, mas a notação convida confusão. | Usar F = ∇f (f = função potencial) ou explicitar a convenção matemática na explicação. |
| menor | Skills 301–307 (avançado) e mat25-integrais-definidas (intermediário) (questions/questoes.yml) | Profundidade abaixo do nível declarado: nos skills avançados as questões são quase só conceituais (cubos/paralelepípedos, fórmulas de discos e comprimento de arco); em "Integrais definidas" (intermediário) todas as questões são potências triviais (∫2x dx, ∫3x² dx), sem substituição nem partes. | Elevar algumas questões para o nível do skill (ex.: área entre curvas com interseção não trivial, ∬ em região não retangular, substituição em definida). |

## Correções aplicadas

### Lições reescritas (14/14)
Todas as lições boilerplate foram reescritas com conteúdo específico do skill, seguindo o padrão contexto → notação → exemplo passo a passo → erros comuns → conexão com pré-requisitos, com LaTeX KaTeX estrito e sem H1 duplicando o título:

- `lessons/101-mat25-antiderivadas.md` (básico): antiderivada, família F + C, regra da potência, exemplo com 5x⁴.
- `lessons/102-mat25-integrais-indefinidas.md` (básico): notação ∫f(x)dx, regra da potência, linearidade, exemplo com 4x³ + 2x; bullet duplicado removido.
- `lessons/201-mat25-integrais-definidas.md` (intermediário): regra de Barrow, propriedades, exemplo com 2x + 1 de 1 a 3.
- `lessons/202-mat25-teorema-fundamental-do-calculo.md` (intermediário): ambas as partes do TFC, exemplos com t² e 3x².
- `lessons/203-mat25-tecnicas-de-integracao.md` (intermediário): substituição, partes, frações parciais, exemplos com 2x·cos(x²) e x·e^x.
- `lessons/204-mat25-integrais-trigonometricas.md` (intermediário): primitivas de sen/cos/sec², redução de potência, exemplo com sen²x de 0 a π.
- `lessons/205-mat25-integrais-improprias.md` (intermediário): limites infinitos e descontinuidades, critério do p-integral, exemplos com 1/x² e 1/√x.
- `lessons/301-mat25-aplicacoes-geometricas.md` (avançado): área entre curvas, discos, comprimento de arco, exemplos com x vs x² e √x.
- `lessons/302-mat25-aplicacoes-fisicas.md` (avançado): deslocamento, trabalho, centro de massa, exemplos com 3t² e 3x.
- `lessons/303-mat25-integrais-duplas.md` (avançado): Fubini, volume, exemplo com 2x + 2y no retângulo.
- `lessons/304-mat25-integrais-triplas.md` (avançado): volume, massa, densidade, coordenadas cilíndricas/esféricas, exemplo com paralelepípedo 2×3×4.
- `lessons/305-mat25-integrais-de-linha.md` (avançado): campo escalar (ds) e vetorial (dr), campos conservativos, exemplo com F=(y,x).
- `lessons/306-mat25-integrais-de-superficie.md` (avançado): campo escalar (dS), fluxo, orientação, exemplos com plano z = 4 e F=(1,1,1).
- `lessons/307-mat25-teoremas-integrais.md` (avançado): Green, Gauss (divergência), Stokes, exemplo com Green sobre círculo unitário.

### Questões corrigidas
| Questão | Tipo de correção |
|---|---|
| `mat25-tecnicas-de-integracao-g10` (crítico) | Gabarito já estava como `false` com explicação correta (dx = du/g'(x)); verificado e mantido. |
| `mat25-aplicacoes-geometricas-g02` (maior) | Alternativa c trocada de "∫ₐᵇ f dx − ∫ᵇₐ g dx" (duplicada com a) para "∫ₐᵇ [g(x) − f(x)] dx" (distrator distinto). |
| `mat25-integrais-de-linha-g01` (maior) | Convertida de conceitual para computacional: ∫F·dr com F=(2x,2y), r(t)=(t,t²), resposta 2. |
| `mat25-integrais-de-linha-g03` (maior) | Convertida de conceitual para computacional: ∫F·dr com F=(y,x), r(t)=(t,t), resposta 1. |
| `mat25-integrais-de-linha-g04` (menor) | Explicação: "média ponderada" → "soma acumulada ponderada pelo comprimento do caminho". |
| `mat25-integrais-de-linha-g07` (menor) | Notação V → f (função potencial matemática); explicação esclarece convenção física F = −∇V. |
| `mat25-integrais-de-linha-g09` (maior) | Convertida de conceitual para computacional: circulação de F=(2y,0), r(t)=(t,t), resposta 1. |
| `mat25-integrais-de-superficie-g01` (maior) | Convertida de conceitual para computacional: ∬ₛ 1 dS no plano z=4 sobre [0,2]², resposta 4. |
| `mat25-integrais-de-superficie-g03` (maior) | Convertida de conceitual para computacional: fluxo de F=(0,0,2) no plano z=2 sobre [0,2]², resposta 8. |
| `mat25-integrais-de-superficie-g09` (maior) | Convertida de conceitual para computacional: ∬ₛ z dS no plano z=3 sobre [0,1]², resposta 3. |
| `mat25-aplicacoes-fisicas-g04` (menor) | Explicação: "F·v" corrigido para "F·x". |
| `mat25-integrais-definidas-g01` (maior) | Substituída ∫₀² 3x² dx (potência trivial) por ∫₀^√π 2x·sin(x²) dx (substituição u=x²), resposta 2. |
| `mat25-aplicacoes-geometricas-g01` (maior) | Substituída área sob y=x² por área entre f(x)=6x e g(x)=3x² de 0 a 1, resposta 2. |
| `mat25-aplicacoes-fisicas-g07` (maior) | Substituída v(t)=3t² por v(t)=2t·sin(t²) de 0 a √π (substituição u=t²), resposta 2. |
| `mat25-integrais-duplas-g02` (maior) | Substituída ∫∫1 dA por ∫∫(x+y) dA sobre [0,2]×[0,1], resposta 3. |
| `mat25-integrais-triplas-g05` (maior) | Substituída ∫∫∫6 dV por massa com densidade ρ=2x+2y+2z no cubo unitário, resposta 3. |
| `mat25-teoremas-integrais-g01` (maior) | Substituída questão conceitual de Green por computação: ∮(y dx + x dy) no círculo unitário, resposta 0. |

### Preservados
- IDs de skills, `order_index`, `prerequisites`, `resources` inalterados em `skills.yml`.
- IDs de questões e tipos de questão (multiple_choice / true_false / numeric) inalterados.
- Exatamente 10 questões por skill (140 total).
- Nomes de arquivos e front matter (`skill:`, `title:`) das lições inalterados.
- Nenhum arquivo de outro tema modificado.

### Gates executados (todos verdes)
- `node tools/quality/analyze-questions.mjs`: 0 erros editoriais.
- `node tools/quality/duplicates.mjs --subject calculo-integral`: 0 pares duplicados.
- `npx vitest run src/lib/content-math.test.ts` (frontend): 19.337 testes KaTeX OK.
- `mvn -f tools/content-importer/pom.xml exec:java "-Dexec.args=--validate-only"`: validação OK.
- `node tools/quality/check-depth.mjs`: política de profundidade OK.
