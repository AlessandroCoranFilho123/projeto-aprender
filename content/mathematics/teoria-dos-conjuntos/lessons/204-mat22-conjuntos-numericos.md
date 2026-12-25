---
skill: mat22-conjuntos-numericos
title: "Conjuntos numéricos"
---

Os conjuntos numéricos são a família mais importante de conjuntos da matemática escolar. Eles se organizam em uma cadeia de inclusão: cada conjunto maior amplia o anterior, incluindo novos tipos de números. Compreender essa cadeia é saber, por exemplo, por que $\sqrt{2}$ não é racional e por que todo inteiro é também racional.

### Cadeia de inclusão

$$\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$$

- $\mathbb{N}$: os números naturais ($0, 1, 2, 3, \dots$).
- $\mathbb{Z}$: os inteiros ($\dots, -2, -1, 0, 1, 2, \dots$), que incluem os naturais e seus opostos.
- $\mathbb{Q}$: os racionais, números da forma $\frac{p}{q}$ com $p, q \in \mathbb{Z}$ e $q \neq 0$ (inclui frações e inteiros).
- $\mathbb{R}$: os reais, que incluem os racionais e os irracionais (como $\sqrt{2}$ e $\pi$).

Cada símbolo $\subset$ indica inclusão estrita: todo natural é inteiro, todo inteiro é racional, todo racional é real — mas o inverso não vale.

### Intervalos

Intervalos são conjuntos de reais entre dois extremos:

- **Fechado** $[a, b]$: $a \le x \le b$ (inclui os extremos).
- **Aberto** $(a, b)$: $a < x < b$ (extremos ficam de fora).

### Exemplo passo a passo

1. **O intervalo $[2, 5]$ é o conjunto dos reais $x$ tais que:** $2 \le x \le 5$. O número $5$ pertence ao intervalo; $1,9$ não (é menor que 2).

2. **O intervalo aberto $(2, 5)$ não contém os números 2 e 5:** vale $2 < x < 5$. Tanto $2$ quanto $5$ ficam de fora.

3. **É racional ou irracional?**
   - $\sqrt{9} = 3 = \frac{3}{1}$, então $\sqrt{9}$ é **racional** (é inteiro, logo racional).
   - $\sqrt{2}$ não pode ser escrito como fração de inteiros, então é **irracional**: em $\mathbb{Q}$, a equação $x^2 = 2$ não tem solução.

4. **Todo inteiro é racional?** Sim: qualquer inteiro $n$ se escreve como $\frac{n}{1}$.

### Erros comuns

- **Confundir aberto com fechado:** em $[2, 5]$ os extremos entram; em $(2, 5)$ ficam de fora.
- **Acreditar que toda raiz quadrada é irracional:** $\sqrt{9} = 3$ é racional; só raízes de não-quadrados perfeitos são irracionais.
- **Acreditar que todo racional é inteiro:** $\frac{1}{2}$ é racional mas não é inteiro.

### Conexão com o próximo skill

Conhecendo os conjuntos numéricos e suas inclusões, podemos contar quantos "pedaços" um conjunto tem: isso leva ao **conjunto das partes**, onde medimos quantos subconjuntos um conjunto finito possui.
