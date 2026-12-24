# Revisão — mathematics/matematica-aplicada

- Data: 24/12/2026
- Revisor: agente lote 11
- Status: precisa de correções
- Resumo: As questões (130) são em sua maioria corretas e bem construídas, com um erro crítico de gabarito em otimização-g10 (área máxima 200 m², não 100). A teoria, porém, é integralmente boilerplate: as 13 lições repetem o mesmo template "Conceitos essenciais"/"Fórmulas e propriedades" com quase os mesmos bullets, sem contexto → notação → exemplo passo a passo → erros comuns, e dez lições usam o mesmo exemplo de conversão 72 km/h sem relação com o respectivo skill.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| crítico | skill mat31-otimizacao, questão g10 — `questions/questoes.yml` (linhas 510–518) | Gabarito errado: "40 m de cerca para 3 lados" dá área máxima $x(40-2x)$ com $x=10$, ou seja $10\times20=200$ m², não 100. A própria explicação calcula $x(40-2x)$ e conclui "100 m²", contrazendo a própria fórmula. Verificado numericamente. | Mudar `value: 200` e corrigir a explicação para "máxima em x = 10 → 10 × 20 = 200 m²". |
| maior | Todas as 13 lições — `lessons/101-*.md` … `306-*.md` | Template genérico idêntico entre skills: blocos "Conceitos essenciais" e "Fórmulas e propriedades" com os mesmos bullets (conversão de unidades, $c^Tx$, erro relativo) em todas as lições, independentemente do skill. Nenhuma lição segue contexto → notação → exemplo passo a passo → erros comuns; lições avançadas (simulação, otimização linear/não linear, pesquisa operacional, análise numérica, matemática computacional) não desenvolvem de fato o tópico anunciado. | Reescrever cada lição com teoria específica do skill, exemplo resolvido passo a passo e erros comuns do tópico. |
| maior | Lições 102 (grandezas físicas), 103 (escalas), 202 (otimização), 203 (interpolação), 204 (métodos numéricos), 301, 303, 304, 305, 306 | Exemplo único repetido sem relação com o skill: dez lições terminam com o mesmo "Converta 72 km/h para m/s" (e a 101 também o usa). O exemplo não ilustra nada sobre grandezas, escalas, otimização, interpolação etc. | Trocar por um exemplo resolvido e específico de cada skill (ex.: escala em mapa, interpolação linear com tabela). |
| menor | skill mat31-grandezas-fisicas, questão g09 — `questions/questoes.yml` (linha 194) | Typo no enunciado: "Um dispositivo consume 2 A" (não é português). | Corrigir para "consome". |
| menor | questões de interpolacao (g01, g02, g06, g08, g10), metodos-numericos (g02, g03, g09), otimizacao (g06, g08), unidades (g05, g09) | Redundância: várias questões testam exatamente o mesmo cálculo (interpolação no ponto médio; ponto médio de intervalo; produto máximo com soma fixa; 1 m² em cm²) com só os números trocados. | Variar os contextos/tipos (extrapolação, convergência, área com restrição diferente) ou reduzir a quantidade. |
| menor | unidades g05, grandezas g09, escalas g04/g10 etc. | Dificuldade "hard" em habilidades básicas (order_index 101–103) para cálculos triviais (1 m² = 10000 cm²; R = V/I; 200 ÷ 50). | Rebaixar para easy/medium ou aumentar de fato a exigência. |
| menor | skill mat31-otimizacao-nao-linear, questão g07 — alternativa "7" | Ambiguidade: sob a definição estrita de linearidade (f(0)=0), a constante 7 também seria "não linear"; só no uso otimizador (afim) ela é linear. A alternativa correta única depende da convenção. | Trocar a alternativa "7" por algo inequivocamente linear (ex.: $2x - y$). |
