---
skill: mat03-fracoes-proprias-improprias-e-aparentes
title: "Frações próprias, impróprias e aparentes"
---

Você já sabe ler e comparar frações. Falta organizar esse mundo em categorias: nem toda fração representa "menos que um inteiro". algumas valem 1, outras valem 2 ou mais. Classificar uma fração como **própria**, **imprópria** ou **aparente** é responder, em uma palavra, quanto ela vale em relação ao inteiro.

### Fração própria: vale menos que 1

Uma fração é **própria** quando o numerador é **menor** que o denominador. Você toma menos partes do que existem:

$$
\frac{3}{4}, \qquad \frac{2}{9}, \qquad \frac{7}{8}
$$

Todas valem menos que 1: $\frac{3}{4}$ é 3 de 4 partes — falta 1 parte para o inteiro. Em uma reta numérica, toda fração própria fica entre 0 e 1.

### Fração imprópria: vale 1 ou mais

Uma fração é **imprópria** quando o numerador é **maior ou igual** ao denominador. Você toma todas as partes (e possivelmente mais):

$$
\frac{7}{3}, \qquad \frac{11}{4}, \qquad \frac{5}{5}
$$

$\frac{7}{3}$ significa 7 partes de um todo dividido em 3: são 2 inteiros inteiros ($\frac{6}{3} = 2$) mais 1 parte de 3, ou seja, $2\frac{1}{3}$. Toda fração imprópria vale **1 ou mais**.

### Fração aparente: vale um número inteiro

Entre as impróprias, há um grupo especial: as **aparentes**, em que o numerador é **múltiplo exato** do denominador. A divisão fecha em um número inteiro — a fração "disfarça" um inteiro:

$$
\frac{5}{5} = 1, \qquad \frac{6}{3} = 2, \qquad \frac{12}{4} = 3, \qquad \frac{15}{5} = 3
$$

Elas "aparentam" ser frações, mas valem inteiros. Observe a hierarquia: **toda aparente é imprópria** (pois o numerador é igual ou maior que o denominador), mas nem toda imprópria é aparente. $\frac{5}{5}$ é aparente — e quem o chama de "imprópria não aparente" errou: $5 \div 5 = 1$ fecha exato.

Já $\frac{7}{3}$ é imprópria **não aparente**: $7 \div 3 = 2$ com resto $1$, então $\frac{7}{3} = 2\frac{1}{3}$ — não fecha em inteiro.

### Classificação na prática

| Fração | Numerador vs. denominador | Valor | Classificação |
|---|---|---|---|
| $\frac{3}{4}$ | $3 < 4$ | $\frac{3}{4} < 1$ | própria |
| $\frac{7}{5}$ | $7 > 5$, não é múltiplo | $1\frac{2}{5}$ | imprópria não aparente |
| $\frac{5}{5}$ | $5 = 5$, múltiplo exato | $1$ | aparente |
| $\frac{12}{4}$ | $12 = 3 \times 4$ | $3$ | aparente |
| $\frac{11}{4}$ | $11 > 4$, resto 3 | $2\frac{3}{4}$ | imprópria não aparente |

O teste é sempre a divisão: divida o numerador pelo denominador.

- Resto zero e quociente 1 (numerador = denominador) → **aparente** (vale 1);
- Resto zero e quociente maior que 1 → **aparente** (vale o quociente);
- Resto não nulo → **imprópria não aparente** (vale o quociente + fração própria);
- Numerador menor que o denominador → **própria**.

### Exemplos

**Exemplo 1.** Classifique $\frac{9}{2}$.

$9 \div 2 = 4$, resto $1$. O numerador é maior que o denominador e a divisão não fecha: $\frac{9}{2}$ é **imprópria não aparente** (vale $4\frac{1}{2}$).

**Exemplo 2.** Quantas unidades inteiras há em $\frac{17}{5}$?

$17 \div 5 = 3$, resto $2$: cabem **3 inteiros** (e sobra $\frac{2}{5}$). Logo $\frac{17}{5} = 3\frac{2}{5}$.

**Exemplo 3.** Escreva três frações aparentes com denominador 6.

Basta o numerador ser múltiplo de 6: $\frac{6}{6} = 1$, $\frac{12}{6} = 2$, $\frac{18}{6} = 3$. (E $\frac{24}{6} = 4$, e assim por diante.)

**Exemplo 4.** A fração $\frac{a}{7}$ é aparente. Que valor pode $a$ valer?

$a$ precisa ser múltiplo de 7: $a \in \{7, 14, 21, 28, \ldots\}$. O menor valor é $a = 7$ (fração $\frac{7}{7} = 1$).

### Erros comuns

- **Chamar $\frac{5}{5}$ de imprópria não aparente.** Ela é imprópria ($5 \ge 5$) **e** aparente: $5 \div 5 = 1$ fecha exato. Aparente é um subtipo de imprópria.
- **Achar que própria pode valer 1 ou mais.** Própria tem numerador menor que denominador: vale **sempre menos que 1**.
- **Confundir "dá para simplificar" com "aparente".** $\frac{15}{45}$ simplifica para $\frac{1}{3}$, mas é **própria** (vale menos que 1). Aparente é sobre o **valor ser inteiro**, não sobre simplificação.
- **Contar inteiros demais.** Em $\frac{11}{4}$, o quociente de $11 \div 4$ é $2$ — há 2 inteiros, não 3. O resto ($3$) vira a parte fracionária $\frac{3}{4}$, nunca um inteiro a mais.
- **Inverter a comparação.** Em frações impróprias, numerador **maior** significa valor **maior** — o "inverso" que vale para as próprias não se aplica aqui da mesma forma; na dúvida, faça a divisão.

### O próximo passo

Quando o numerador é múltiplo do denominador, a fração esconde um inteiro; quando não é, esconde um inteiro **e uma fração própria** — é exatamente essa dupla leitura ($\frac{11}{4} = 2\frac{3}{4}$) que a lição de números mistos vai formalizar. Antes disso, a próxima lição (nível intermediário) ensina a **simplificar** frações usando o que você já sabe sobre divisões exatas.
