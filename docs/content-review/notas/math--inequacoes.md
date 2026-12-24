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