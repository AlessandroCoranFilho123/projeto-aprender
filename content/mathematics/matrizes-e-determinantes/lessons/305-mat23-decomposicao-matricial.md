---
skill: mat23-decomposicao-matricial
title: "Decomposição matricial"
---

Decompor uma matriz significa escrevê-la como produto de matrizes mais simples (triangulares, ortogonais, diagonais), cada uma com uma estrutura fácil de manipular. Isso transforma problemas complexos — resolver sistemas, calcular inversas, encontrar autovalores — em etapas mais simples e estáveis numericamente.

### Decomposição LU

A decomposição LU escreve $A$ como produto de uma matriz triangular inferior $L$ por uma triangular superior $U$:

$$
A = LU.
$$

No tipo Doolittle, $L$ tem 1 na diagonal principal. Resolver $Ax=b$ com LU vira duas substituições: progressiva ($Ly=b$) e regressiva ($Ux=y$).

Exemplo: se $L=\begin{pmatrix}1 & 0\\2 & 1\end{pmatrix}$ e $U=\begin{pmatrix}3 & 4\\0 & 5\end{pmatrix}$, então

$$
LU = \begin{pmatrix}
1\times3+0\times0 & 1\times4+0\times5\\
2\times3+1\times0 & 2\times4+1\times5
\end{pmatrix}
=
\begin{pmatrix}
3 & 4\\
6 & 13
\end{pmatrix}.
$$

O elemento (2,1) de $LU$ é $2\times3 + 1\times0 = 6$.

### Outras decomposições importantes

- **QR:** $A = QR$, onde $Q$ tem colunas ortonormais e $R$ é triangular superior.
- **Cholesky:** $A = LL^T$, aplicável a matrizes simétricas definidas positivas — é como uma "raiz quadrada matricial".
- **SVD (valores singulares):** $A = U\Sigma V^T$, existe para **qualquer** matriz (mesmo não quadrada) e é onipresente em computação científica.
- **Espectral:** $A = PDP^{-1}$, exige que $A$ seja diagonalizável ($n$ autovetores linearmente independentes).

### Para que servem

Bibliotecas de álgebra linear usam LU, QR e SVD nos bastidores para resolver sistemas lineares, calcular inversas e autovalores com eficiência e estabilidade numérica.

### Erros comuns

- Achar que LU se aplica a qualquer matriz quadrada sem restrições: algumas exigem permutações de linhas (decomposição PA = LU).
- Confundir Cholesky com LU: Cholesky exige simétrica definida positiva.
- Achar que SVD só serve para matrizes quadradas: ela existe para matrizes retangulares também.
