# Revisão de qualidade do conteúdo

**Última revisão:** 24/12/2026 (criação do processo e do inventário).

Documento de rastreio da revisão de qualidade de **todas** as disciplinas, temas e habilidades do catálogo. O objetivo é garantir, em todo o conteúdo, o mesmo nível das lições já reescritas em `content/mathematics/fundamentos/` (tabuada `106-nat-mul-single-digit`, expressões numéricas `201-nat-expressoes` e números grandes `202-nat-grandes`): teoria que explica para quem está vendo o tema pela primeira vez e questões com respostas e explicações verificadas.

Este documento é a fonte de verdade do processo: status por tema, achados consolidados e registro de progresso. As notas detalhadas de cada revisão ficam em [`content-review/notas/`](content-review/notas/) (um arquivo por tema).

---

## 1. Critérios de qualidade

### 1.1 Teoria (lição)

1. **Explica para iniciante**: apresenta o conceito com contexto, define a notação, resolve exemplos passo a passo e mostra os erros típicos. Nada de presumir conhecimento não explicado antes.
2. **Sem boilerplate genérico**: trechos moldados ("Conceitos essenciais", "Fórmulas e propriedades" copiados entre temas) que não agregam ao skill específico contam como problema.
3. **Nível respeitado**: `order_index` 101–199 (básico), 201–299 (intermediário), 301+ (avançado); a profundidade da lição deve corresponder ao nível.
4. **LaTeX válido**: todo bloco `$...$`/`$$...$$` passa pelo KaTeX estrito (gate `content-math.test.ts`).
5. **Exemplos corretos e completos**: cada exemplo resolvido do início ao fim, com o resultado final explícito.
6. **Conexões**: a lição retoma pré-requisitos declarados e prepara o skill seguinte.

### 1.2 Questões (10 por skill)

1. **Assertividade**: toda resposta é recalculada/conferida. Resposta ou explicação erradas = achado **crítico**.
2. **Explicação**: justifica por que a alternativa correta é correta e, quando fizer sentido, nomeia o erro típico da alternativa errada.
3. **Múltipla escolha**: distratores plausíveis; `common_error` apenas em alternativas erradas; nenhuma alternativa duplicada, vazia ou ambígua; nenhuma alternativa correta por accidentes (ex.: "nenhuma das anteriores" implícita).
4. **Verdadeiro/falso**: afirmação clara, sem dupla negativa ou ambiguidade; o gabarito decorre diretamente da teoria da lição.
5. **Numérica**: enunciado inequívoco; valor compatível com o tipo (`exact_integer` inteiro; decimal só quando pedido); pedido de "responda apenas com o número" quando o tipo exige.
6. **Dificuldade coerente** com o nível do skill (`easy`/`medium`/`hard`).
7. **LaTeX válido** em enunciados, alternativas e explicações.

### 1.3 Consistência

1. `name`/`description` do skill ↔ conteúdo da lição ↔ assunto das questões.
2. Pré-requisitos existem no catálogo e fazem sentido pedagógico.
3. Front matter da lição (`skill:`) bate com o nome do arquivo e com o id do skill; questões apontam para o skill correto.
4. Sem enunciados duplicados no catálogo (gates `duplicates.mjs` e `analyze-questions.mjs`).

## 2. Severidades e status

| Severidade | Significado |
|---|---|
| **crítico** | Resposta, gabarito ou explicação incorretos; LaTeX que quebra; questão sem resposta correta. |
| **maior** | Teoria confusa/genérica/incompleta; enunciado ambíguo; distrator que também está correto; dificuldade fora do nível. |
| **menor** | Typo, formatação, estilo, ordem de alternativas sem impacto no gabarito. |

| Status | Significado |
|---|---|
| ⬜ Não revisado | Ainda sem revisão. |
| 🔄 Em revisão | Agente revisando (lote em andamento). |
| ✅ Revisado | Sem achados (ou apenas menores já aceitos). |
| ⚠️ Achados | Revisado com achados; correção pendente. |
| 🔧 Corrigido | Achados corrigidos e gates reexecutados. |

## 3. Metodologia

1. **Lotes por tema**: temas agrupados em lotes; cada lote é revisado por um agente de revisão (`general`), que lê `skills.yml`, todas as lições e todas as questões do tema.
2. **Notas por tema**: o agente grava `docs/content-review/notas/<disciplina>--<tema>.md` com a tabela de achados (severidade, localização, problema, sugestão).
3. **Consolidação**: esta sessão lê as notas, atualiza os status e o registro abaixo, e planeja a correção.
4. **Correção**: achados críticos e maiores são corrigidos em `content/` (lições reescritas quando necessário, questões ajustadas), mantendo ids, códigos e slugs existentes.
5. **Gates após corrigir**: `node tools/quality/analyze-questions.mjs`, `node tools/quality/duplicates.mjs`, `node tools/content-generator/depth-build.mjs --check`, `node tools/quality/check-depth.mjs`, `mvn -f tools/content-importer/pom.xml exec:java "-Dexec.args=--validate-only"` e `npm --prefix frontend test`.
6. **Ordem**: matemática primeiro (34 temas, 12 lotes); depois as demais disciplinas, na ordem que fizer sentido.

