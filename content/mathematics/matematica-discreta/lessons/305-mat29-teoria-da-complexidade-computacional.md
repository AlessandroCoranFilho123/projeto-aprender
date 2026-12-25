---
skill: mat29-teoria-da-complexidade-computacional
title: "Teoria da complexidade computacional"
---

A **teoria da complexidade computacional** estuda a dificuldade intrínseca de problemas computacionais, classificando-os em classes de acordo com o tempo necessário para resolvê-los ou verificá-los. A questão central é se todo problema cuja solução é rápida de verificar (NP) também é rápido de resolver (P) — o famoso problema **P vs NP**.

### As classes

- **P**: problemas resolvíveis por um algoritmo determinístico em tempo polinomial no tamanho da entrada. São os considerados "tratáveis".
- **NP**: problemas em que, dada uma solução candidata, sua correção pode ser verificada em tempo polinomial. Não exige que a solução seja fácil de encontrar, só de conferir.
- Todo problema de P também está em NP (quem resolve rápido também verifica rápido): $P \subseteq NP$.
- **NP-completo**: problemas em NP tais que todo problema de NP se reduz a eles por uma redução polinomial. São os "mais difíceis" de NP. Se qualquer NP-completo tiver algoritmo polinomial, então $P = NP$.
- **NP-difícil**: problemas pelo menos tão difíceis quanto os NP-completos, mas que podem não estar em NP (ex.: versão de otimização do caixeiro-viajante).

### Redução polinomial

Uma redução polinomial de $A$ para $B$ transforma instâncias de $A$ em instâncias de $B$, preservando a resposta, em tempo polinomial. Se $B$ fosse resolúvel rapidamente, então $A$ também seria: a dificuldade "transfere".

### Exemplo passo a passo

Considere o problema de decidir se um grafo tem um ciclo de Hamilton (visita todo vértice exatamente uma vez e volta ao início).

1. Verificar uma solução candidata: dado um ciclo, confere-se se visita todos os vértices, se as arestas existem e se volta ao início — isso é rápido (polinomial). Logo o problema está em NP.
2. Não se conhece algoritmo polinomial para resolvê-lo no geral.
3. É NP-completo: qualquer problema de NP se reduz a ele.

### Erros comuns

- Achar que NP significa "não polinomial": significa "não-determinístico polinomial" (rápido de verificar).
- Acreditar que todo problema de NP é intratável: os de P são fáceis; os NP-completos não têm algoritmo polinomial conhecido.
- Confundir NP-completo com NP-difícil: o último pode ficar fora de NP.
- Achar que uma redução muda a resposta: ela a preserva (instâncias de A são instâncias de B com mesma resposta).

### Conexões

Pré-requisito: Coloração de grafos (mat29-coloração-de-grafos), exemplo clássico de problema NP-completo. Esta é a última lição do tema matemática discreta e encerra a trilha do básico ao avançado.

---

> **Nota de consistência:** esta lição foi reescrita com conteúdo próprio do skill (P, NP, NP-completo, redução polinomial), substituindo o boilerplate genérico que aparecia em todas as 13 lições do tema.
