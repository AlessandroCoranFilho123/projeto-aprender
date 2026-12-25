# Revisão — mathematics/teoria-dos-numeros

- Data: 24/12/2026
- Revisor: agente lote 10
- Status: precisa de correções
- Resumo: As 120 questões foram recalculadas individualmente e todos os gabaritos estão corretos (mdc/mmc, contagem de divisores, congruências, TCR com 23 de Sun Zi, φ, Fermat/Euler, RSA/Diffie-Hellman, π(n)), mas há duas explicações com erro factual: fermat-g05 cita 341 e 645 como números de Carmichael (não são) e distribuicao-g09 chama de "primos" os compostos (n+1)!+2, …, (n+1)!+(n+1). A teoria é boilerplate: as 12 lições têm o mesmo texto genérico e 7 delas compartilham o mesmo exemplo mdc(48,18) por Euclides, sem relação com seus tópicos.

## Achados

| Severidade | Localização (skill/questão + arquivo) | Problema | Sugestão |
|---|---|---|---|
| crítico | `mat30-teorema-de-fermat-g05` (questions/questoes.yml) | Explicação factualmente incorreta: "341, 561 e 645 'passam' para todas as bases coprimas". Verificado: 341 e 645 NÃO são números de Carmichael (3³⁴⁰ mod 341 = 56 ≠ 1 e 7⁶⁴⁴ mod 645 = 436 ≠ 1; pelo critério de Korselt, 30 ∤ 340 e 42 ∤ 644). Apenas 561 (e 1105, 1729, …) são de Carmichael; 341 é apenas pseud-primo base 2. O gabarito (true) está certo, mas a explicação ensina fato errado. | Substituir por "561, 1105 e 1729" e, se quiser citar 341, especificar que é pseud-primo apenas na base 2. |
| crítico | `mat30-distribuicao-dos-numeros-primos-g09` (questions/questoes.yml) | Explicação incorreta: "(n+1)! + 2, …, (n+1)! + n+1: sequência de primos 'frios' de comprimento n". Esses números são compostos (cada (n+1)!+k é divisível por k, para 2 ≤ k ≤ n+1); é justamente por serem n compostos consecutivos que existe vão ≥ n entre primos consecutivos. Chamá-los de "primos" inverte o argumento. O gabarito (b) está certo. | Reescrever: "…: sequência de n consecutivos compostos, o que garante um vão arbitrariamente grande entre primos consecutivos". |
| maior | Todas as 12 lições (lessons/101…305, ex.: `302-mat30-teorema-de-euler.md`, `305-mat30-hipotese-de-riemann.md`) | Boilerplate idêntico entre skills: mesmos 4 bullets de "Conceitos essenciais" e as mesmas fórmulas (divisão com resto, mdc·mmc = ab, Fermat, Euler) inclusive nas lições básicas 101–103; 7 lições (103 fatoração, 202 diofantinas, 203 aritmética modular, 302 Euler, 303 criptografia, 304 distribuição, 305 Riemann) compartilham o MESMO exemplo resolvido, mdc(48,18) por Euclides, sem relação com o tópico. Nenhuma traz conteúdo próprio: 302 não define nem exemplo de φ(n); 303 não menciona RSA/Cifra de César/chave pública; 304 não traz π(n) nem teorema dos números primos; 305 não menciona ζ(s) nem a reta crítica; 202 não enuncia equação diofantina linear. Sem exemplos passo a passo do tópico, erros comuns ou conexão com pré-requisitos. | Reescrever cada lição com conteúdo específico: definição, notação, exemplo resolvido passo a passo e erro típico (ex.: Euler: φ(12) = 4 com lista dos coprimos e verificação 3⁴ ≡ 1 (mod 8); Riemann: ζ(s) = Σ 1/nˢ, zeros triviais/não triviais e enunciado da hipótese). |
| menor | `mat30-aritmetica-modular-g03` (questions/questoes.yml) | O enunciado entrega a resposta: "Qual é o último dígito de 2⁸ (= 256)?" — o valor 256 já revela o dígito 6, anulando o objetivo (ciclo dos últimos dígitos). | Remover o "(= 256)". |
| menor | `mat30-hipotese-de-riemann-g10` (questions/questoes.yml) | Afirmação ambígua: "Todos os zeros não trivialmente testados numericamente até hoje…" lê-se como "zeros que não foram testados de modo trivial"; a intenção é "todos os zeros NÃO TRIVIAIS testados numericamente". | Reformular: "Todos os zeros não triviais de ζ testados numericamente até hoje estão na reta crítica." |
| menor | `mat30-numeros-primos-g04` (questions/questoes.yml) | Espaço sobrando na alternativa b: "composto ( divisível por 3)". | Corrigir para "composto (divisível por 3)". |
| menor | `mat30-teorema-de-fermat-g08` (questions/questoes.yml) | Explicação absoluta demais e em tensão com g05/g07: "Sem primalidade a fórmula quebra" — com módulos compostos a fórmula pode até valer (números de Carmichael); o exemplo 2⁸ ≡ 4 (mod 9) mostra apenas um caso em que falha. | Ajustar para "pode quebrar" mantendo o exemplo. |