## 4. Lotes de matemática (fase 1)

| Lote | Temas | Status |
|---:|---|---|
| 1 | `fundamentos`, `conjuntos-numericos`, `fracoes` | Concluído: 0 crítico, 33 maiores, 12 menores |
| 2 | `numeros-decimais`, `razao-e-proporcao`, `porcentagem` | Concluído: 1 crítico, 5 maiores, 7 menores |
| 3 | `algebra`, `equacoes`, `inequacoes` | Concluído: 1 crítico, 3 maiores, 11 menores |
| 4 | `sistemas-lineares`, `funcoes`, `geometria-plana` | Concluído: 1 crítico, 8 maiores, 7 menores |
| 5 | `geometria-espacial`, `geometria-analitica`, `trigonometria` | Concluído: 1 crítico, 9 maiores, 14 menores |
| 6 | `sequencias`, `matematica-financeira`, `estatistica` | Concluído: 0 crítico, 5 maiores, 10 menores |
| 7 | `probabilidade`, `analise-combinatoria`, `logica-matematica` | Concluído: 1 crítico, 3 maiores, 7 menores |
| 8 | `teoria-dos-conjuntos`, `matrizes-e-determinantes`, `calculo-diferencial` | Concluído: 1 crítico, 4 maiores, 10 menores |
| 9 | `calculo-integral`, `calculo-multivariavel`, `equacoes-diferenciais` | Concluído: 2 críticos, 7 maiores, 12 menores |
| 10 | `algebra-linear`, `matematica-discreta`, `teoria-dos-numeros` | Concluído: 2 críticos, 5 maiores, 13 menores |
| 11 | `matematica-aplicada`, `analise-matematica`, `topologia` | Concluído: 1 crítico, 5 maiores, 13 menores |
| 12 | `matematica-avancada` | Concluído: 0 crítico, 4 maiores, 9 menores |

## 5. Inventário por disciplina

Legenda de status: ver §2. Contagem de temas/habilidades em 24/12/2026 (149 temas, 1.845 habilidades).

### biology (6 temas)

| Tema | Título | Habilidades | Status | Achados | Atualizado |
|---|---|---:|---|---|---|
| `citologia` | Citologia — estrutura e função da célula | 6 | ⬜ Não revisado | — | — |
| `genetica` | Genética — hereditariedade, DNA e biotecnologia | 6 | ⬜ Não revisado | — | — |
| `evolucao` | Evolução — das ideias evolucionistas à genética de populações | 6 | ⬜ Não revisado | — | — |
| `ecologia` | Ecologia — ecossistemas, populações e ciclos biogeoquímicos | 6 | ⬜ Não revisado | — | — |
| `fisiologia-humana` | Fisiologia humana — sistemas e homeostase | 6 | ⬜ Não revisado | — | — |
| `diversidade-biologica` | Diversidade biológica — vírus, microrganismos, plantas e animais | 6 | ⬜ Não revisado | — | — |

### chemistry (34 temas)

