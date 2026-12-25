# Revisão — mathematics/calculo-multivariavel

- Data: 24/12/2026
- Revisor: agente lote 9
- Status: precisa de correções
- Resumo: As 120 questões (12 skills × 10) foram recalculadas uma a uma e os gabaritos estão corretos; há porém uma questão com alternativas duplicadas (e^x·y ≡ y·e^x) e uma ambígua (campo radial/que aponta para a origem também são condições suficientes de conservatividade). As 12 lições são boilerplate: bullets e fórmulas idênticos em todos os skills (Lagrange e Hessiana aparecem já nas lições básicas) e 9 delas repetem o mesmo exemplo de derivadas parciais f = x²y + y³ — inclusive em domínio/imagem, limites, plano tangente, Hessiana, campos vetoriais e cálculo vetorial. Sem exemplo passo a passo, erros comuns ou conexão com pré-requisitos.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as lições (lessons/101 a lessons/305, 12 arquivos) | Teoria boilerplate: "Conceitos essenciais" e "Fórmulas e propriedades" idênticos em todos os skills — incluindo gradiente, Lagrange e Hessiana nas lições básicas 101/102 e derivadas parciais/limites; 9 lições (101, 102, 201, 203, 205, 301, 303, 304, 305) usam exatamente o mesmo exemplo f(x,y) = x²y + y³ (derivadas parciais), alheio ao skill (domínio/imagem, limites, plano tangente, máximos, Hessiana, campos vetoriais, cálculo vetorial). Sem exemplo passo a passo, sem erros comuns, sem menção aos pré-requisitos. | Reescrever cada lição com conteúdo específico do skill: contexto → notação → exemplo passo a passo resolvido → erros comuns → ligação com os pré-requisitos declarados. |
| maior | mat26-derivadas-parciais-g07 (questions/questoes.yml, ~linhas 376–387) | Alternativas duplicadas: a "$e^x y$" e c "$y e^x$" são a mesma expressão (e^x·y); dois distratores idênticos. Além disso, o enunciado usa texto simples "e^x·y" e as alternativas misturam LaTeX ($...$) e texto sem math. | Trocar uma das alternativas (ex.: "$e^y$" ou "$xe^y$") e padronizar tudo em LaTeX. |
| maior | mat26-campos-vetoriais-g05 (questions/questoes.yml, ~linhas 1101–1112) | Questão ambígua: "Um campo é CONSERVATIVO quando:" — além de d (definição, gabarito), a alternativa a "é radial" também é condição suficiente de conservatividade (todo campo radial g(r)·r̂ tem potencial G(r) = ∫g dr), e b "aponta sempre para a origem" também o é no caso radial uniforme. Estudante bem preparado pode achar mais de uma alternativa correta. | Reformular o enunciado para "se e somente se" ou trocar a/b por afirmações claramente falsas (ex.: "tem módulo constante", já usada em c, ou "é polinomial"). |
| menor | lessons/204-mat26-gradiente.md (bloco "Fórmulas e propriedades") | Bullet duplicado: "∇f = (f_x, f_y)" aparece duas vezes (uma anotada "aponta para o maior crescimento", outra nua). | Remover a duplicata. |
| menor | lessons/302-mat26-multiplicadores-de-lagrange.md (bullets e exemplo) | Bullet duplicado de ∇f = λ∇g (duas redações); exemplo "Maximizar f = x+y sujeito a x²+y²=1 leva a x = y = ±√2/2" não indica qual sinal maximiza (o máximo está em (+√2/2, +√2/2); o outro ponto é o mínimo) nem o valor máximo (√2). | Remover a duplicata e completar o exemplo: máximo em (√2/2, √2/2) com f = √2. |
| menor | mat26-matriz-hessiana-g02 (questions/questoes.yml, ~linhas 964–972) | Dificuldade "hard" para um cálculo trivial (Hessiana de x²+y², D = 4); o mesmo vale para o conjunto de questões dos skills avançados 301–305, quase todo conceitual ou com contas de uma linha, apesar de o nível declarado ser "avançado". | Rebalancear tags e incluir pelo menos algumas questões computacionais de fato (classificar ponto crítico não trivial, otimização com Lagrange com restrição não linear). |
| menor | mat26-plano-tangente-g06 (questions/questoes.yml, ~linhas 687–693) | Explicação afirma "erro de segunda ordem" para a aproximação linear; o erro garantido pela diferenciabilidade é o(r) (que se anula mais rápido que a distância), e O(r²) só com hipóteses extras (ex.: C²). O gabarito "true" está correto, a justificativa é imprecisa. | Ajustar a explicação: "erro desprezível comparado à distância ao ponto (o(r))". |

