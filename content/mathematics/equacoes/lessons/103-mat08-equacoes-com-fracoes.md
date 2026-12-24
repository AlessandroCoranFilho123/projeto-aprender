---
skill: mat08-equacoes-com-fracoes
title: "Equações com frações"
---

Até aqui os coeficientes da incógnita eram inteiros. Agora eles vêm em forma fracionária, como $\frac{x}{2} + \frac{x}{4} = 6$ ou $\frac{x + 1}{2} = 5$. Trabalhar com frações dentro de equações é possível, mas há um atalho mais seguro: **eliminar os denominadores de uma vez só** e reduzir a equação a uma do tipo que você já domina.

### Notação

Uma equação de primeiro grau com coeficientes racionais pode ser escrita na forma

$$
\frac{a}{b}\,x + c = 0 \qquad \text{com} \qquad a, b, c \text{ racionais e } b \neq 0.
$$

A ideia central é a mesma do princípio do equilíbrio do skill 101: **multiplicar os dois lados por um mesmo número não nulo não altera as soluções**. Escolhemos como número o **MMC (mínimo múltiplo comum) dos denominadores** — assim cada denominador "se cancela" em algum termo.

### O roteiro

1. Ache o **MMC dos denominadores**.
2. **Multiplique todos os termos** dos dois lados por esse MMC (todos, sem exceção).
3. Simplifique cada fração: o denominador divide o MMC e sobra um número inteiro.
4. Resolva a equação inteira resultante (distributiva, termos semelhantes, isolar $x$).
5. **Verifique** substituindo na equação original.

### Exemplos passo a passo

**Exemplo 1.** Resolva $\frac{x}{2} + \frac{x}{4} = 6$.

1. Denominadores: $2$ e $4$; MMC $= 4$.
2. Multiplique **cada termo** por $4$: $\frac{4x}{2} + \frac{4x}{4} = 6 \times 4$, ou seja, $2x + x = 24$.
3. Reduza: $3x = 24$.
4. Divida por $3$: $x = 8$.
5. Verificação: $\frac{8}{2} + \frac{8}{4} = 4 + 2 = 6$ ✓.

**Exemplo 2.** Resolva $\frac{x + 1}{2} = 5$.

Aqui só há um denominador, então o "MMC" é ele mesmo:

1. Multiplique os dois lados por $2$: $x + 1 = 10$.
2. Subtraia $1$: $x = 9$.
3. Verificação: $\frac{9 + 1}{2} = \frac{10}{2} = 5$ ✓.

Cuidado: o $2$ multiplica a fração inteira. Se houvesse um termo solto do outro lado, ele também seria multiplicado: em $\frac{x+1}{2} = 5 + x$, o certo é $x + 1 = 10 + 2x$, e não $x + 1 = 10 + x$.

**Exemplo 3.** Resolva $\frac{x}{5} - \frac{x}{10} = 2$.

1. Denominadores: $5$ e $10$; MMC $= 10$.
2. Multiplique cada termo por $10$: $2x - x = 20$.
3. Reduza: $x = 20$ (já isolada).
4. Verificação: $\frac{20}{5} - \frac{20}{10} = 4 - 2 = 2$ ✓.

**Exemplo 4.** Resolva $\frac{3x}{4} = 12$.

1. Multiplique os dois lados por $4$: $3x = 48$.
2. Divida por $3$: $x = 16$.
3. Verificação: $\frac{3 \times 16}{4} = \frac{48}{4} = 12$ ✓.

### Quando a incógnita está no denominador

Se a equação tem $\frac{1}{x}$ ou $\frac{2}{x+1}$, vale a mesma estratégia do MMC — mas antes anote as **restrições**: denominadores nunca são zero. Em $\frac{6}{x} = 2$, por exemplo, exige-se $x \neq 0$; multiplicando por $x$: $6 = 2x$, logo $x = 3$ (que respeita a restrição ✓). No skill de equações irracionais (204) essa ideia de restrição de domínio volta com força.

### Erros comuns

- **Multiplicar só alguns termos pelo MMC.** O $6$ solto de $\frac{x}{2} + \frac{x}{4} = 6$ também é multiplicado: vira $24$, não continua $6$.
- **Trocar o MMC pelo MDC** (ou por qualquer divisor comum). O MMC "limpa" todos os denominadores; o MDC em geral não limpa.
- **Esquecer que a barra agrupa.** Em $\frac{x+1}{2}$, o numerador é $x + 1$ inteiro: ao multiplicar por $2$, cancela-se o denominador todo, não só o $x$.
- **Perder o sinal** ao multiplicar termo a termo (ex.: $\frac{x}{5} - \frac{x}{10}$ com MMC $10$ dá $2x - x$, com o sinal da subtração preservado).
- **Não verificar.** A verificação na equação original (com as frações) é o que confirma que o MMC foi aplicado corretamente.

### E agora?

Você já domina equações de primeiro grau em toda a sua forma: com parênteses, com frações, com a incógnita nos dois lados. O próximo skill muda de patamar: **Equações de segundo grau** (nível intermediário), em que a incógnita aparece elevada ao quadrado — $x^2 - 5x + 6 = 0$ — e a resposta já pode não ser um número único.