| Tema | Título | Habilidades | Status | Achados | Atualizado |
|---|---|---:|---|---|---|
| `fundamentos` | Fundamentos — matéria, átomos e ligações | 12 | ⬜ Não revisado | — | — |
| `stoichiometria` | Estequiometria — o mol e as proporções das reações | 11 | ⬜ Não revisado | — | — |
| `solucoes` | Soluções — dissolução, solubilidade e concentração | 8 | ⬜ Não revisado | — | — |
| `termoquimica` | Termoquímica — energia nas reações químicas | 7 | ⬜ Não revisado | — | — |
| `cinetica-quimica` | Cinética química — velocidade das reações | 7 | ⬜ Não revisado | — | — |
| `equilibrio-quimico` | Equilíbrio químico — reações reversíveis e deslocamentos | 6 | ⬜ Não revisado | — | — |
| `acidos-bases-sais` | Ácidos, bases e sais — do pH às titulações | 8 | ⬜ Não revisado | — | — |
| `eletroquimica` | Eletroquímica — pilhas, eletrólise e corrosão | 8 | ⬜ Não revisado | — | — |
| `quimica-organica` | Química Orgânica — o carbono e suas funções | 9 | ⬜ Não revisado | — | — |
| `radioatividade` | Radioatividade — núcleos instáveis e suas aplicações | 6 | ⬜ Não revisado | — | — |
| `quimica-ambiental` | Química Ambiental — poluição, resíduos e química verde | 7 | ⬜ Não revisado | — | — |
| `atomistica-periodica` | Atomística e propriedades periódicas | 15 | ⬜ Não revisado | — | — |
| `ligacoes-geometria` | Ligações químicas e geometria molecular | 16 | ⬜ Não revisado | — | — |
| `funcoes-inorganicas` | Funções inorgânicas e nomenclatura | 15 | ⬜ Não revisado | — | — |
| `reacoes-balanceamento` | Reações químicas e balanceamento | 15 | ⬜ Não revisado | — | — |
| `gases-dispersoes` | Gases, dispersões e coloides | 15 | ⬜ Não revisado | — | — |
| `propriedades-coligativas` | Propriedades coligativas | 15 | ⬜ Não revisado | — | — |
| `equilibrio-ionico-tampoes` | Equilíbrio iônico, tampões e titulações | 15 | ⬜ Não revisado | — | — |
| `termoquimica-aplicada` | Termoquímica aplicada e espontaneidade | 15 | ⬜ Não revisado | — | — |
| `cinetica-equilibrio-aplicados` | Cinética e equilíbrio aplicados | 16 | ⬜ Não revisado | — | — |
| `organica-basica` | Química orgânica básica | 15 | ⬜ Não revisado | — | — |
| `quimica-experimental` | Química experimental e cotidiana | 15 | ⬜ Não revisado | — | — |
| `quimica-analitica-quantitativa` | Química analítica quantitativa — métodos clássicos e estatística | 15 | ⬜ Não revisado | — | — |
| `quimica-organica-avancada` | Química orgânica avançada — mecanismos, síntese e retrossíntese | 16 | ⬜ Não revisado | — | — |
| `quimica-inorganica-avancada` | Química inorgânica avançada — coordenação, sólidos e bioinorgânica | 16 | ⬜ Não revisado | — | — |
| `fisico-quimica-termodinamica` | Físico-química I — termodinâmica química e equilíbrio | 16 | ⬜ Não revisado | — | — |
| `fisico-quimica-cinetica` | Físico-química II — cinética química, catálise e dinâmica | 15 | ⬜ Não revisado | — | — |
| `quimica-quantica` | Química quântica — fundamentos, orbitais e métodos computacionais | 16 | ⬜ Não revisado | — | — |
| `quimica-eletroanalitica` | Química eletroanalítica — sensores, voltametria e impedância | 16 | ⬜ Não revisado | — | — |
| `espectroscopia-e-caracterizacao` | Espectroscopia e caracterização de moléculas e materiais | 16 | ⬜ Não revisado | — | — |
| `bioquimica` | Bioquímica — biomoléculas, enzimas e metabolismo | 16 | ⬜ Não revisado | — | — |
| `quimica-de-polimeros-e-materiais` | Química de polímeros e materiais | 15 | ⬜ Não revisado | — | — |
| `quimica-ambiental-avancada` | Química ambiental avançada | 15 | ⬜ Não revisado | — | — |
| `quimica-industrial-e-tecnologica` | Química industrial e tecnológica | 15 | ⬜ Não revisado | — | — |

### history (7 temas)

| Tema | Título | Habilidades | Status | Achados | Atualizado |
|---|---|---:|---|---|---|
| `pre-historia-antiguidade` | Pré-história e Antiguidade — do Paleolítico a Roma | 6 | ⬜ Não revisado | — | — |
| `idade-media` | Idade Média — feudalismo, Igreja, cidades e estados nacionais | 6 | ⬜ Não revisado | — | — |
| `expansao-maritima-absolutismo` | Expansão marítima, Renascimento e Absolutismo | 6 | ⬜ Não revisado | — | — |
| `iluminismo-revolucoes` | Iluminismo, revoluções atlânticas e unificações | 6 | ⬜ Não revisado | — | — |
| `brasil-colonia` | Brasil Colônia — exploração, açúcar, ouro e revoltas | 6 | ⬜ Não revisado | — | — |
| `brasil-imperio` | Brasil Império — independência, regências, Segundo Reinado e crise | 6 | ⬜ Não revisado | — | — |
| `brasil-republica` | Brasil República — da República Velha à Nova República | 6 | ⬜ Não revisado | — | — |

### mathematics (34 temas)