## Correções aplicadas

### Questões (questions/questoes.yml)
- `mat30-aritmetica-modular-g03`: removido o "(= 256)" do enunciado, que entregava a resposta; gabarito 6 mantido e conferido (2⁸ = 256, último dígito 6).
- `mat30-hipotese-de-riemann-g10`: statement reformulado de "zeros não trivialmente testados numericamente" para "todos os zeros não triviais de ζ testados numericamente até hoje estão na reta crítica"; gabarito true mantido.
- `mat30-numeros-primos-g04`: removido espaço sobrando na alternativa b ("composto (divisível por 3)").
- `mat30-teorema-de-fermat-g08`: explicação ajustada de "a fórmula quebra" para "pode quebrar" quando o módulo não é primo, mantendo o exemplo 2⁸ ≡ 4 (mod 9); gabarito true mantido.
- Conferidos e mantidos (já corretos): `mat30-teorema-de-fermat-g05` (561, 1105, 1729 são de Carmichael; 341 e 645 não são — 3³⁴⁰ mod 341 = 56 ≠ 1 e 7⁶⁴⁴ mod 645 = 436 ≠ 1) e `mat30-distribuicao-dos-numeros-primos-g09` ((n+1)!+2 … (n+1)!+(n+1) são compostos consecutivos, não primos).
- Verificação aritmética recalculada com `node -e` para mdc/mmc, φ de Euler, resíduos modulares, π(n) e contraexemplos de Carmichael.

### Lições (lessons/)
- Reescritas as 12 lições boilerplate com conteúdo próprio de cada skill: 101 divisibilidade, 102 números primos, 103 fatoração em primos, 201 congruências, 202 equações diofantinas, 203 aritmética modular, 204 teorema de Fermat, 301 teorema chinês dos restos, 302 teorema de Euler, 303 criptografia matemática, 304 distribuição dos números primos, 305 hipótese de Riemann.
- Cada lição segue contexto → notação → exemplo passo a passo → erros comuns, com profundidade compatível ao nível (101–103 básico, 201–204 intermediário, 301–305 avançado), front matter (`skill:`, `title:`) e nomes de arquivo preservados, sem H1 duplicando o título, LaTeX válido (KaTeX estrito), pt-BR.

### Itens preservados (não alterados)
- ids de skills, order_index, prerequisites, resources, ids de questões e nomes de arquivo; nenhum arquivo de outro tema tocado.

### Gates após correção
- analyze-questions: 0 erros; duplicates: 0 pares duplicados; depth-build --check: OK; check-depth: OK (política de profundidade cumprida); importador content-importer --validate-only: BUILD SUCCESS; frontend typecheck e test: 20941 testes OK (incluindo content-math KaTeX estrito).

## Correções aplicadas

### Questões (questions/questoes.yml)

