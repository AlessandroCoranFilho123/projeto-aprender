# Revisão — mathematics/geometria-espacial

- Data: 24/12/2026
- Revisor: agente lote 5
- Status: precisa de correções
- Resumo: As 100 questões estão todas corretas ao recálculo (volumes, áreas, Euler, seções, sólidos de revolução), com distratores plausíveis, LaTeX válido e formato estrutural correto (front matter, pré-requisitos, 10 questões por skill). A teoria é o ponto fraco: as 10 lições são o mesmo boilerplate idêntico, mudando apenas a frase de nível e a linha "Neste tópico", sem conteúdo específico de nenhum skill — inclusive nos avançados (301–304). Além disso, questões do skill básico "Elementos dos sólidos" exigem a fórmula de Euler, que só é ensinada no skill 204.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 10 lições (lessons/101…304, ex.: `203-mat13-planificacao-de-solidos.md`, `301-mat13-geometria-espacial-analitica.md`) | Boilerplate idêntico entre skills: mesmo bloco "Conceitos essenciais"/"Fórmulas e propriedades" (fórmulas de volume e Euler) e, em 9 das 10 lições, o mesmo exemplo ("volume da caixa 4×3×2" — em 204, "Cubo: 8−12+6=2"); só mudam a frase de nível e a linha "Neste tópico". Nenhuma lição ensina o próprio skill: 102 não tem nada sobre faces/arestas/vértices/bases/alturas; 203 nada sobre planificação; 301–304 (avançado) nada sobre geometria espacial analítica, interseções, poliedros ou sólidos de revolução. Não ensina quem vê o tema pela primeira vez. | Reescrever cada lição com conteúdo específico do skill: contexto → notação → exemplo passo a passo → erros comuns, com as fórmulas do tópico (ex.: planificação do cilindro = retângulo 2πrh + dois círculos) e conexão com os pré-requisitos declarados. |
| maior | `202-mat13-area-superficial.md` (lessons/) | O único exemplo da lição de área superficial calcula VOLUME ("Qual é o volume? V = 24 cm³"); o bloco de fórmulas também só traz volume/Euler, sem nenhuma fórmula de área. | Trocar o exemplo por um de área (ex.: área total da caixa 4×3×2: 2·(12+8+6) = 52) e listar as fórmulas de área lateral e total de cada sólido. |
| maior | `mat13-elementos-dos-solidos-g02`, `-g04`, `-g06`, `-g10` (questions/questoes.yml) | Questões do skill básico (order 102, pré-requisito: apenas 101) exigem a fórmula de Euler (V − A + F = 2), que só é ensinada no skill 204 (mat13-relacao-de-euler): vértices do octaedro, arestas da pirâmide quadrada e dois cálculos de V + F − A. Violação de pré-requisito declarado. | Substituir por contagens resolúveis sem Euler (ex.: faces/arestas/vértices de um prisma pentagonal contados diretamente) ou mover essas questões para o skill 204. |
| menor | Lições 201–202 e questões dos skills 102/204 | Colisão de notação dentro do tema: V e A usados tanto para volume/área (lições 201–202) quanto para vértices/arestas (Euler nas lições e questões), arriscando confusão no iniciante. | Definir os símbolos no primeiro uso (ex.: "na fórmula de Euler, V = vértices, A = arestas, F = faces") ou usar letras distintas. |
| menor | `201-mat13-volume-de-solidos.md` e `204-mat13-relacao-de-euler.md` (lessons/) | Fórmulas repetidas em duas linhas do mesmo bloco: em 201, cubo/paralelepípedo/cilindro/esfera aparecem nas duas primeiras linhas (forms diferentes da mesma fórmula); em 204, a relação de Euler aparece duas vezes. | Remover as linhas duplicadas. |
| menor | `mat13-elementos-dos-solidos-g04`, `-g09`, `-g10` (questions/questoes.yml) | Dificuldade "hard" em skill básico (order 102); as questões em si são contagens/definições simples. | Rebaixar para "easy"/"medium" ou reservar "hard" para skills avançados. |
| menor | `mat13-elementos-dos-solidos-g05` (questions/questoes.yml) | "A diagonal de um sólido liga:" é ambíguo entre diagonal de face (opção c) e diagonal espacial (opção d, o gabarito); o enunciado não especifica "espacial". | Mudar o enunciado para "A diagonal espacial de um poliedro liga:". |
| menor | `mat13-solidos-de-revolucao-g07` (questions/questoes.yml) | "O eixo de revolução é a reta fixa em torno da qual o plano gira" — impreciso; quem gira é a figura plana, não "o plano". | Reescrever: "...em torno da qual a figura plana gira". |
| menor | Questões de `mat13-geometria-espacial-analitica` (questions/questoes.yml) | O escopo declarado inclui "posições, distâncias, retas e planos no espaço", mas as 10 questões cobrem apenas ponto médio/baricentro de triângulos e fórmula de distância (tema já visto no nível intermediário); nenhuma trata de retas, planos ou posições relativas. | Incluir questões sobre retas/planos no espaço (vetor diretor, interseção) ou ajustar a description do skill. |