| Tema | Título | Habilidades | Status | Achados | Atualizado |
|---|---|---:|---|---|---|
| `fundamentos` | Fundamentos — números e operações básicas | 16 | ⚠️ Achados (lote 1) | [nota](content-review/notas/math--fundamentos.md) | 24/12/2026 |
| `conjuntos-numericos` | Conjuntos numéricos — classificação e propriedades dos números | 8 | ⚠️ Achados (lote 1) | [nota](content-review/notas/math--conjuntos-numericos.md) | 24/12/2026 |
| `fracoes` | Frações — representação e operações fracionárias | 11 | ⚠️ Achados (lote 1) | [nota](content-review/notas/math--fracoes.md) | 24/12/2026 |
| `numeros-decimais` | Números decimais — representação e operações | 8 | ⚠️ Achados (lote 2) | [nota](content-review/notas/math--numeros-decimais.md) | 24/12/2026 |
| `razao-e-proporcao` | Razão e proporção — relações entre grandezas | 10 | ⚠️ Achados (lote 2) | [nota](content-review/notas/math--razao-e-proporcao.md) | 24/12/2026 |
| `porcentagem` | Porcentagem — cálculos percentuais e aplicações | 10 | ⚠️ Achados (lote 2) | [nota](content-review/notas/math--porcentagem.md) | 24/12/2026 |
| `algebra` | Álgebra — expressões e estruturas algébricas | 13 | ⚠️ Achados (lote 3) | [nota](content-review/notas/math--algebra.md) | 24/12/2026 |
| `equacoes` | Equações — resolução de incógnitas | 13 | ⚠️ Achados (lote 3) | [nota](content-review/notas/math--equacoes.md) | 24/12/2026 |
| `inequacoes` | Inequações — desigualdades matemáticas | 8 | ⚠️ Achados (lote 3) | [nota](content-review/notas/math--inequacoes.md) | 24/12/2026 |
| `sistemas-lineares` | Sistemas lineares — múltiplas equações e incógnitas | 11 | ⚠️ Achados (lote 4) | [nota](content-review/notas/math--sistemas-lineares.md) | 24/12/2026 |
| `funcoes` | Funções — relações entre variáveis | 18 | ⚠️ Achados (lote 4) | [nota](content-review/notas/math--funcoes.md) | 24/12/2026 |
| `geometria-plana` | Geometria plana — figuras e propriedades bidimensionais | 21 | ⚠️ Achados (lote 4) | [nota](content-review/notas/math--geometria-plana.md) | 24/12/2026 |
| `geometria-espacial` | Geometria espacial — sólidos e figuras tridimensionais | 10 | ⚠️ Achados (lote 5) | [nota](content-review/notas/math--geometria-espacial.md) | 24/12/2026 |
| `geometria-analitica` | Geometria analítica — geometria utilizando álgebra | 13 | ⚠️ Achados (lote 5) | [nota](content-review/notas/math--geometria-analitica.md) | 24/12/2026 |
| `trigonometria` | Trigonometria — relações entre ângulos e medidas | 12 | ⚠️ Achados (lote 5) | [nota](content-review/notas/math--trigonometria.md) | 24/12/2026 |
| `sequencias` | Sequências — padrões e progressões numéricas | 9 | ⚠️ Achados (lote 6) | [nota](content-review/notas/math--sequencias.md) | 24/12/2026 |
| `matematica-financeira` | Matemática financeira — dinheiro, juros e investimentos | 14 | ⚠️ Achados (lote 6) | [nota](content-review/notas/math--matematica-financeira.md) | 24/12/2026 |
| `estatistica` | Estatística — análise e interpretação de dados | 20 | ⚠️ Achados (lote 6) | [nota](content-review/notas/math--estatistica.md) | 24/12/2026 |
| `probabilidade` | Probabilidade — análise de eventos aleatórios | 16 | ⚠️ Achados (lote 7) | [nota](content-review/notas/math--probabilidade.md) | 24/12/2026 |
| `analise-combinatoria` | Análise combinatória — contagem e possibilidades | 12 | ⚠️ Achados (lote 7) | [nota](content-review/notas/math--analise-combinatoria.md) | 24/12/2026 |
| `logica-matematica` | Lógica matemática — raciocínio e estruturas lógicas | 13 | ⚠️ Achados (lote 7) | [nota](content-review/notas/math--logica-matematica.md) | 24/12/2026 |
| `teoria-dos-conjuntos` | Teoria dos conjuntos — agrupamentos e relações matemáticas | 13 | ⚠️ Achados (lote 8) | [nota](content-review/notas/math--teoria-dos-conjuntos.md) | 24/12/2026 |
| `matrizes-e-determinantes` | Matrizes e determinantes — estruturas numéricas organizadas | 13 | ⚠️ Achados (lote 8) | [nota](content-review/notas/math--matrizes-e-determinantes.md) | 24/12/2026 |
| `calculo-diferencial` | Cálculo diferencial — derivadas e taxas de variação | 15 | ⚠️ Achados (lote 8) | [nota](content-review/notas/math--calculo-diferencial.md) | 24/12/2026 |
| `calculo-integral` | Cálculo integral — integrais e acumulação | 14 | ⚠️ Achados (lote 9) | [nota](content-review/notas/math--calculo-integral.md) | 24/12/2026 |
| `calculo-multivariavel` | Cálculo multivariável — funções de várias variáveis | 12 | ⚠️ Achados (lote 9) | [nota](content-review/notas/math--calculo-multivariavel.md) | 24/12/2026 |
| `equacoes-diferenciais` | Equações diferenciais — modelagem de fenômenos dinâmicos | 13 | ⚠️ Achados (lote 9) | [nota](content-review/notas/math--equacoes-diferenciais.md) | 24/12/2026 |
| `algebra-linear` | Álgebra linear — espaços vetoriais e transformações | 13 | ⚠️ Achados (lote 10) | [nota](content-review/notas/math--algebra-linear.md) | 24/12/2026 |
| `matematica-discreta` | Matemática discreta — estruturas matemáticas finitas | 13 | ⚠️ Achados (lote 10) | [nota](content-review/notas/math--matematica-discreta.md) | 24/12/2026 |
| `teoria-dos-numeros` | Teoria dos números — propriedades profundas dos inteiros | 12 | ⚠️ Achados (lote 10) | [nota](content-review/notas/math--teoria-dos-numeros.md) | 24/12/2026 |
| `matematica-aplicada` | Matemática aplicada — utilização da matemática em problemas reais | 13 | ⚠️ Achados (lote 11) | [nota](content-review/notas/math--matematica-aplicada.md) | 24/12/2026 |
| `analise-matematica` | Análise matemática — fundamentos rigorosos do cálculo | 13 | ⚠️ Achados (lote 11) | [nota](content-review/notas/math--analise-matematica.md) | 24/12/2026 |
| `topologia` | Topologia — propriedades dos espaços matemáticos | 10 | ⚠️ Achados (lote 11) | [nota](content-review/notas/math--topologia.md) | 24/12/2026 |
| `matematica-avancada` | Matemática avançada e áreas especializadas | 14 | ⚠️ Achados (lote 12) | [nota](content-review/notas/math--matematica-avancada.md) | 24/12/2026 |

