# Revisão — mathematics/geometria-analitica

- Data: 24/12/2026
- Revisor: agente lote 5
- Status: precisa de correções
- Resumo: As 130 questões tiveram gabaritos recalculados e estão corretas em todas (distâncias, ponto médio, reta, circunferência, cônicas, espaço 3D, produto escalar/vetorial/misto, retas e planos), com distratores plausíveis, LaTeX válido e formato estrutural correto. A teoria é boilerplate: as 13 lições repetem o mesmo bloco, e as lições de ponto médio, inclinação e cônicas têm exemplo calculando distância entre dois pontos; as lições avançadas (301–306) não têm nenhum conteúdo de 3D/vetores e ainda descrevem "par ordenado (x, y)". Uma explicação (cônica g08) enuncia mal a propriedade definidora da elipse.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 13 lições (lessons/101…306, ex.: `204-mat14-conicas.md`, `305-mat14-produto-misto.md`) | Boilerplate idêntico entre skills: mesmo bloco "Conceitos essenciais"/"Fórmulas e propriedades" (distância, ponto médio, reta e circunferência no plano) e, na maioria das lições, o mesmo exemplo (distância entre A(1,2) e B(4,6)). A lição de ponto médio (103), a de inclinação (202) e a de cônicas (204) têm exemplo que calcula DISTÂNCIA — não o tema do skill; 202 não traz inclinação, paralelismo nem perpendicularidade; 204 nada sobre parábola/elipse/hipérbole; as avançadas 301–306 não têm nenhum conteúdo sobre triplo ordenado, vetores, produtos escalar/vetorial/misto nem retas e planos, e ainda afirmam "Cada ponto do plano é representado por um par ordenado (x,y)". | Reescrever cada lição com conteúdo específico do skill e exemplo passo a passo (ex.: produto misto = determinante 3×3 e volume do paralelepípedo), conectando com os pré-requisitos. |
| maior | `mat14-conicas-g08` (questions/questoes.yml) | A explicação "Cada foco soma distâncias constantes às extremidades" não enuncia a propriedade definidora da elipse (a soma das distâncias de qualquer ponto da curva aos dois focos é constante) e, como está, não justifica o gabarito (focos sobre o eixo maior, no interior da curva); a frase é confusa e pode induzir erro conceitual. O gabarito em si está correto. | Substituir a explicação pela propriedade definidora: "para qualquer ponto P da elipse, PF₁ + PF₂ = 2a; os focos são pontos interiores do eixo maior". |
| menor | `102-mat14-distancia-entre-dois-pontos.md`, `201-mat14-equacao-da-reta.md`, `203-mat14-equacao-da-circunferencia.md` (lessons/) | Linhas de fórmula duplicadas no mesmo bloco: distância citada duas vezes em 102; equação da reta duas vezes em 201; equação da circunferência duas vezes em 203. | Remover as duplicatas. |
| menor | `mat14-inclinacao-de-retas-g03`, `-g05`; `mat14-produto-misto-g01`…`g05`; skills `mat14-geometria-analitica-espacial` e `mat14-produto-escalar` (questions/questoes.yml) | Rótulos de dificuldade incoerentes: "hard" em conteúdo trivial (ângulo de y = x; perpendicular a coeficiente 1/3) e 7 questões "hard" em produto misto, várias de aplicação direta (caixa unitária, vetores sobre os eixos); em contrapartida, os skills avançados 301 e 303 não têm nenhuma questão "hard". | Recalibrar os rótulos questão a questão e garantir que skills avançados tenham predominância de medium/hard. |

## Correções aplicadas

### Questões (questions/questoes.yml)

