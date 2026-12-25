---
skill: mat28-ortogonalizacao-de-gram-schmidt
title: "Ortogonalização de Gram-Schmidt"
---

Dada uma base de um espaço vetorial com produto interno, muitas vezes é desejável transformá-la em uma base ortogonal ou ortonormal. Vetores ortonormais simplificam cálculos: as coordenadas de um vetor na base são simplesmente produtos internos com os vetores da base, projeções se tornam diretas e matrizes de mudança de base são ortogonais.

O algoritmo de Gram-Schmidt constrói, a partir de qualquer base linearmente independente $\{v_1, \dots, v_n\}$, uma base ortogonal $\{u_1, \dots, u_n\}$ que gera o mesmo espaço, e depois normaliza cada vetor para obter uma base ortonormal $\{e_1, \dots, e_n\}$. Todo espaço de dimensão finita com produto interno possui, portanto, uma base ortonormal.

Esse processo está intimamente ligado à decomposição QR de uma matriz: se $A$ tem colunas $v_1, \dots, v_n$, então $A = QR$, onde $Q$ tem colunas ortonormais $e_i$ e $R$ é triangular superior contendo os coeficientes de projeção.

### Notação

Seja $\{v_1, \dots, v_n\}$ uma base linearmente independente de um espaço com produto interno. O algoritmo de Gram-Schmidt define recursivamente:

$$
u_1 = v_1,
$$

e, para $k = 2, \dots, n$,

$$
u_k = v_k - \sum_{j=1}^{k-1} \operatorname{proj}_{u_j}(v_k)
      = v_k - \sum_{j=1}^{k-1} \frac{\langle v_k, u_j \rangle}{\langle u_j, u_j \rangle}\, u_j,
$$

onde a projeção ortogonal de $v_k$ sobre $u_j$ é

$$
\operatorname{proj}_{u_j}(v_k) = \frac{\langle v_k, u_j \rangle}{\langle u_j, u_j \rangle}\, u_j.
$$

Cada $u_k$ é ortogonal a todos os $u_1, \dots, u_{k-1}$. Para obter uma base ortonormal, normalize:

$$
e_k = \frac{u_k}{\|u_k\|}, \qquad \|u_k\| = \sqrt{\langle u_k, u_k \rangle}.
$$

A base $\{u_1, \dots, u_n\}$ ortogonal e a base $\{e_1, \dots, e_n\}$ ortonormal geram o mesmo subespaço que $\{v_1, \dots, v_n\}$.

### Exemplo passo a passo

Considere os vetores em $\mathbb{R}^3$:

$$
v_1 = (1, 1, 1), \qquad v_2 = (1, 0, 1).
$$

Eles são linearmente independentes (não são múltiplos um do outro), então formam uma base de um subespaço de dimensão 2. Vamos ortogonalizá-los.

1. Primeiro vetor ortogonal. Defina

$$
u_1 = v_1 = (1, 1, 1).
$$

2. Segundo vetor ortogonal. Calcule os produtos internos necessários:

$$
\langle v_2, u_1 \rangle = 1 \cdot 1 + 0 \cdot 1 + 1 \cdot 1 = 1 + 0 + 1 = 2,
$$

$$
\langle u_1, u_1 \rangle = 1^2 + 1^2 + 1^2 = 3.
$$

A projeção de $v_2$ sobre $u_1$ é

$$
\operatorname{proj}_{u_1}(v_2) = \frac{\langle v_2, u_1 \rangle}{\langle u_1, u_1 \rangle}\, u_1 = \frac{2}{3}\, (1, 1, 1) = \left(\frac{2}{3}, \frac{2}{3}, \frac{2}{3}\right).
$$

Agora subtraia essa projeção de $v_2$:

$$
u_2 = v_2 - \operatorname{proj}_{u_1}(v_2) = (1, 0, 1) - \left(\frac{2}{3}, \frac{2}{3}, \frac{2}{3}\right).
$$

Calcule coordenada a coordenada:

$$
u_2 = \left(1 - \frac{2}{3},\; 0 - \frac{2}{3},\; 1 - \frac{2}{3}\right) = \left(\frac{1}{3}, -\frac{2}{3}, \frac{1}{3}\right).
$$

3. Verificar ortogonalidade.

$$
\langle u_1, u_2 \rangle = 1 \cdot \frac{1}{3} + 1 \cdot \left(-\frac{2}{3}\right) + 1 \cdot \frac{1}{3} = \frac{1}{3} - \frac{2}{3} + \frac{1}{3} = 0
$$

Logo $u_1 \perp u_2$, e $\{u_1, u_2\}$ é uma base ortogonal do mesmo subespaço gerado por $v_1, v_2$.

4. Normalizar para base ortonormal. Calcule a norma de $u_2$:

$$
\|u_2\| = \sqrt{\left(\frac{1}{3}\right)^2 + \left(-\frac{2}{3}\right)^2 + \left(\frac{1}{3}\right)^2}
        = \sqrt{\frac{1}{9} + \frac{4}{9} + \frac{1}{9}}
        = \sqrt{\frac{6}{9}}
        = \sqrt{\frac{2}{3}}.
$$

O vetor ortonormal correspondente é

$$
e_2 = \frac{u_2}{\|u_2\|} = \frac{\left(\frac{1}{3}, -\frac{2}{3}, \frac{1}{3}\right)}{\sqrt{2/3}}.
$$

Para $u_1$, $\|u_1\| = \sqrt{3}$, então $e_1 = \frac{1}{\sqrt{3}}(1,1,1)$. Assim, $\{e_1, e_2\}$ é uma base ortonormal.

### Relação com a decomposição QR

Se montamos a matriz $A$ com $v_1, v_2$ como colunas,

$$
A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \\ 1 & 1 \end{pmatrix},
$$

então $A = QR$, onde $Q$ tem as colunas ortonormais $e_1, e_2$ e $R$ é uma matriz triangular superior $2 \times 2$ cujas entradas são os coeficientes $\langle v_k, e_j \rangle$ usados no algoritmo.

### Erros comuns

- Esquecer de subtrair todas as projeções anteriores: para $u_3$, deve-se subtrair tanto $\operatorname{proj}_{u_1}(v_3)$ quanto $\operatorname{proj}_{u_2}(v_3)$.
- Usar os vetores originais $v_j$ nas projeções em vez dos vetores já ortogonalizados $u_j$: o denominador e a direção da projeção devem ser os $u_j$.
- Esquecer que o algoritmo exige vetores linearmente independentes: se algum $v_k$ estiver no espaço gerado pelos anteriores, resulta $u_k = 0$ e não pode ser normalizado.
- Confundir base ortogonal com base ortonormal: ortogonal apenas exige $\langle u_i, u_j \rangle = 0$; ortonormal exige, além disso, $\|u_i\| = 1$.

### Para aprofundar

A base ortonormal obtida por Gram-Schmidt é a base para projeções ortogonais e para o método dos mínimos quadrados, usado quando um sistema $Ax = b$ não tem solução exata. A decomposição QR associada é uma ferramenta central em computação numérica.