### physics (34 temas)

| Tema | Título | Habilidades | Status | Achados | Atualizado |
|---|---|---:|---|---|---|
| `fundamentos` | Fundamentos — grandezas, movimento e forças | 12 | ⬜ Não revisado | — | — |
| `circular-e-gravitacao` | Movimento circular e gravitação — órbitas e forças centrípetas | 10 | ⬜ Não revisado | — | — |
| `estatica` | Estática — equilíbrio de corpos, alavancas e máquinas simples | 10 | ⬜ Não revisado | — | — |
| `oscilacoes` | Oscilações — movimento periódico, MHS e ressonância | 9 | ⬜ Não revisado | — | — |
| `ondas-e-som` | Ondas e som — propagação, interferência e acústica | 10 | ⬜ Não revisado | — | — |
| `optica` | Óptica — luz, imagens, cores e instrumentos | 10 | ⬜ Não revisado | — | — |
| `eletricidade` | Eletricidade — cargas, corrente, resistência e circuitos | 10 | ⬜ Não revisado | — | — |
| `eletromagnetismo` | Eletromagnetismo — ímãs, indução e energia elétrica | 8 | ⬜ Não revisado | — | — |
| `termodinamica` | Termodinâmica — gases, trabalho, energia e entropia | 8 | ⬜ Não revisado | — | — |
| `fisica-moderna` | Física moderna — relatividade, quanta e universo | 8 | ⬜ Não revisado | — | — |
| `cinematica-vetorial-e-lancamentos` | Cinemática vetorial e lançamentos | 14 | ⬜ Não revisado | — | — |
| `dinamica-atrito-e-planos` | Dinâmica, atrito e planos inclinados | 14 | ⬜ Não revisado | — | — |
| `energia-potencia-e-colisoes` | Energia, potência e colisões | 14 | ⬜ Não revisado | — | — |
| `hidrostatica-e-hidrodinamica` | Hidrostática e hidrodinâmica | 14 | ⬜ Não revisado | — | — |
| `termologia-dilatacao-e-calorimetria` | Termologia, dilatação e calorimetria | 14 | ⬜ Não revisado | — | — |
| `gases-e-transformacoes` | Gases e transformações | 14 | ⬜ Não revisado | — | — |
| `eletrodinamica-e-circuitos` | Eletrodinâmica e circuitos | 15 | ⬜ Não revisado | — | — |
| `magnetismo-e-inducao-aplicada` | Magnetismo e indução aplicados | 15 | ⬜ Não revisado | — | — |
| `ondas-acustica` | Ondas, som e acústica | 14 | ⬜ Não revisado | — | — |
| `optica-instrumentos` | Óptica geométrica e instrumentos | 14 | ⬜ Não revisado | — | — |
| `fisica-termica-cotidiano` | Física térmica no cotidiano | 14 | ⬜ Não revisado | — | — |
| `astronomia-e-ceu` | Astronomia e fenômenos do céu | 14 | ⬜ Não revisado | — | — |
| `mecanica-analitica` | Mecânica analítica — Lagrange, Hamilton e Noether | 15 | ⬜ Não revisado | — | — |
| `corpos-rigidos-e-referenciais` | Dinâmica de corpos rígidos e referenciais não inerciais | 15 | ⬜ Não revisado | — | — |
| `mecanica-dos-fluidos` | Mecânica dos fluidos | 15 | ⬜ Não revisado | — | — |
| `termodinamica-avancada` | Termodinâmica avançada | 15 | ⬜ Não revisado | — | — |
| `fisica-estatistica` | Física estatística | 15 | ⬜ Não revisado | — | — |
| `eletromagnetismo-classico` | Eletromagnetismo clássico | 15 | ⬜ Não revisado | — | — |
| `ondas-e-optica-fisica` | Ondas e óptica física | 15 | ⬜ Não revisado | — | — |
| `relatividade-e-cosmologia` | Relatividade especial, geral e cosmologia | 15 | ⬜ Não revisado | — | — |
| `mecanica-quantica` | Mecânica quântica | 15 | ⬜ Não revisado | — | — |
| `fisica-atomica-e-molecular` | Física atômica e molecular | 15 | ⬜ Não revisado | — | — |
| `fisica-nuclear-e-particulas` | Física nuclear e de partículas | 15 | ⬜ Não revisado | — | — |
| `materia-condensada-e-topicos-modernos` | Matéria condensada e tópicos modernos | 15 | ⬜ Não revisado | — | — |

