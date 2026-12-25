---
skill: mat22-conjuntos-infinitos
title: "Conjuntos infinitos"
---

Um conjunto é **infinito** quando não é finito: sua contagem nunca termina. Nem todos os infinitos são iguais, porém: alguns são numeráveis (dá para listar os elementos em uma sequência) e outros não. Essa distinção é o ponto mais profundo da teoria dos conjuntos elementar.

### Conjunto infinito

Um conjunto é infinito quando não tem um "último elemento": não existe um número natural $n$ tal que ele tenha exatamente $n$ elementos.

### Numerável vs. não contável

- **Numerável (contável):** finito, ou em bijeção com $\mathbb{N}$ (dá para listar: $a_1, a_2, a_3, \dots$).
- **Não contável:** não é numerável; é "maior" que $\mathbb{N}$ em cardinalidade.

$\mathbb{N}$, $\mathbb{Z}$ e $\mathbb{Q}$ são numeráveis. $\mathbb{R}$ não é numerável (diagonal de Cantor).

### A diagonal de Cantor

Considere todos os reais entre 0 e 1. Suponha que fosse possível listá-los todos. Cantor constrói um novo real mudando o $n$-ésimo algarismo do $n$-ésimo número da lista: esse novo real difere de cada número da lista em pelo menos um algarismo, logo **não está na lista**. Contradição: não há enumeração completa dos reais entre 0 e 1. Portanto $\mathbb{R}$ é não contável.

### Exemplos passo a passo

1. **$\mathbb{Z}$ é numerável.** Liste os inteiros na ordem: $0, 1, -1, 2, -2, 3, -3, \dots$. Isso varre todos os inteiros, então $\mathbb{Z}$ pode ser posto em bijeção com $\mathbb{N}$.

2. **Um subconjunto próprio de um infinito pode ser finito.** $\{1\}$ é subconjunto próprio de $\mathbb{N}$ e tem um único elemento: é finito dentro do infinito.

3. **A união de dois numeráveis é numerável.** Intercale as duas enumerações: $(a_1, b_1, a_2, b_2, \dots)$ forma uma lista única.

### Erros comuns

- **Acreditar que todo conjunto infinito é contável:** $\mathbb{R}$ (e o intervalo $[0,1]$) não é contável.
- **Confundir "infinito" com "não contável":** $\mathbb{N}$ é infinito e contável; $\mathbb{R}$ é infinito e não contável.
- **Acreditar que todo subconjunto próprio de um infinito é infinito:** $\{1\} \subsetneq \mathbb{N}$ é finito.

### Conexão com o currículo

Aqui encerra a trilha de Teoria dos conjuntos: partimos do conceito de elemento e pertencimento, passamos por operações, produto cartesiano, relações e equivalência, e chegamos à cardinalidade e aos diferentes tamanhos do infinito.