## Correções aplicadas

### Lições reescritas (12/12 — todo o tema)
Todas as 12 lições eram boilerplate idêntico (bullets e fórmulas copiados, exemplo f(x,y)=x²y+y³ repetido em 9, sem contexto/notação/erros comuns/pré-requisitos). Reescrevi cada uma com conteúdo específico do skill, seguindo contexto → notação → exemplo passo a passo → erros comuns, profundidade compatível com o nível, LaTeX KaTeX estrito, pt-BR, sem H1 duplicado do título, preservando front matter (`skill:`, `title:`) e nome de arquivo:

- Básico (101–199): `101-mat26-funcoes-de-duas-variaveis.md`, `102-mat26-dominio-e-imagem-multivariaveis.md`.
- Intermediário (201–299): `201-mat26-limites-de-varias-variaveis.md`, `202-mat26-derivadas-parciais.md`, `203-mat26-derivadas-direcionais.md`, `204-mat26-gradiente.md`, `205-mat26-plano-tangente.md`.
- Avançado (301+): `301-mat26-maximos-e-minimos-multivariaveis.md`, `302-mat26-multiplicadores-de-lagrange.md`, `303-mat26-matriz-hessiana.md`, `304-mat26-campos-vetoriais.md`, `305-mat26-calculo-vetorial.md`.

### Questões corrigidas (4/120)
- `mat26-derivadas-parciais-g07`: alternativas duplicadas ($e^x y$ ≡ $y e^x$) e mistura de LaTeX/texto. Troquei a alternativa duplicada por `$e^y$`, padronizei todas em LaTeX. Gabarito d (`$e^x$`) mantido e conferido (f_y de e^x·y = e^x).
- `mat26-campos-vetoriais-g05`: enunciado ambíguo ("é radial" e "aponta sempre para a origem" também são condições suficientes). Reformulado para "se e somente se"; gabarito d (gradiente de potencial) mantido; explicação ajustada.
- `mat26-matriz-hessiana-g02`: dificuldade `hard` para cálculo trivial (D=4). Rebaixada para `easy`. Valor 4 conferido (f_xx=2, f_yy=2, f_xy=0).
- `mat26-plano-tangente-g06`: explicação "erro de segunda ordem" imprecisa. Ajustada para erro $o(\|(h,k)\|)$ (anula mais rápido que a distância); $O(r^2)$ só com hipóteses extras (ex.: $C^2$). Gabarito `true` mantido.

### Pendente
- A nota sugere incluir questões computacionais de fato (classificar ponto crítico não trivial, otimização com Lagrange com restrição não linear) nos skills avançados 301–305. Não acrescentei questões porque a regra exige exatamente 10 questões por skill e não há ids livres; somente rebalancei a dificuldade de g02. Esse item fica pendente por restrição de escopo (10 questões/skill fixo).

### Verificações executadas (verdes)
- `content-math.test.ts` (KaTeX estrito): 19.263 testes OK.
- `analyze-questions.mjs`: 0 erros no tema (skills=12, questoes=120).
- `duplicates.mjs`: 0 pares duplicados.
- `depth-build.mjs --check` e `check-depth.mjs`: OK.
- `content-importer --validate-only`: OK (1845 skills, 18450 questões).