### portuguese (34 temas)

| Tema | Título | Habilidades | Status | Achados | Atualizado |
|---|---|---:|---|---|---|
| `fundamentos` | Fundamentos — linguagem, leitura e gramática essencial | 12 | ⬜ Não revisado | — | — |
| `sintaxe-composta` | Sintaxe do período composto — orações coordenadas e subordinadas | 10 | ⬜ Não revisado | — | — |
| `semantica` | Semântica — sentido e interpretação | 8 | ⬜ Não revisado | — | — |
| `tipos-e-generos-textuais` | Tipos e gêneros textuais — formas de escrever | 9 | ⬜ Não revisado | — | — |
| `teoria-literaria` | Teoria Literária — conceitos da literatura | 7 | ⬜ Não revisado | — | — |
| `literatura-classica` | Literatura Clássica — do colonial a Machado de Assis | 9 | ⬜ Não revisado | — | — |
| `literatura-moderna` | Literatura Moderna — do Modernismo à contemporaneidade | 7 | ⬜ Não revisado | — | — |
| `metrica-e-versificacao` | Métrica e Versificação — a música do verso | 6 | ⬜ Não revisado | — | — |
| `fonetica-e-fonologia` | Fonética e fonologia | 14 | ⬜ Não revisado | — | — |
| `morfologia-classes-variaveis` | Morfologia — classes variáveis | 14 | ⬜ Não revisado | — | — |
| `morfologia-classes-invariaveis-e-formacao` | Morfologia — classes invariáveis e formação de palavras | 14 | ⬜ Não revisado | — | — |
| `verbos-tempos-modos-vozes` | Verbos — tempos, modos e vozes | 14 | ⬜ Não revisado | — | — |
| `concordancia-e-regencia` | Concordância e regência | 14 | ⬜ Não revisado | — | — |
| `sintaxe-periodo-simples` | Sintaxe do período simples | 14 | ⬜ Não revisado | — | — |
| `figuras-de-linguagem-e-estilo` | Figuras de linguagem e estilo | 14 | ⬜ Não revisado | — | — |
| `producao-textual-e-redacao` | Produção textual e redação | 14 | ⬜ Não revisado | — | — |
| `leitura-e-interpretacao` | Leitura e interpretação de textos | 14 | ⬜ Não revisado | — | — |
| `semantica-e-pragmatica` | Semântica e pragmática | 14 | ⬜ Não revisado | — | — |
| `literaturas-africanas-e-diasporicas` | Literaturas africanas e diaspóricas em língua portuguesa | 14 | ⬜ Não revisado | — | — |
| `literatura-portuguesa` | Literatura portuguesa | 14 | ⬜ Não revisado | — | — |
| `generos-e-movimentos-literarios` | Gêneros e movimentos literários | 14 | ⬜ Não revisado | — | — |
| `linguistica-geral` | Linguística geral — do estruturalismo ao funcionalismo | 15 | ⬜ Não revisado | — | — |
| `fonologia-avancada` | Fonologia avançada — fonemas, traços, sílaba e modelos teóricos | 15 | ⬜ Não revisado | — | — |
| `morfologia-avancada` | Morfologia avançada — estrutura da palavra e modelos teóricos | 15 | ⬜ Não revisado | — | — |
| `sintaxe-avancada` | Sintaxe avançada — constituição, movimento e modelos formais | 15 | ⬜ Não revisado | — | — |
| `semantica-formal-cognitiva` | Semântica formal e cognitiva — sentido, referência e significado | 15 | ⬜ Não revisado | — | — |
| `pragmatica-discurso` | Pragmática e análise do discurso — uso, contexto e interação | 15 | ⬜ Não revisado | — | — |
| `psicolinguistica-aquisicao` | Psicolinguística e aquisição da linguagem | 15 | ⬜ Não revisado | — | — |
| `sociolinguistica-variacao` | Sociolinguística e variação — língua, sociedade e mudança | 15 | ⬜ Não revisado | — | — |
| `estilistica-retorica` | Estilística e retórica — expressão, figura e efeito de sentido | 15 | ⬜ Não revisado | — | — |
| `teoria-literatura-critica` | Teoria da literatura e crítica contemporânea | 15 | ⬜ Não revisado | — | — |
| `literatura-brasileira-avancada` | Literatura brasileira avançada — períodos, autores e análise | 15 | ⬜ Não revisado | — | — |
| `literaturas-comparadas-traducao` | Literaturas comparadas e tradução | 15 | ⬜ Não revisado | — | — |
| `critica-textual-filologia` | Crítica textual, filologia e história do livro | 15 | ⬜ Não revisado | — | — |

