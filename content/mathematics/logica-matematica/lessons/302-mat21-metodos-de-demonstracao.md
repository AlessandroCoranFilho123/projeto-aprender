---
skill: mat21-metodos-de-demonstracao
title: "Métodos de demonstração"
---

Uma demonstração estabelece a verdade de uma afirmação a partir de hipóteses, por meio de passos logicamente válidos. Nem toda afirmação pede o mesmo método: escolher o adequado é parte do raciocínio.

Neste tópico (nível avançado): utilizar demonstrações diretas, por contraposição, contradição e indução matemática.

### Principais métodos

- **Direta:** suponha a hipótese e deduza a tese por passos válidos.
- **Por contraposição:** para provar $p \to q$, prove a equivalente $\neg q \to \neg p$.
- **Por contradição** (*reductio ad absurdum*): suponha a negação da tese e derive um absurdo; como a negação leva à inconsistência, a tese vale.
- **De exaustão:** verifique todos os casos um a um; válido apenas quando o domínio tem um número **finito** de casos.
- **Indução matemática:** caso base + passo indutivo (veja a lição dedicada).
- **Construtiva versus não construtiva:** a primeira exibe o objeto cuja existência afirma; a segunda apenas garante que ele existe, sem apontá-lo.

### Regras de inferência

- **Modus ponens:** de $p$ e $p \to q$, deriva-se $q$.
- **Modus tollens:** de $\neg q$ e $p \to q$, deriva-se $\neg p$.

Para provar uma bicondicional $p \leftrightarrow q$, deve-se provar as duas direções: $p \to q$ e $q \to p$.

### Exemplo passo a passo: demonstração por contraposição

Prove: "Se $n^2$ é par, então $n$ é par."

Use a contrapositiva: "Se $n$ é ímpar, então $n^2$ é ímpar" (equivalente à original).

1. Seja $n$ ímpar. Então $n = 2k + 1$ para algum inteiro $k$.
2. Calcule $n^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$.
3. Como $2(2k^2 + 2k) + 1$ tem a forma $2m + 1$, $n^2$ é ímpar.
4. Logo a contrapositiva vale, e portanto a afirmação original vale: se $n^2$ é par, então $n$ é par.

### Erros comuns

- Testar "alguns casos" como se fosse prova. Exemplos ilustram, mas não provam uma afirmação universal.
- **Afirmação do consequente:** de $q$ e $p \to q$ concluir $p$ é uma falácia inválida.
- Usar exaustão em domínio infinito (não dá para verificar um a um).
- Achar que, provada a condicional $p \to q$, a recíproca $q \to p$ também vale (não vale, em geral).

### Conexão

A indução matemática é um desses métodos e recebe uma lição própria; a lógica formal (próxima lição) trata das regras e dos sistemas onde essas demonstrações acontecem.
