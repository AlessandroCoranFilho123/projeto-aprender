---
skill: mat23-diagonalizacao-de-matrizes
title: "Diagonalização de matrizes"
---

Uma matriz diagonal é fácil de trabalhar: potências, inversas e funções dela se reduzem a operações na diagonal. A **diagonalização** busca escrever uma matriz geral $A$ na forma $A = PDP^{-1}$, onde $D$ é diagonal — tornando cálculos complexos em cálculos triviais na diagonal.

### Quando uma matriz é diagonalizável

Uma matriz $n\times n$ $A$ é diagonalizável se, e somente se, possui $n$ **autovetores linearmente independentes**. Colocando esses autovetores como colunas de uma matriz $P$, e os autovalores correspondentes na diagonal de $D$, obtemos:

$$
A = P D P^{-1}.
$$

As colunas de $P$ são autovetores de $A$; a diagonal de $D$ contém os autovalores associados, na mesma ordem.

### Potências via diagonalização

Essa é a principal vantagem: para calcular $A^n$,

$$
A^n = (P D P^{-1})^n = P D^n P^{-1},
$$

pois os pares $P^{-1}P$ internos se cancelam. E $D^n$ é trivial: eleva-se cada elemento da diagonal.

### Exemplo passo a passo

Seja $D = diag(1, 2)$ e $A = P D P^{-1}$. Calcule o traço de $A^2$.

- $A^2 = P D^2 P^{-1}$.
- $D^2 = diag(1^2, 2^2) = diag(1, 4)$.
- O traço é invariante sob mudança de base: $\text{tr}(A^2) = \text{tr}(D^2) = 1 + 4 = 5$.

### Propriedades importantes

- **Potências de diagonais:** $diag(a,b)^n = diag(a^n, b^n)$.
- O polinômio característico de uma diagonal $diag(2,5)$ é $(\lambda-2)(\lambda-5)$: as raízes são os elementos da diagonal.
- Ter $n$ autovetores linearmente independentes é condição suficiente para diagonalizar uma $n\times n$.

### Erros comuns

- Achar que toda matriz é diagonalizável: não. Matrizes defectivas (sem autovetores independentes suficientes) não o são.
- Esquecer que $P$ deve ser inversível: as colunas de $P$ (autovetores) devem ser linearmente independentes.
- Confundir diagonalização com simplesmente "zerar elementos fora da diagonal": a diagonalização é uma decomposição $A=PDP^{-1}$, não uma operação direta sobre $A$.
