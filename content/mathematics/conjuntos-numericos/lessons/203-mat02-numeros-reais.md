---
skill: mat02-numeros-reais
title: "Números reais (ℝ)"
---

Até agora a trilha ampliou os números uma família por vez: naturais → inteiros → racionais → irracionais. O próximo skill junta tudo: os **números reais**. A ideia central é uma só — **a reta numérica é uma linha sem buracos**, e cada ponto dela é ou racional ou irracional. Nesta lição você vai ver a união $\mathbb{R} = \mathbb{Q} \cup \{\text{irracionais}\}$, a densidade de ℚ, os "buracos" que ℚ deixaria e como classificar qualquer número real.

### A definição

$$
\mathbb{R} = \mathbb{Q} \cup \{\text{irracionais}\}
$$

Um número é **real** quando é racional **ou** irracional — não existe terceira opção. Da definição saem inclusões imediatas:

$$
\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}
$$

Ou seja: todo natural é inteiro, todo inteiro é racional e todo racional é real. O que há de novo em ℝ sobre ℚ são exatamente os irracionais: $\sqrt{2}$, $\pi$, $\sqrt{3}$, $e$...

### A reta real: uma linha sem buracos

A reta numérica é a "foto" completa de ℝ: **cada ponto da reta corresponde a um e apenas um número real, e cada número real ocupa um e apenas um ponto**.

Aqui está o ponto conceitual mais importante deste skill: se usássemos só os racionais, a reta teria **buracos**. Veja por quê:

- $\sqrt{2}$ é o comprimento da diagonal de um quadrado de lado $1$ (Pitágoras: $\sqrt{1^2 + 1^2} = \sqrt{2}$). geometricamente, esse comprimento **existe**: dá para abrir um compasso com essa medida a partir de $0$.
- Mas $\sqrt{2}$ não é racional: nenhum decimal finito ou periódico o atinge.
- Logo, o ponto "diagonal do quadrado" fica **vazio** se a reta só tiver pontos racionais — um buraco exatamente ali. O mesmo acontece em $\pi$, $\sqrt{3}$ e numa infinidade de outros pontos.

ℝ é precisamente ℚ **com os buracos tapados** pelos irracionais.

### Densidade: racionais em profusão (e não só eles)

ℚ é **denso** em ℝ: entre quaisquer dois números reais distintos existe sempre um racional — na verdade, infinitos. Truque para achá-los: a **média** de $a$ e $b$, isto é, $\frac{a+b}{2}$, fica entre os dois.

- Entre $0$ e $1$: a média é $\frac{1}{2}$; entre $0$ e $\frac{1}{2}$, a média é $\frac{1}{4}$; e assim por diante, para sempre.
- Entre $1{,}41$ e $1{,}42$ existe o racional $1{,}415$ (média dos dois).

Mas atenção: densidade **não** é "a reta toda é racional". Entre $1{,}41$ e $1{,}42$ também mora o irracional $\sqrt{2} \approx 1{,}4142\ldots$, e entre dois quaisquer reais existe sempre um irracional também. A reta é povoada pelas duas famílias, intercaladas.

### Como classificar um número real

Roteiro prático, nesta ordem:

1. **Dá para escrever como fração de inteiros?** Então é racional (e portanto real).
2. **A escrita decimal é finita ou periódica?** Então é racional.
3. **É raiz de quadrado perfeito?** Então é racional: $\sqrt{144} = 12$.
4. **Decimal infinito sem período, ou raiz não exata?** Então é irracional: $\sqrt{2}$, $\pi$.
5. **Tem $i$ (unidade imaginária)?** Então não é real — é complexo (skill seguinte).

### Exemplos

**Exemplo 1.** Classifique: $0{,}5$, $\sqrt{2}$, $-7$, $\frac{22}{7}$, $\sqrt{144}$.

- $0{,}5 = \frac{1}{2}$: racional, real.
- $\sqrt{2} \approx 1{,}41421\ldots$: irracional, real.
- $-7 = \frac{-7}{1}$: racional (inteiro), real.
- $\frac{22}{7}$: fração de inteiros → racional, real (mesmo que seja só aproximação de $\pi$!).
- $\sqrt{144} = 12$: inteiro → racional, real.

**Exemplo 2.** Onde está $\sqrt{2}$ na reta? Entre $1$ e $2$, mais precisamente entre $1{,}41$ e $1{,}42$ (pois $1{,}41^2 = 1{,}9881 < 2 < 2{,}0164 = 1{,}42^2$). É um ponto "irracional" da reta — e existe.

**Exemplo 3.** Ache um número racional entre $1{,}41$ e $1{,}42$.

A média: $\frac{1{,}41 + 1{,}42}{2} = 1{,}415$, que é decimal finito → racional. ✓

### Erros comuns

- **Achar que ℚ preenche a reta**: entre racionais sempre há "buracos" como $\sqrt{2}$ e $\pi$; só ℝ é contínuo.
- **Confundir densidade com completude**: ℚ é denso, mas não contém todos os pontos da reta.
- **Chamar $\frac{22}{7}$ de irracional por ser aproximação de $\pi$**: $\frac{22}{7}$ é racional; quem é irracional é $\pi$.
- **Achar que todo número com raiz é irracional**: $\sqrt{144} = 12$ é racional.
- **Esquecer que dízima periódica é racional e real**: $0{,}333\ldots = \frac{1}{3}$ está na reta, sem buraco nenhum.

### E agora?

Mesmo ℝ não fecha tudo: a equação $x^2 + 1 = 0$ não tem solução real (nenhum número ao quadrado dá $-1$). A próxima ampliação da trilha — os **números complexos (ℂ)** — resolve isso introduzindo a unidade imaginária $i$.
