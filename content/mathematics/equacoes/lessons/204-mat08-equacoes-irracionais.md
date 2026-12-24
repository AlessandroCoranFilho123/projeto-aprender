---
skill: mat08-equacoes-irracionais
title: "Equações irracionais"
---

Uma **equação irracional** é uma equação em que a incógnita aparece **dentro de um radicando**, como $\sqrt{x} = 5$ ou $\sqrt{x + 3} = x - 3$. O nome vem de "radical": é a raiz que está incomodando. A estratégia padrão é **eliminar a raiz elevando os dois lados ao quadrado** — mas essa operação tem um defeito sério que precisa ser conhecido antes de usá-la: ela pode gerar **raízes estranhas** (soluções que satisfazem a equação elevada ao quadrado, mas não a equação original).

### Notação e domínio

A raiz quadrada $\sqrt{A}$ só existe nos reais quando $A \geq 0$. Isso impõe uma **condição de existência** (domínio) que vem **antes** de qualquer cálculo:

$$
\sqrt{x - 4} \text{ exige } x - 4 \geq 0 \iff x \geq 4.
$$

Outra propriedade essencial, e fonte clássica de erro:

$$
\sqrt{x^2} = |x| \qquad \text{(e não } x\text{)},
$$

pois o resultado de uma raiz quadrada é sempre **não negativo**: $\sqrt{(-7)^2} = \sqrt{49} = 7 = |-7|$.

### Por que elevar ao quadrado pode mentir

Elevar ao quadrado é uma operação **não inversível**: $3$ e $-3$ têm o mesmo quadrado. Então, de $A = B$ pode-se concluir $A^2 = B^2$, mas **não** necessariamente o contrário. Em equações, o efeito prático é: a equação quadrática obtida pode ter soluções que não eram solução da original.

Exemplo mínimo: $\sqrt{x} = x - 2$. Elevando ao quadrado: $x = x^2 - 4x + 4$, ou seja, $x^2 - 5x + 4 = 0$, com raízes $x = 1$ e $x = 4$. Testando na original:

- $x = 4$: $\sqrt{4} = 2$ e $4 - 2 = 2$ ✓ — solução válida.
- $x = 1$: $\sqrt{1} = 1$, mas $1 - 2 = -1$ ✗ — **raiz estranha** (o quadrado "esqueceu" que o lado direito era negativo).

Conclusão: em equações irracionais, **verificar toda solução é obrigatório**, não opcional.

### O roteiro

1. **Domínio:** imponha as condições de existência dos radicandos (radicando $\geq 0$) e, quando o lado direito de $\sqrt{A} = B$ é uma expressão com $x$, anote também $B \geq 0$ (uma raiz quadrada nunca é negativa).
2. **Eleve ao quadrado** os dois lados (ou isole o radical e eleve, se houver dois radicais).
3. Resolva a equação resultante (geralmente de primeiro ou segundo grau — use os skills anteriores).
4. **Verifique cada solução** na equação original (ou descarte as que violam as condições do passo 1).

### Exemplos passo a passo

**Exemplo 1.** Resolva $\sqrt{x} = 5$.

1. Domínio: $x \geq 0$.
2. Eleve ao quadrado: $x = 25$.
3. Verificação: $\sqrt{25} = 5$ ✓. Solução: $x = 25$.

**Exemplo 2.** Resolva $\sqrt{2x} = 6$.

1. Domínio: $2x \geq 0$, ou seja, $x \geq 0$.
2. Eleve ao quadrado: $2x = 36$.
3. Divida por $2$: $x = 18$.
4. Verificação: $\sqrt{2 \times 18} = \sqrt{36} = 6$ ✓.

**Exemplo 3 (com raiz estranha).** Resolva $\sqrt{x + 3} = x - 3$.

1. Condições: radicando $x + 3 \geq 0$ e lado direito $x - 3 \geq 0$, ou seja, $x \geq 3$.
2. Eleve ao quadrado: $x + 3 = (x - 3)^2 = x^2 - 6x + 9$.
3. Organize: $x^2 - 7x + 6 = 0$. Fatore (soma $7$, produto $6$: são $1$ e $6$): $(x - 1)(x - 6) = 0$, logo $x = 1$ ou $x = 6$.
4. Verifique:
   - $x = 6$: $\sqrt{9} = 3$ e $6 - 3 = 3$ ✓ — **solução válida**;
   - $x = 1$: $\sqrt{4} = 2$ e $1 - 3 = -2$ ✗ — **raiz estranha** (e já sabia: $1 < 3$ viola o domínio).

Conjunto-solução: $\{6\}$.

**Exemplo 4 (dois radicais).** Resolva $\sqrt{x + 1} = \sqrt{2x - 3}$.

1. Condições: $x + 1 \geq 0$ e $2x - 3 \geq 0$, ou seja, $x \geq \frac{3}{2}$.
2. Eleve ao quadrado: $x + 1 = 2x - 3$.
3. Isole: $x = 4$.
4. Verificação: $\sqrt{5} = \sqrt{5}$ ✓ (e $4 \geq \frac{3}{2}$, logo está no domínio).

### Radicais de índice maior

A mesma lógica vale para raiz cúbica e outras de índice ímpar: $\sqrt[3]{27} = 3$ (e, diferente da quadrada, $\sqrt[3]{-8} = -2$ — índice ímpar aceita radicando negativo, e elevar ao cubo **não** gera raiz estranha). Em $\sqrt[3]{x - 1} = 2$, eleve ao **cubo**: $x - 1 = 8 \Rightarrow x = 9$. A verificação continua sendo recomendada, mas o perigo das raízes estranhas é próprio do índice par.

### Erros comuns

- **Pular a verificação.** É o erro fatal do tópico: a equação quadrática obtida quase sempre tem uma solução a mais, e só a substituição na original distingue a válida da estranha.
- **Ignorar o domínio.** Anotar $B \geq 0$ em $\sqrt{A} = B$ muitas vezes elimina a raiz estranha **antes** de qualquer teste.
- **Escrever $\sqrt{x^2} = x$.** O certo é $\sqrt{x^2} = |x|$; em $\sqrt{x^2} = 7$, por exemplo, as soluções são $x = \pm 7$ (e não só $x = 7$).
- **Elevar ao quadrado só um lado.** A igualdade é entre os dois lados inteiros: $\sqrt{x+3} = x - 3$ vira $x + 3 = (x-3)^2$ — o lado direito inteiro se elevado, com o sinal correto.
- **Confundir raiz de índice par com ímpar.** $\sqrt{-4}$ não existe em $\mathbb{R}$; $\sqrt[3]{-8} = -2$ existe.

### E agora?

Você já lida com operações que exigem verificação (quadrados, domínio). O próximo skill, **Equações literais**, dá um passo além: em vez de números, as equações trazem **letras como parâmetros** ($ax + b = c$), e a solução sai em função deles — preparando terreno para as equações exponenciais e logarítmicas do nível avançado, onde manipular expressões com letras será rotina.