---
skill: mat08-equacoes-exponenciais
title: "Equações exponenciais"
---

Nas equações que você resolveu até aqui, a incógnita estava na **base**: $3x = 27$, $x^2 - 5x + 6 = 0$. Nas **equações exponenciais**, ela está no **expoente**: $2^x = 8$, $4^x = 2^{x+2}$. O problema muda de natureza — não existe "fórmula de Bhaskara para expoente" — mas existe um princípio único que resolve quase tudo: **a função exponencial é injetora**.

### Notação e o princípio da injetividade

Uma equação exponencial tem a forma $a^{f(x)} = a^{g(x)}$ (ou mais geral, igualdade entre potências de bases relacionadas). Para bases $a > 0$ com $a \neq 1$, vale:

$$
a^{u} = a^{v} \iff u = v.
$$

O sentido "$\Leftarrow$" é imediato (mesma base, mesmos expoentes, mesmo valor); o sentido "$\Rightarrow$" é o teorema: funções exponenciais de base fixa nunca assumem o mesmo valor duas vezes (são estritamente crescentes quando $a > 1$ e estritamente decrescentes quando $0 < a < 1$). Em linguagem direta: **se as bases são iguais (e válidas), os expoentes também precisam ser iguais**.

### Propriedades de potências que você vai usar

1. $a^m \cdot a^n = a^{m+n}$ (produtos somam expoentes).
2. $\frac{a^m}{a^n} = a^{m-n}$.
3. $(a^m)^n = a^{mn}$ (potência de potência multiplica expoentes).
4. $a^{-n} = \frac{1}{a^n}$ (expoente negativo inverte a base).
5. $a^0 = 1$ (para $a \neq 0$).
6. $a^{1/n} = \sqrt[n]{a}$.

O jogo geral: **reescrever os dois lados como potências de uma mesma base** e igualar expoentes. Números "feios" quase sempre são potências disfarçadas: $8 = 2^3$, $81 = 3^4$, $32 = 2^5$, $\frac{1}{8} = 2^{-3}$, $27 = 3^3$, $64 = 2^6 = 4^3 = 8^2$.

### Exemplos passo a passo

**Exemplo 1.** Resolva $2^x = 8$.

1. Reescreva o lado direito como potência de $2$: $8 = 2^3$.
2. Iguale bases: $2^x = 2^3$.
3. Igualar expoentes: $x = 3$.
4. Verificação: $2^3 = 8$ ✓.

**Exemplo 2 (expoente negativo).** Resolva $2^{-x} = \frac{1}{8}$.

1. $\frac{1}{8} = \frac{1}{2^3} = 2^{-3}$.
2. $2^{-x} = 2^{-3} \Rightarrow -x = -3 \Rightarrow x = 3$.
3. Verificação: $2^{-3} = \frac{1}{8}$ ✓.

**Exemplo 3 (expoente como expressão).** Resolva $2^{x+1} = 32$.

1. $32 = 2^5$.
2. $x + 1 = 5 \Rightarrow x = 4$.
3. Verificação: $2^{4+1} = 2^5 = 32$ ✓.

**Exemplo 4 (soma de potências iguais).** Resolva $2^x + 2^x = 32$.

1. Os dois termos são iguais: $2^x + 2^x = 2 \cdot 2^x = 2^1 \cdot 2^x = 2^{x+1}$ (propriedade 1).
2. $32 = 2^5$, logo $2^{x+1} = 2^5 \Rightarrow x + 1 = 5 \Rightarrow x = 4$.
3. Verificação: $2^4 + 2^4 = 16 + 16 = 32$ ✓.

**Exemplo 5 (bases diferentes da mesma família).** Resolva $27^x = 3^{x+4}$.

1. Não dá para igualar $27$ com $3$ diretamente — mas $27 = 3^3$, logo $27^x = (3^3)^x = 3^{3x}$ (propriedade 3).
2. A equação vira $3^{3x} = 3^{x+4}$.
3. Igualar expoentes: $3x = x + 4 \Rightarrow 2x = 4 \Rightarrow x = 2$.
4. Verificação: $27^2 = 729$ e $3^{2+4} = 3^6 = 729$ ✓.

O mesmo vale quando um lado tem base composta: em $4^x = 2^{x+2}$, escreva $4^x = (2^2)^x = 2^{2x}$, e $2x = x + 2$ dá $x = 2$.

### Quando as bases não se alinham

Se não existe base comum (ex.: $2^x = 5$), a equação **não se resolve por igualação de expoentes** — é preciso o instrumento certo: os **logaritmos** (próximo skill), que são exatamente a operação que "desce" o expoente: $2^x = 5 \iff x = \log_2 5$. Guarde essa ponte.

### Erros comuns

- **Igualar bases sem verificar a validade.** $a^u = a^v \Rightarrow u = v$ exige $a > 0$ e $a \neq 1$. Com $a = 1$, toda potência vale $1$ e a implicação falha ($1^2 = 1^3$ não implica $2 = 3$).
- **Trocar a propriedade de potências.** $(2^3)^2 = 2^6$, não $2^5$: potência de potência **multiplica** expoentes; produto **soma**.
- **Esquecer o expoente negativo.** $2^{-x} = \frac{1}{8}$ não dá $x = -3$: $\frac{1}{8} = 2^{-3}$, então $-x = -3$ e $x = 3$.
- **"Chutar" sem justificar.** Dizer que $x = 3$ "parece certo" não é resolução; o caminho é reescrever os dois lados na mesma base e igualar expoentes.
- **Perder solução em exponenciais com fator comum.** Em $2^x + 2^x = 32$ cabe tentar $x = 4$ de cabeça; em $4^x - 2^x = 0$ (fatorando $2^x(2^x - 1) = 0$) é preciso lembrar que $2^x$ nunca é zero — e a única solução vem de $2^x = 1$, ou seja, $x = 0$.

### E agora?

Cada equação exponencial $a^x = b$ tem solução $x = \log_a b$ — o **logaritmo** de $b$ na base $a$. O próximo skill, **Equações logarítmicas**, inverte o jogo: a incógnita aparece dentro do logaritmo, e as propriedades dos logaritmos (logaritmo do produto, do quociente, da potência) cumprem o papel que as propriedades de potências cumprem aqui.