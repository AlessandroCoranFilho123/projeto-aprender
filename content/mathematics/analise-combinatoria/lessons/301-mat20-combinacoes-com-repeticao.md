---
skill: mat20-combinacoes-com-repeticao
title: "Combinações com repetição"
---

As **combinações com repetição** contam seleções de $p$ itens entre $n$ tipos, em que a ordem não importa e o mesmo tipo pode ser escolhido mais de uma vez. É o método das **estrelas e barras**: $p$ estrelas (os itens escolhidos) e $n-1$ barras (as divisórias entre os $n$ tipos).

Neste nível avançado, você deve reconhecer a situação de "escolha com reposição, sem ordem" e aplicar $C(n+p-1, p)$.

### Notação

O número de escolhas de $p$ itens entre $n$ tipos, com repetição permitida e sem ordem, é:

$$
C(n+p-1, p) = \binom{n+p-1}{p}
$$

Interpretação das estrelas e barras: você organiza $p$ estrelas e $n-1$ barras em uma linha. Cada agrupamento de estrelas entre duas barras representa a quantidade escolhida de um tipo.

### Exemplo passo a passo

De quantas maneiras se escolhem 3 bolas de sorvete entre 10 sabores, podendo repetir o sabor?

1. $n = 10$ tipos (sabores), $p = 3$ itens (bolas).
2. Repetição é permitida: você pode pedir 3 bolas do mesmo sabor.
3. Ordem não importa: uma tigela com sabores {chocolate, baunilha, morango} é a mesma independentemente da ordem.
4. Aplique estrelas e barras:

$$
C(10+3-1, 3) = C(12, 3) = \frac{12!}{3! \, 9!} = \frac{12 \times 11 \times 10}{3 \times 2 \times 1} = 220
$$

Há **220** maneiras de escolher as 3 bolas.

### Erros comuns

- **Usar $C(n,p)$ sem repetição.** $C(10,3) = 120$ proibiria repetir um sabor, o que contradiz o enunciado.
- **Usar $n^p$.** $10^3 = 1000$ contaria ordem e repetição (sequências), mas aqui ordem não importa.

---

Este tópico pertence ao tema **Análise combinatória — contagem e possibilidades** e está no nível **avançado**.