- `mat14-conicas-g08`: explicação substituída pela propriedade definidora da elipse — "para qualquer ponto P da curva, PF₁ + PF₂ = 2a (soma constante); os focos são pontos interiores do eixo maior". Gabarito mantido (alternativa a).
- `mat14-inclinacao-de-retas-g03`: dificuldade `hard` → `easy` (ângulo de y = x com o eixo x é 45°, conteúdo direto).
- `mat14-inclinacao-de-retas-g05`: dificuldade `hard` → `easy` (perpendicular a coeficiente 1/3 resulta em −3, aplicação direta de m₁·m₂ = −1).
- `mat14-produto-misto-g01`: dificuldade `hard` → `medium` (definição de volume do paralelepípedo).
- `mat14-produto-misto-g02`: dificuldade `hard` → `easy` (caixa unitária, valor 1, aplicação direta).
- `mat14-produto-misto-g03`: dificuldade `hard` → `medium` (vetores coplanares iff produto misto zero).
- `mat14-produto-misto-g04`: dificuldade `hard` → `easy` (vetores sobre os eixos, 2×3×4 = 24, aplicação direta).
- `mat14-produto-misto-g05`: dificuldade `hard` → `medium` (invariância sob permuta cíclica).
- `mat14-produto-misto-g06`: mantido `hard` (antissimetria do determinante).
- `mat14-produto-misto-g07`: mantido `hard` (cálculo de produto misto em duas etapas).
- `mat14-geometria-analitica-espacial-g04`: dificuldade `medium` → `hard` (distância 3D com três componentes não nulas distintas, √81 = 9).
- `mat14-produto-escalar-g02`: dificuldade `medium` → `hard` (produto escalar em 3D com três termos).
- `mat14-produto-escalar-g08`: dificuldade `medium` → `hard` (fórmula do ângulo via produto escalar e módulos).

Após recalibração:
- `mat14-inclinacao-de-retas`: easy 4, medium 5, hard 1.
- `mat14-produto-misto`: easy 3, medium 5, hard 2.
- `mat14-geometria-analitica-espacial`: easy 4, medium 5, hard 1.
- `mat14-produto-escalar`: easy 6, medium 2, hard 2.

Todos os ids, tipos de questão e a contagem de exatamente 10 questões por skill foram preservados. Todas as respostas mantidas foram reconfirmadas por cálculo (`node -e`).

### Lições (lessons/) — todas as 13 reescritas

Cada lição foi reescrita com conteúdo específico do skill, seguindo o padrão contexto → notação → exemplo passo a passo → erros comuns, em pt-BR, com LaTeX KaTeX estrito, sem H1 duplicando o título, preservando front matter (`skill:`, `title:`) e nome de arquivo:

1. `101-mat14-sistema-de-coordenadas-cartesianas.md` (básico): par ordenado, abscissa, ordenada, quadrantes; exemplo localizando P(−3, 4).
2. `102-mat14-distancia-entre-dois-pontos.md` (básico): teorema de Pitágoras no plano; exemplo distância entre (1,2) e (4,6) = 5.
3. `103-mat14-ponto-medio.md` (básico): média das coordenadas; exemplo ponto médio de (0,0) a (4,6) = (2,3).
4. `201-mat14-equacao-da-reta.md` (intermediário): forma reduzida y = mx + b; exemplo reta por (0,3) com m = 2.
5. `202-mat14-inclinacao-de-retas.md` (intermediário): coeficiente angular, paralelas (m₁ = m₂), perpendiculares (m₁·m₂ = −1), m = tan θ; exemplo com 2 e −1/2.
6. `203-mat14-equacao-da-circunferencia.md` (intermediário): (x−a)² + (y−b)² = r²; exemplo centro (2,1), raio 3.
7. `204-mat14-conicas.md` (intermediário): parábola y = ax², elipse x²/a² + y²/b² = 1, hipérbole x²/a² − y²/b² = 1; exemplo elipse de semi-eixos 5 e 3.
8. `301-mat14-geometria-analitica-espacial.md` (avançado): triplo ordenado (x,y,z), distância em R³, planos coordenados; exemplo distância origem a (1,2,2) = 3.
9. `302-mat14-vetores-no-plano-e-no-espaco.md` (avançado): módulo, direção, sentido, soma componente a componente; exemplo módulo de (3,4,12) = 13.
10. `303-mat14-produto-escalar.md` (avançado): u·v = soma de produtos, cos θ = (u·v)/(|u||v|), ortogonalidade; exemplo (2,3)·(1,4) = 14.
11. `304-mat14-produto-vetorial.md` (avançado): fórmula de componentes, |u×v| = |u||v|sen θ, anticomutatividade; exemplo i × j = k.
12. `305-mat14-produto-misto.md` (avançado): determinante 3×3, volume do paralelepípedo, coplanaridade; exemplo caixa unitária volume 1.
13. `306-mat14-retas-e-planos-no-espaco.md` (avançado): plano ax + by + cz = d com normal (a,b,c), reta paramétrica e simétricas; exemplo normal (2,3,6).

### Itens não alterados (conforme escopo)

- ids de skills, `order_index`, `prerequisites` e `resources` em `skills.yml` mantidos.
- ids de questões mantidos; nenhum arquivo de outro tema tocado.
- `docs/CONTENT-REVIEW.md` e notas de outros temas não foram modificados.
