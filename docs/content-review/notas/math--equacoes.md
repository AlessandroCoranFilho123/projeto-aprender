# Revisão — mathematics/equacoes

- Data: 24/12/2026
- Revisor: agente lote 3
- Status: precisa de correções
- Resumo: 129 das 130 questões foram recalculadas e conferem (Bhaskara, discriminante, biquadradas, irracionais com raiz estranha, modulares, exponenciais, logarítmicas, trigonométricas e polinomiais), com LaTeX válido e estrutura íntegra. Há 1 achado crítico: `mat08-equacoes-biquadradas-g08` tem gabarito "true" para uma afirmação falsa no caso-limite $y=0$. A teoria é boilerplate genérico igual ao dos demais temas; pior, as lições de biquadradas, irracionais, trigonométricas e polinomiais de grau superior não trazem nenhuma fórmula do próprio tópico (a de trigonométricas ainda usa exemplo linear $2x+5=17$).

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| crítico | `mat08-equacoes-biquadradas-g08` (questions/questoes.yml) | Afirmação "Se a equação quadrática em y = x² não tem soluções positivas para y, a biquadrada não tem raízes reais" com gabarito `true` é FALSA como escrita: contraexemplo $x^4+x^2=0$ → $y^2+y=0$ → $y\in\{0,-1\}$ (nenhum y positivo), mas a biquadrada tem a raiz real $x=0$ (idem $x^4=0$). O caso $y=0$ (não positivo, mas real) derruba a implicação, e a explicação ("y negativo ou não real não volta para x real") ignora esse caso. | Reformular para "Se todas as soluções de y são NEGATIVAS, a biquadrada não tem raízes reais" (verdadeira) ou "Se a equação em y não tem soluções não negativas…" — mantendo o gabarito true. |
| maior | Todas as 13 lições (lessons/101…305, ex.: `203-mat08-equacoes-biquadradas.md`, `304-mat08-equacoes-trigonometricas.md`) | Boilerplate idêntico entre skills (mesma abertura, mesmos "Conceitos essenciais", exemplo linear $2x+5=17\Rightarrow x=6$ em 9 lições — inclusive em Equações com frações, Discriminante, Biquadradas, Irracionais, Literais, Trigonométricas e Polinomiais). Skills específicos sem teoria do próprio tópico: biquadradas (sem substituição $y=x^2$), irracionais (sem regra de radicais/domínio), trigonométricas (nenhuma fórmula de seno/cosseno/tangente — exemplo é a equação linear $2x+5=17$), polinomiais de grau superior (nada sobre grau ≥ 3). Não ensina quem vê o tópico pela primeira vez. | Reescrever cada lição com conteúdo específico: contexto → notação → exemplo passo a passo → erros comuns, com as fórmulas do tópico (ex.: biquadrada: $y=x^2$; sen x = sen a: $x=a+360°k$ ou $x=180°-a+360°k$) e conexão com os pré-requisitos. |
| menor | `101-mat08-equacoes-de-primeiro-grau.md` (lessons/) | Duplicação na lista "Fórmulas e propriedades": "$ax+b=0\Rightarrow x=-b/a$ com $a\ne0$." e "Equação linear: $ax+b=0\Rightarrow x=-b/a$ ($a\ne0$)." são a mesma fórmula. | Manter apenas uma das duas linhas. |
| menor | `mat08-equacoes-de-segundo-grau-g06` (questions/questoes.yml) | "Toda equação de segundo grau completa tem duas raízes…" — o adjetivo "completa" é impreciso/redundante (toda equação com $a\ne0$, completa ou incompleta, tem duas raízes complexas contando multiplicidades); "completa" costuma significar "com todos os termos". | Remover "completa" ou trocar por "Toda equação de segundo grau ($a\ne0$) tem duas raízes…". |
| menor | `mat08-equacoes-exponenciais-g09` (questions/questoes.yml) | Dificuldade "hard" para $2^{-x}=1/8$, que se resolve em um passo ($1/8=2^{-3}$). | Rebaixar para "medium". |
| menor | Skills avançados `mat08-equacoes-exponenciais` (301), `-logaritmicas` (302), `-modulares` (303) e `-polinomiais-de-grau-superior` (305) (questions/questoes.yml) | Distribuição de dificuldade destoante do nível: vários itens "easy" triviais em skills de order_index ≥ 301 (ex.: $3^x=81$, $\log_3 x=4$, $\|x\|=5$, $x^3=27$), com pouquíssimos "hard" (exponenciais tem 1). | Manter alguns aquecimentos, mas equilibrar o skill com mais itens medium/hard (ex.: equações exponenciais com bases diferentes, logarítmicas com mudança de base, modulares com dois módulos). |## Correções aplicadas (24/12/2026)

### Lições (achado maior)
- As **13 lições foram reescritas** (`101`…`305`) com conteúdo próprio do skill: eliminação de duplicidade na 101 (fórmula `ax+b=0` citada uma vez), biquadradas (substituição `y=x²` e caso `y=0`), irracionais (isolamento + elevação ao quadrado e verificação), trigonométricas (sen x = a: `x=a+2kπ` ou `x=π−a+2kπ`) e polinomiais de grau ≥3 (fatoração, dispositivo de Briot-Ruffini, teorema das raízes racionais). Front matter, nomes de arquivo, ids e pré-requisitos preservados.

### Questões
- **Crítico** `mat08-equacoes-biquadradas-g08`: gabarito trocado para `false` com contraexemplo `x⁴+x²=0` (`y²+y=0 ⇒ y ∈ {0,−1}`, sem y positivo, mas `x=0` é raiz real) — corrigido pela sessão coordenadora.
- `mat08-equacoes-de-segundo-grau-g06`: "completa" removido; enunciado agora "Toda equação de segundo grau (`a ≠ 0`) tem duas raízes…".
- Dificuldade reequilibrada nos skills avançados: `exponenciais-g02` → hard (`2^x+2^x=32`), `exponenciais-g07` → hard (`27^x = 3^(x+4)`), `exponenciais-g09` → medium, `logaritmicas-g04` → hard (`log₂ x + log₂(x−2) = 3`, com domínio), `logaritmicas-g07` → hard (`log_x 27 = 3`), `modulares-g03` → medium (`|2x−1|=5`), `polinomiais-g02` → hard (maior raiz de `x³−3x²−4x+12=0`). Todas as questões reescritas foram reconferidas por aritmética (node).

### Verificação
- `analyze-questions.mjs`: 0 erros, 130 questões; `depth-build.mjs --check` OK; KaTeX validado por `content-math.test.ts`.
- Nenhum id ou order_index alterado; 10 questões por skill preservadas.
