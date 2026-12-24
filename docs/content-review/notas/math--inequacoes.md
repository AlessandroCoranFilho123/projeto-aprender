# Revisão — mathematics/inequacoes

- Data: 24/12/2026
- Revisor: agente lote 3
- Status: precisa de correções
- Resumo: As 80 questões (10 por skill) foram todas recalculadas e conferem — incluindo análise de sinais, inequações fracionárias (pontos críticos e exclusão do denominador), modulares, exponenciais/logarítmicas (base > 1 × 0 < base < 1) e regiões no plano — com distratores plausíveis (ex.: `log x < 2` ignorando o domínio) e LaTeX válido. Restam apenas um typo e ajustes de dificuldade/enunciado. A teoria é o problema do tema: as 8 lições são o mesmo boilerplate genérico, e os skills avançados (modulares, exponenciais/logarítmicas, múltiplas variáveis) não trazem nenhuma regra do próprio tópico — a lição de múltiplas variáveis ainda fala de intervalos na reta (uma variável) e o exemplo em todas é $3x-4<8$.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| maior | Todas as 8 lições (lessons/101…303, ex.: `301-mat09-inequacoes-modulares.md`, `303-mat09-inequacoes-com-multiplas-variaveis.md`) | Boilerplate idêntico entre skills (mesma abertura, mesmos "Conceitos essenciais", exemplo $3x-4<8\Rightarrow x<4$ em todas). Skills específicos sem teoria do próprio tópico: modulares (sem $|x|<a \Leftrightarrow -a<x<a$ e $|x|>a \Leftrightarrow x<-a$ ou $x>a$), exponenciais/logarítmicas (sem regra de inverção para $0<base<1$ nem imposição de domínio do log), múltiplas variáveis (fala de intervalos em R em vez de semiplanos/regiões no plano). Não ensina quem vê o tópico pela primeira vez. | Reescrever cada lição com conteúdo específico: contexto → notação → exemplo passo a passo → erros comuns, com as regras do tópico (ex.: base entre 0 e 1 inverte o sentido; argumento do log > 0) e conexão com os pré-requisitos. |
| menor | `mat09-inequacoes-fracionarias-g01` (questions/questoes.yml) | Typo na explicação: "Cada fador troca de sinal na sua raiz" — o correto é "fator". | Corrigir para "Cada fator troca de sinal na sua raiz". |
| menor | `mat09-inequacoes-fracionarias-g05` (questions/questoes.yml) | Dificuldade "hard" para item trivial que já entrega o conjunto-solução no enunciado ("…é x < −1 ou x > 3. Qual é o MENOR inteiro solução maior que 3?" → 4). | Rebaixar para "easy"/"medium" ou pedir a resolução da inequação sem entregar o conjunto. |
| menor | `mat09-inequacoes-com-multiplas-variaveis-g08` (questions/questoes.yml) | Notação confusa no enunciado: "Em inequações estritas (/<)" — "/<" não é notação matemática. | Escrever "Em inequações estritas (< ou >), a reta fronteira não pertence à solução." |

## Correções aplicadas

### Lições reescritas (8/8 — todo o tema)
Todas as 8 lições do tema eram boilerplate idêntico (mesma abertura, mesmo "Conceitos essenciais", exemplo $3x-4<8$ em todas) e foram reescritas com conteúdo próprio de cada skill, seguindo o padrão contexto → notação → exemplo passo a passo → erros comuns, com profundidade compatível com o nível (101–199 básico, 201–299 intermediário, 301+ avançado). Front matter (`skill:`, `title:`) e nomes de arquivo preservados; nenhum H1 duplicando o título.

- `101-mat09-inequacoes-de-primeiro-grau.md` (básico): desigualdades, sinais $<$ $>$ $\leq$ $\geq$, regra de inverter o sentido ao dividir/multiplicar por negativo, intervalos, exemplos $3x-4<8$ e $-2x+5\geq11$.
- `102-mat09-representacao-na-reta-numerica.md` (básico): círculo aberto/fechado, setas, segmentos, intervalos $(a,b)$, $[a,b]$, semiintervalos, exemplos $x>3$ e $-1\leq x<4$.
- `201-mat09-inequacoes-de-segundo-grau.md` (intermediário): polinômio grau 2, parábola, raízes, concavidade, sinal entre/fora das raízes, exemplos $x^2-x-6<0$ e $x^2-4\geq0$.
- `202-mat09-sistemas-de-inequacoes.md` (intermediário): interseção de conjuntos-solução, sistemas compatíveis e incompatíveis (vazio), exemplos $1<x<5$ e $[-2,3)$.
- `203-mat09-inequacoes-fracionarias.md` (intermediário): domínio (exclusão do denominador), pontos críticos, teorema do sinal/tabela de sinais, exemplos $\frac{x-1}{x-2}>0$ e $\frac{x-3}{x+1}\leq0$.
- `301-mat09-inequacoes-modulares.md` (avançado): $|x|<a \Leftrightarrow -a<x<a$, $|x|>a \Leftrightarrow x<-a$ ou $x>a$, centro $c$ em $|x-c|$, exemplos $|x-2|\leq1$ e $|x+1|>2$.
- `302-mat09-inequacoes-exponenciais-e-logaritmicas.md` (avançado): base $>1$ preserva o sentido, $0<$ base $<1$ inverte, domínio do log (argumento $>0$), exemplos $2^x>8$, $(\frac12)^x<4$, $\log_{10}x<2$.
- `303-mat09-inequacoes-com-multiplas-variaveis.md` (avançado): região do plano (não intervalo na reta), reta fronteira, traçado tracejado vs sólido, ponto de teste, sistemas e interseção de regiões, exemplos $x+y<5$ e sistema triangular no primeiro quadrante.

### Questões corrigidas (3/3)
- `mat09-inequacoes-fracionarias-g01`: typo na explicação — "Cada **fador** troca de sinal..." corrigido para "Cada **fator** troca de sinal...".
- `mat09-inequacoes-fracionarias-g05`: dificuldade rebaixada de "hard" para "easy" (enunciado já entrega o conjunto-solução; apenas pede o menor inteiro $>3$, que é 4 — conferido por cálculo).
- `mat09-inequacoes-com-multiplas-variaveis-g08`: enunciado corrigido de "Em inequações estritas (/<)" para "Em inequações estritas (< ou >)".

### Preservados (não alterados)
IDs de skills, `order_index`, `prerequisites`, `resources`, IDs de questões e arquivos de outros temas.

### Gates executados após a correção
- `node tools/quality/analyze-questions.mjs`: 0 erros editoriais; tema `inequacoes` completo (8 skills, 80 questões, 10 por skill).
- `node tools/quality/duplicates.mjs --subject inequacoes`: 0 pares duplicados.
- `npx vitest run src/lib/content-math.test.ts` (frontend): 16.537 testes de KaTeX estrito passando (LaTeX válido em lições e questões).
- Aritmética das questões tocadas conferida com `node -e` (g05: menor inteiro $>3$ é 4).