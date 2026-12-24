---
skill: mat02-numeros-irracionais
title: "Números irracionais"
---

No skill anterior você viu que todo decimal finito ou periódico é racional. Mas e os decimais **infinitos que nunca periodizam**? Eles existem, têm posição exata na reta numérica e não cabem em nenhuma fração de inteiros. Esses números são os **irracionais**. Nesta lição você vai ver a definição, os dois exemplos clássicos ($\sqrt{2}$ e $\pi$), por que $\sqrt{2}$ é irracional e como estimar sua raiz entre inteiros consecutivos.

### A definição

Um número real é **irracional** quando **não** pode ser escrito na forma $\frac{a}{b}$ com $a, b$ inteiros e $b \ne 0$. Em decimal, um irracional é sempre:

- **infinito** (não termina), e
- **não periódico** (nenhum bloco de algarismos se repete para sempre).

Juntos, racionais e irracionais formam os números reais — o assunto do próximo skill. Por enquanto, os exemplos clássicos bastam:

- $\sqrt{2} \approx 1{,}41421\ldots$ — a raiz quadrada de $2$;
- $\pi \approx 3{,}14159\ldots$ — a razão entre o comprimento de uma circunferência e o seu diâmetro;
- $\sqrt{3}$, $\sqrt{5}$, $e$ e outros.

### Por que $\sqrt{2}$ é irracional (o argumento, em esboço)

A demonstração clássica é **por contradição**, atribuída aos pitagóricos. A ideia, passo a passo:

1. Suponha, ao contrário, que $\sqrt{2}$ seja racional e escrito em **forma irredutível**: $\sqrt{2} = \frac{p}{q}$, com $p$ e $q$ inteiros sem fator comum.
2. Quadrando os dois lados: $2 = \frac{p^2}{q^2}$, ou seja, $p^2 = 2q^2$.
3. Então $p^2$ é **par** (é o dobro de um inteiro). Se $p$ fosse ímpar, $p^2$ seria ímpar; logo $p$ é par: $p = 2k$.
4. Substituindo: $(2k)^2 = 2q^2 \Rightarrow 4k^2 = 2q^2 \Rightarrow q^2 = 2k^2$. Pelo mesmo argumento do passo 3, $q$ também é par.
5. Mas se $p$ **e** $q$ são ambos pares, ambos são divisíveis por $2$ — contradição com a suposição de que $\frac{p}{q}$ é irredutível.

Logo a suposição caiu: $\sqrt{2}$ não é fração de inteiros, é irracional. (Guarde o esqueleto do argumento: "supor racional → os dois caem no mesmo fator → contradição".)

### Estimando $\sqrt{2}$ entre inteiros

Você não precisa de décimas para saber onde $\sqrt{2}$ mora: **quadrados** bastam.

- $1^2 = 1 < 2 < 4 = 2^2$, e como a função raiz preserva comparações: $1 < \sqrt{2} < 2$.

Para afunilar, teste decimais elevando ao quadrado:

- $1{,}4^2 = 1{,}96 < 2$ e $1{,}5^2 = 2{,}25 > 2$, logo $1{,}4 < \sqrt{2} < 1{,}5$.
- $1{,}41^2 = 1{,}9881 < 2$ e $1{,}42^2 = 2{,}0164 > 2$, logo $1{,}41 < \sqrt{2} < 1{,}42$.

Esse processo pode continuar para sempre — os intervalos encolhem, mas nenhum decimal finito "pega" $\sqrt{2}$ exato. É a cara do irracional.

### $\pi$: o outro clássico

$\pi$ é a constante que relaciona circunferência e diâmetro: para qualquer circunferência,

$$
\pi = \frac{\text{comprimento}}{\text{diâmetro}}
$$

$\pi$ também é irracional (demonstração mais difícil, do século XVIII): sua escrita decimal é infinita e não periódica. Cuidado com armadilhas comuns:

- $22/7 \approx 3{,}142857\ldots$ é **aproximação**, não é $\pi$ ($\pi \approx 3{,}14159\ldots$). Note que $22/7$ é racional — e mesmo assim não vale $\pi$.
- $3{,}14$ é aproximação decimal; o símbolo $\pi$ representa o número exato.

### Exemplos

**Exemplo 1.** Classifique: $\sqrt{9}$, $\sqrt{5}$, $0{,}25$, $\pi$.

- $\sqrt{9} = 3$: **racional** (raiz exata de quadrado perfeito).
- $\sqrt{5} \approx 2{,}2360\ldots$: **irracional** ($5$ não é quadrado perfeito).
- $0{,}25 = \frac{1}{4}$: **racional** (decimal finito).
- $\pi$: **irracional**.

**Exemplo 2.** Entre quais inteiros consecutivos está $\sqrt{2}$?

$1^2 = 1 < 2 < 4 = 2^2$, logo $\sqrt{2}$ está entre $1$ e $2$. (Conferindo: $\sqrt{2} \approx 1{,}41$.)

**Exemplo 3.** Uma aproximação decimal de $\sqrt{2}$ entre as opções $1{,}25$, $1{,}41$, $1{,}5$ e $1{,}73$:

Como $1{,}4 < \sqrt{2} < 1{,}42$ (passo anterior), a opção $1{,}41$ é a aproximação correta. ($1{,}73$ é aproximação de $\sqrt{3}$; $1{,}25$ e $1{,}5$ são racionais distantes demais.)

### Erros comuns

- **Achar que toda raiz quadrada é irracional**: $\sqrt{4} = 2$, $\sqrt{9} = 3$, $\sqrt{16} = 4$ — raízes de quadrados perfeitos são racionais (até inteiras).
- **Achar que todo decimal infinito é irracional**: $0{,}333\ldots$ é infinito mas periódico, logo racional ($= \frac{1}{3}$).
- **Tratar $22/7$ ou $3{,}14$ como "o" $\pi$**: são aproximações racionais; $\pi$ em si é irracional.
- **Confundir irracional com "não existe na reta"**: $\sqrt{2}$ é o comprimento da diagonal do quadrado de lado $1$ (Pitágoras: $1^2 + 1^2 = 2$) — existe, mede algo e ocupa uma posição exata na reta.
- **Somar um racional com um irracional e esperar racional**: a soma $2 + \sqrt{2}$ é sempre irracional (se fosse $\frac{a}{b}$, isolando $\sqrt{2}$ ele seria fração de inteiros — contradição).

### E agora?

Racionais e irracionais cabem todos na mesma reta, ponto a ponto: é o conjunto dos **números reais (ℝ)**, o próximo skill desta trilha.
