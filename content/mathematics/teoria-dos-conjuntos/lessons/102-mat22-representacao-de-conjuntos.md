---
skill: mat22-representacao-de-conjuntos
title: "Representação de conjuntos"
---

Já sabemos o que é um conjunto e quando um objeto pertence a ele. Agora falta saber **como escrever** um conjunto. Existem três formas principais: por extensão (listando os elementos), por compreensão (descobrindo a propriedade que eles têm em comum) e por diagrama de Venn (desenhando regiões). Escolher a forma certa depende do conjunto: conjuntos pequenos e finitos pedem extensão; conjuntos grandes ou infinitos pedem compreensão.

### Representação por extensão

A extensão enumera **todos** os elementos, um a um, entre chaves:

$$A = \{1, 2, 3\}$$

Serve bem para conjuntos pequenos e finitos. Para conjuntos infinitos, usa-se reticências para indicar o padrão:

$$P = \{2, 4, 6, 8, \dots\}$$

### Representação por compreensão

Quando listar todos os elementos é impossível ou impraticável, descreve-se a **propriedade comum** a eles:

$$A = \{x \mid P(x)\}$$

Lê-se: "o conjunto de todos os $x$ tais que $P(x)$". O símbolo $\mid$ (ou dois pontos :) separa o elemento da condição.

### Exemplo passo a passo

Considere o conjunto dos números naturais pares menores que 10.

**Por compreensão:**

$$P = \{x \in \mathbb{N} \mid x \text{ é par e } x < 10\}$$

1. Lista os naturais menores que 10: $0, 1, 2, 3, 4, 5, 6, 7, 8, 9$.
2. Fica com os pares: $0, 2, 4, 6, 8$.

$$P = \{0, 2, 4, 6, 8\}$$

**Verificação:** $4 \in P$ (é par e $4 < 10$); $5 \notin P$ (não é par); $10 \notin P$ (não é estritamente menor que 10).

### Diagrama de Venn

O universo $U$ é um retângulo; cada conjunto é um círculo (ou região) dentro dele. A sobreposição de dois círculos mostra a interseção; o que está fora de um círculo, mas dentro de $U$, mostra o complementar. Diagramas de Venn ajudam a visualizar uniões, interseções e diferenças, mas **não substituem** a notação exata para conjuntos grandes ou infinitos.

### Erros comuns

- **Confundir extensão com compreensão:** extensão lista os elementos; compreensão descreve uma propriedade. Não são a mesma coisa, embora possam descrever o mesmo conjunto.
- **Acreditar que infinito não cabe na compreensão:** pelo contrário — conjuntos infinitos (como os pares) são naturalmente representados por compreensão ou por extensão com reticências.
- **Escrever "bonitos" ou "felizes" por compreensão:** "os dias felizes" não é um conjunto válido, pois "feliz" não é um critério objetivo de pertencimento (veja a lição Conceito de conjuntos).

### Conexão com o próximo skill

Com as formas de representar conjuntos dominadas, podemos falar de relações entre conjuntos: quando um está contido em outro. Esse é o conteúdo da lição **Subconjuntos**.