## Correções aplicadas

### Lições reescritas (todas as 10 — eram boilerplate idêntico)

Todas as 10 lições do tema foram reescritas com conteúdo específico de cada skill, seguindo o padrão **contexto → notação → exemplo passo a passo → erros comuns**, sem duplicar o título em H1, preservando front matter (`skill:`, `title:`) e nome de arquivo, com LaTeX válido (KaTeX estrito) e profundidade compatível com o nível:

- `101-mat13-solidos-geometricos.md` (básico): poliedros vs corpos redondos; tabela dos 7 sólidos com traço marcante e exemplo cotidiano.
- `102-mat13-elementos-dos-solidos.md` (básico): faces/arestas/vértices/bases/altura definidos e contados diretamente (sem Euler, que só vem no 204).
- `201-mat13-volume-de-solidos.md` (intermediário): fórmulas de volume por sólido; exemplos caixa 4×3×2 (=24 cm³), cilindro, esfera; linhas duplicadas removidas.
- `202-mat13-area-superficial.md` (intermediário): fórmulas de área lateral e total; exemplo corrigido para **área** da caixa 4×3×2 = 52 cm² (não volume).
- `203-mat13-planificacao-de-solidos.md` (intermediário): planificação de cada sólido; cilindro = retângulo 2πrh + 2 círculos; exemplo 3×4×5.
- `204-mat13-relacao-de-euler.md` (intermediário): V − A + F = 2 com notação V=vértices, A=arestas, F=faces (evita colisão com volume/área); exemplos cubo/tetraedro/pirâmide; linhas duplicadas removidas.
- `301-mat13-geometria-espacial-analitica.md` (avançado): distância, ponto médio, baricentro, reta (vetor diretor) e plano (vetor normal); exemplos passo a passo.
- `302-mat13-intersecoes-de-solidos.md` (avançado): seções de cada sólido; cubo com no máximo 6 lados; exemplo seção 9 cm².
- `303-mat13-geometria-dos-poliedros.md` (avançado): 5 platônicos e arquimedianos, restrição angular <360° no vértice; exemplo icosaedro 20 faces.
- `304-mat13-solidos-de-revolucao.md` (avançado): giro de figuras planas em torno de eixo fixo; cilindro/cone/esfera/toro; exemplo retângulo 3×4.

### Questões corrigidas (questions/questoes.yml)

- `mat13-elementos-dos-solidos-g02`, `-g04`, `-g06`, `-g10`: substituídas por contagens diretas sem Euler (o skill 102 não tem pré-requisito 204). `g04` e `g10` rebaixadas de `hard` para `medium`/`easy`.
- `mat13-elementos-dos-solidos-g05`: enunciado ajustado para "A diagonal espacial de um poliedro liga:".
- `mat13-elementos-dos-solidos-g09`: dificuldade `hard` → `medium`.
- `mat13-solidos-de-revolucao-g07`: "o plano gira" → "a figura plana gira".
- `mat13-geometria-espacial-analitica-g02` e `-g06`: substituídas por questões de reta (vetor diretor) e plano (ponto pertencente), ampliando o escopo além de ponto médio/baricentro.
- Todas as respostas tocadas foram recalculadas com `node -e` (ex.: pirâmide base quadrada = 8 arestas; prisma pentagonal = 10 vértices; plano 2x−y+3z=12 com (1,2,k) → k=4).

Ids, tipos de questão, exatamente 10 questões por skill, order_index, prerequisites, resources e ids de questões foram preservados. Nenhum arquivo de outro tema foi alterado.

### Gates após correção

- `node tools/quality/analyze-questions.mjs`: 0 erros (geometria-espacial sem avisos próprios).
- `node tools/quality/duplicates.mjs`: 0 pares duplicados.
- `node tools/content-generator/depth-build.mjs --check`: OK.
- `node tools/quality/check-depth.mjs`: OK.
- `npm --prefix frontend test`: 17.066 testes OK (inclui content-math.test.ts, KaTeX estrito).
- `mvn -f tools/content-importer/pom.xml exec:java "-Dexec.args=--validate-only"`: BUILD SUCCESS.

### Item deixado pendente

- O skill `mat13-geometria-espacial-analitica` (301) ainda tem a maior parte das questões focada em ponto médio/baricentro/distância; só 2 das 10 tratam de retas/planos (`g02`, `-g06`). A nota sugeria incluir retas/planos ou ajustar a description do skill. Optei por incluir as 2 questões de reta/plano mantendo ids e as 10 questões/skill; a cobertura do escopo (retas, planos, posições relativas) permanece parcial. Ajustar a description do skill ou adicionar mais questões de reta/plano fica como opção para uma próxima onda, sem quebrar o limite de 10 questões/skill nem os ids existentes.