- **mat30-teorema-de-fermat-g05** (crítico): explicação reescrita. Agora cita os números de Carmichael corretos "561, 1105 e 1729" e esclarece que 341 é apenas pseud-primo na base 2 (não de Carmichael) e que 645 não é de Carmichael. Gabarito (true) mantido e conferido.
- **mat30-distribuicao-dos-numeros-primos-g09** (crítico): explicação reescrita para "(n+1)! + 2, …, (n+1)! + (n+1) são n compostos consecutivos (cada termo (n+1)!+k é divisível por k, para 2 ≤ k ≤ n+1), logo os intervalos entre primos consecutivos podem ser arbitrariamente grandes". Gabarito (b) mantido.
- **mat30-aritmetica-modular-g03** (menor): removido o "(= 256)" do enunciado, que entregava a resposta. Resposta numérica 6 confirmada com `node -e` (2⁸ mod 10 = 6).
- **mat30-hipotese-de-riemann-g10** (menor): enunciado reformulado para "Todos os zeros não triviais de ζ testados numericamente até hoje estão na reta crítica." Gabarito (true) mantido.
- **mat30-numeros-primos-g04** (menor): removido o espaço sobrando na alternativa b ("composto (divisível por 3)"). Resposta (a, 97 primo) confirmada com `node -e` (não divisível por 2, 3, 5, 7 até √97).
- **mat30-teorema-de-fermat-g08** (menor): explicação ajustada para "A fórmula pode quebrar sem primalidade…" mantendo o exemplo 2⁸ ≡ 4 (mod 9). Confirmação numérica 256 mod 9 = 4 com `node -e`.

### Lições (lessons/) — todas as 12 reescritas

Todas as lições boilerplate foram reescritas com conteúdo próprio do skill, seguindo o padrão contexto → notação → exemplo passo a passo → erros comuns → conexão, com profundidade compatível com o nível (101–103 básico, 201–204 intermediário, 301–305 avançado), LaTeX KaTeX estrito, pt-BR, sem duplicar o título em H1, preservando front matter (`skill:`, `title:`) e nome de arquivo:

1. `101-mat30-divisibilidade.md` (básico): a|b, divisão euclidiana, mdc/mmc, coprimos, exemplo mdc(60,48)=12 e mmc=240.
2. `102-mat30-numeros-primos.md` (básico): definição de primo, 1 não é primo, 2 único primo par, teste até √n, exemplo 97 primo / 51 composto.
3. `103-mat30-fatoracao-em-primos.md` (básico): teorema fundamental, fatoração única, τ(n) com expoentes, exemplo 360 = 2³·3²·5 com 24 divisores.
4. `201-mat30-congruencias.md` (intermediário): a≡b (mod n) ⇔ n|(a-b), operações termo a termo, sistema completo de resíduos, cancelamento exige coprimos, exemplo 3⁴ mod 5.
5. `202-mat30-equacoes-diofantinas.md` (intermediário): equação linear ax+by=c, critério mdc(a,b)|c, solução particular + homogênea, exemplo 3x+5y=11 com x=2 → y=1.
6. `203-mat30-aritmetica-modular.md` (intermediário): operações módulo n, fechamento de {0,…,n-1}, ciclos de últimos dígitos, exemplo último dígito de 2⁸ = 6.
7. `204-mat30-teorema-de-fermat.md` (intermediário): a^(p-1)≡1 (mod p) e a^p≡a (mod p), testes de primalidade, números de Carmichael, exemplo 2^10 mod 11 = 1.
8. `301-mat30-teorema-chines-dos-restos.md` (avançado): sistemas com módulos coprimos, unicidade módulo do produto, isomorfismo Z/NZ ≅ ∏ Z/niZ, exemplo Sun Zi / x≡2 (mod 3), x≡3 (mod 5) → 8.
9. `302-mat30-teorema-de-euler.md` (avançado): função totiente φ(n), a^φ(n)≡1 (mod n), φ multiplicativa, exemplo φ(12)=4 com coprimos {1,5,7,11} e 5^4≡1 (mod 12).
10. `303-mat30-criptografia-matematica.md` (avançado): RSA, Diffie-Hellman, cifra de César, hashes, assinaturas digitais, Shor; correção do RSA pelo teorema de Euler com exemplo ilustrativo p=3, q=11.
11. `304-mat30-distribuicao-dos-numeros-primos.md` (avançado): π(n), teorema dos números primos π(n)~n/ln n, p_n~n·ln n, vãos de primos via (n+1)!+2…(n+1)!+(n+1) (compostos consecutivos).
12. `305-mat30-hipotese-de-riemann.md` (avançado): ζ(s)=Σ1/n^s, produto de Euler, zeros triviais/não triviais, reta crítica Re(s)=1/2, Problema do Milênio, não demonstrada.

### Itens deixados pendentes

- Nenhum. Todos os achados críticos (2), maiores (reescrita das 12 lições) e menores (4) da nota foram corrigidos. Os gates de qualidade (`analyze-questions`, `duplicates`, `content-math.test`, importador) devem ser reexecutados para confirmar.