## 6. Registro de progresso

- **24/12/2026** — **fase 2b de matemática CONCLUÍDA (34/34 temas)**. Todas as lições boilerplate dos 34 temas de matemática foram reescritas no padrão das referências (contexto → notação → exemplo passo a passo → erros comuns, conteúdo específico do skill, profundidade por nível), e todos os achados de questões (críticos, maiores e menores) foram corrigidos com verificação individual (recálculo numérico via node, contraexemplos, números de Carmichael, gabaritos invertidos). Nenhum tema de matemática deixa achado pendente. Working tree limpo (último commit `219beb0`, `teoria-dos-numeros`). Push pendente de autorização explícita do usuário.
- **24/12/2026** — lote 1 retornou: `fundamentos`, `conjuntos-numericos` e `fracoes` com achados (350 questões conferidas; nenhum crítico). Maiores: boilerplate nas 35 lições; `common_error` incorretos em MDC/MMC; skills avançados testados fora do tópico. Corrigido na fase 2b (commit `f10c42b`).
- **24/12/2026** — lote 4 retornou: `sistemas-lineares`, `funcoes` e `geometria-plana` com achados (500 questões recalculadas). Crítico: `mat10-sistemas-de-duas-equacoes-g10` — explicação contradiz o gabarito. Maiores: LaTeX corrompido em `mat11-funcoes-hiperbolicas-g07`; questões exigindo derivada (funções) e fórmulas não ensinadas (geometria plana). Correção pendente.
- **24/12/2026** — lote 9 retornou: `calculo-integral`, `calculo-multivariavel` e `equacoes-diferenciais` com achados (390 questões recalculadas). Críticos: `mat25-tecnicas-de-integracao-g10` (afirmação falsa marcada Verdadeira, explicação se contradiz) e `mat27-equacoes-diferenciais-parciais-g10` (enunciado diz "EDO" onde deveria dizer "EDP"). Correção pendente.
- **24/12/2026** — **fase 2a (críticos) concluída**: os 11 achados críticos corrigidos em `content/` com verificação individual (recálculo numérico via node para otimização, primos e Carmichael; contraexemplos conferidos à mão para os demais). Gates reexecutados após a correção: `analyze-questions` 0 erros, `duplicates` 0 pares, `depth-build --check` OK, `content-math.test` 12.822 testes OK e importador `--validate-only` OK. Achados maiores/menores seguem pendentes (fase 2b).
- **24/12/2026** — **fase 2b, onda 1 concluída** (commit `f10c42b`, 84 arquivos): 8 temas de matemática com lições boilerplate reescritas no padrão das referências (contexto → notação → exemplo passo a passo → erros comuns, conteúdo específico do skill, front matter/ids/nomes preservados) e questões dos achados maiores/menores corrigidas (dificuldades reequilibradas, distratores inválidos removidos, `common_error` factuais corrigidos, enunciados ambíguos/duplicados ajustados). Temas: `porcentagem` (commit `12913cf`), `fundamentos`, `conjuntos-numericos`, `fracoes`, `numeros-decimais`, `razao-e-proporcao`, `algebra`, `equacoes`. Gates verdes: `analyze-questions` 0 erros, `content-math.test` 16.323 testes OK, `depth-build --check` OK, importador `--validate-only` OK. Restam 26 temas de matemática (lotes 3 parcialmente `inequacoes`, 4, 5, 6, 7, 8, 9, 10, 11, 12) a entrarem nas próximas ondas.
- **24/12/2026** — **fase 1 concluída: 12/12 lotes de matemática consolidados** (34 temas, 434 skills, 4.340 questões conferidas uma a uma pelos agentes). Total de achados: 11 críticos, 91 maiores, 125 menores. Iniciando fase de correção (críticos primeiro).
- **24/12/2026** — lote 5 retornou: `geometria-espacial`, `geometria-analitica` e `trigonometria` com achados (350 questões recalculadas). Crítico: `mat15-relacoes-trigonometricas-g03` com explicação falsa ("simetria em torno do eixo x" para função par). Maiores: `unidades-g03` com duas alternativas corretas (400 gons); questões do skill 102 de geometria espacial exigem Euler (só ensinado no 204); boilerplate nas 33 lições. Correção pendente.
- **24/12/2026** — lote 3 retornou: `algebra`, `equacoes` e `inequacoes` com achados (340 questões recalculadas). Crítico: `mat08-equacoes-biquadradas-g08` marca Verdadeira afirmação falsa no caso-limite $y=0$ (contraexemplo $x^4+x^2=0$). Maiores: boilerplate nas 34 lições; lições de inequações sem as regras do próprio tópico. Correção pendente.
- **24/12/2026** — lote 6 retornou: `sequencias`, `matematica-financeira` e `estatistica` com achados (430 questões verificadas; nenhum crítico). Maiores: boilerplate nas 43 lições; enunciados de taxa/TIR sem unidade explícita e V/F de juros compostos falsa para n=1 em `matematica-financeira`. Correção pendente.
- **24/12/2026** — lote 11 retornou: `matematica-aplicada`, `analise-matematica` e `topologia` com achados (360 questões conferidas). Crítico: `mat31-otimizacao-g10` com gabarito errado (área máxima é 200 m², não 100; a própria explicação se contradiz). Maiores: boilerplate nas 33 lições; `mat33-homeomorfismos-g10` ambígua. Correção pendente.
- **24/12/2026** — lote 8 retornou: `teoria-dos-conjuntos`, `matrizes-e-determinantes` e `calculo-diferencial` com achados (410 questões conferidas). Crítico: `mat23-matriz-transposta-g01` explica a transposta de forma incorreta (gabarito certo, regra ensinada trocada). Maiores: boilerplate nas 41 lições; skill avançado de relações sem reflexividade/simetria/transitividade. Correção pendente.
- **24/12/2026** — lote 10 retornou: `algebra-linear`, `matematica-discreta` e `teoria-dos-numeros` com achados (390 questões recalculadas). Críticos: `fermat-g05` lista 341 e 645 como números de Carmichael (não são) e `distribuicao-g09` chama de primos os compostos (n+1)!+2 … (n+1)!+(n+1). Maiores: boilerplate nas 38 lições; distrator que também torna a afirmação verdadeira em `dependencia-g01` e `diagonalizacao-g01`. Correção pendente.
- **24/12/2026** — lote 12 retornou: `matematica-avancada` com achados (140 questões recalculadas e corretas; 14 lições boilerplate idênticas; 2 enunciados com falha de formulação: `geometria-diferencial-g05` truncado e `aneis-e-corpos-g08` dependente de convenção). Correção pendente.
- **24/12/2026** — lote 2 retornou: `numeros-decimais`, `razao-e-proporcao` e `porcentagem` com achados (280 questões recalculadas). Crítico: `mat04-comparacao-g04` (gabarito "Depende do contexto" não responde ao enunciado "0,6 ___ 6"). Maiores: boilerplate nas 28 lições; fórmula de proporcionalidade inversa incorreta em `razao-e-proporcao`; enunciados V/F com dupla leitura e questões repetidas em `porcentagem`. Correção pendente.
- **24/12/2026** — lote 7 retornou: `probabilidade`, `analise-combinatoria` e `logica-matematica` com achados (questões verificadas e corretas nos três temas, exceto o crítico abaixo; teoria boilerplate genérica nos 41 skills). Crítico: `mat21-leis-de-de-morgan-g10` com gabarito incorreto (dual de $p \lor \neg p$ é $p \land \neg p$, contradição; afirmação marcada Verdadeira). Correção pendente.
- **24/12/2026** — criado este documento e o inventário completo (149 temas). Lote fase 1 de matemática disparado: 12 agentes revisando 34 temas. Push das correções anteriores (`53776d4`).
- **24/12/2026** — lição `202-nat-grandes` reescrita como referência de nível (teoria completa + exemplos verificados).
- **21–23/12/2026** — lições de referência reescritas: `106-nat-mul-single-digit` (tabela de tabuadas), `201-nat-expressoes` (agrupamentos e ordem das operações).
