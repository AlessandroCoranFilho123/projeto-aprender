---
skill: mat09-inequacoes-exponenciais-e-logaritmicas
title: "Inequações exponenciais e logarítmicas"
---

Uma **inequação exponencial** tem a incógnita no expoente, como $2^x > 8$. Uma **inequação logarítmica** tem a incógnita dentro do logaritmo, como $\log_2 x > 3$. A resolução aproveita que funções exponenciais e logarítmicas com a mesma base são **monótonas**: crescem ou decrescem sempre na mesma direção, o que permite comparar expoentes ou argumentos diretamente.

### Notação e regras fundamentais

Para uma exponencial $a^x \mathrel{\square} b$:

- Se $a > 1$ (exponencial crescente), o sentido se **preserva**: $a^x > a^y \Leftrightarrow x > y$.
- Se $0 < a < 1$ (exponencial decrescente), o sentido se **inverte**: $a^x > a^y \Leftrightarrow x < y$.

Para um logaritmo $\log_a x$, o **domínio exige $x > 0$**: o argumento deve ser estritamente positivo. Se a base $a > 1$, o logaritmo é crescente e o sentido se preserva.

### Exemplo passo a passo

Resolva $2^x > 8$.

Escreva 8 como potência de base 2: $8 = 2^3$. Então:

$$
2^x > 2^3
$$

Como a base $2 > 1$, o sentido se preserva:

$$
x > 3
$$

Resolva agora $(\frac{1}{2})^x < 4$.

Escreva com base 2: $(\frac{1}{2})^x = 2^{-x}$ e $4 = 2^2$. Então:

$$
2^{-x} < 2^2
$$

Como a base $2 > 1$, comparar expoentes preserva o sentido:

$$
-x < 2 \quad\Rightarrow\quad x > -2
$$

Note a inversão implícita: a base original $\frac{1}{2}$ está entre 0 e 1, então o sentido se inverte em relação ao que se faria com base crescente.

Resolva $\log_{10} x < 2$ (logaritmo base 10).

Domínio: $x > 0$. Como a base $10 > 1$, o logaritmo é crescente:

$$
x < 10^2 \quad\Rightarrow\quad x < 100
$$

Juntando com o domínio: $0 < x < 100$, ou $(0, 100)$.

### Erros comuns

- **Esquecer a inversão para base entre 0 e 1:** $(\frac{1}{2})^x < 4$ não dá $x < -2$, mas $x > -2$.
- **Esquecer o domínio do logaritmo:** $\log x < 2$ não é apenas $x < 100$; deve ser $0 < x < 100$, porque $\log$ de número não positivo não existe.
- Tentar aplicar logaritmo em ambos os lados sem verificar se os valores são positivos.

### Conexão com o próximo skill

A ideia de regiões válidas e restrições de domínio leva naturalmente às **inequações com múltiplas variáveis**, onde a solução deixa de ser um intervalo na reta e passa a ser uma região do plano.
