---
skill: mat29-recorrencia
title: "Recorrência"
---

Uma **relação de recorrência** define cada termo de uma sequência a partir de termos anteriores, juntamente com um ou mais valores iniciais (casos base). É a ferramenta para analisar algoritmos recursivos e descrever padrões recursivos em sequências discretas.

### Notação

- $a_n$: o $n$-ésimo termo da sequência.
- Relação de recorrência: equação que expressa $a_n$ em função de $a_{n-1}, a_{n-2}, \dots$ (ex.: $a_n = 2a_{n-1}$).
- Casos base: valores iniciais que dão partida à recursão (ex.: $a_1 = 3$).
- Forma fechada: fórmula que calcula $a_n$ diretamente, sem recursão (ex.: $a_n = 3 \cdot 2^{n-1}$).
- Torre de Hanói: $h_n = 2h_{n-1} + 1$ com $h_1 = 1$, cuja forma fechada é $h_n = 2^n - 1$.

### Exemplo passo a passo

Considere $a_1 = 3$ e $a_n = 2a_{n-1}$. Queremos $a_4$.

1. Caso base: $a_1 = 3$.
2. $a_2 = 2 \cdot a_1 = 2 \cdot 3 = 6$.
3. $a_3 = 2 \cdot a_2 = 2 \cdot 6 = 12$.
4. $a_4 = 2 \cdot a_3 = 2 \cdot 12 = 24$.

Verificação pela forma fechada: $a_n = 3 \cdot 2^{n-1}$, então $a_4 = 3 \cdot 2^3 = 3 \cdot 8 = 24$. Confere.

### Erros comuns

- Esquecer o caso base: sem ele a recursão não tem ponto de partida e não define unicamente a sequência.
- Confundir recorrência com forma fechada: a recorrência define passo a passo; a fechada calcula diretamente.
- Acreditar que toda recorrência tem forma fechada simples: algumas exigem técnicas avançadas (método característico, função geradora).
- Erro de índice: ao calcular $a_n$, usar $a_n$ no próprio lado direito (ciclo) em vez de termos anteriores.

### Conexões

Pré-requisito: Árvores (mat29-arvores), que introduz recursão sobre estruturas. É requisito de Aritmética modular (mat29-aritmetica-modular).

---

> **Nota de consistência:** esta lição foi reescrita com conteúdo próprio do skill (relação de recorrência, caso base, forma fechada, torre de Hanói), substituindo o boilerplate genérico que aparecia em todas as 13 lições do tema.
