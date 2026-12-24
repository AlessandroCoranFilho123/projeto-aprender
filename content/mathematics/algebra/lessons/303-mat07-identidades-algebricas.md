---
skill: mat07-identidades-algebricas
title: "Identidades algébricas"
---

Até aqui você desenvolveu e fatorou expressões. Este skill dá nome ao que sustenta essas operações: as **identidades algébricas** — igualdades que não valem "para alguns valores", mas **para todos** os valores (onde os dois lados existem). Entender essa distinção é um salto de nível: é a diferença entre calcular e demonstrar.

### Identidade × equação

- **Equação:** igualdade verdadeira apenas para valores específicos das incógnitas. $x + 2 = 5$ vale só para $x = 3$; para $x = 1$ é falsa.
- **Identidade:** igualdade verdadeira para **quaisquer** valores das variáveis (nos domínios onde os dois lados estão definidos). $(a+b)^2 = a^2 + 2ab + b^2$ vale para todos os $a$ e $b$ reais.

Testar valores serve para **desconfiar** (um único contraexemplo derruba a afirmação), mas **não prova** nada: uma identidade exige verificação geral — desenvolver os dois lados e compará-los.

### As identidades dos produtos notáveis

Relidas agora como igualdades universais:

1. **Quadrado da soma:** $(a+b)^2 = a^2 + 2ab + b^2$.
2. **Quadrado da diferença:** $(a-b)^2 = a^2 - 2ab + b^2$.
3. **Diferença de quadrados:** $(a+b)(a-b) = a^2 - b^2$.
4. **Cubo da soma:** $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ — os coeficientes $1, 3, 3, 1$ são as linhas do triângulo de Pascal.
5. **Uma combinação útil:** $(a+b)^2 - (a-b)^2 = 4ab$.

**Verificação da 5** (o tipo de prova que uma identidade pede):

$$
(a^2 + 2ab + b^2) - (a^2 - 2ab + b^2) = a^2 + 2ab + b^2 - a^2 + 2ab - b^2 = 4ab
$$

Os quadrados se cancelam e os termos do meio se somam — vale para todo $a$ e todo $b$.

### Identidades de exponenciação

Do skill de Monômios, agora no estatuto de identidades (com suas condições de domínio):

1. **Produto de mesma base:** $a^m \cdot a^n = a^{m+n}$.
2. **Potência de um produto:** $(a \cdot b)^n = a^n \cdot b^n$ — para expoente natural $n \ge 1$ vale para todos os $a, b$; para expoente **inteiro negativo** é preciso exigir $a \ne 0$ e $b \ne 0$ (não existe elevar zero a expoente negativo).
3. **Potência de um quociente:** $\left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$, com $b \ne 0$.
4. **Expoente zero:** $a^0 = 1$, com $a \ne 0$.
5. **Expoente negativo:** $a^{-n} = \frac{1}{a^n}$, com $a \ne 0$.

### Aplicação: usar a identidade para calcular rápido

**Exemplo 1.** Calcule $(3+1)^2 - (3-1)^2$ sem expandir tudo.

1. Pela identidade $(a+b)^2 - (a-b)^2 = 4ab$, com $a = 3$ e $b = 1$: o valor é $4 \times 3 \times 1 = 12$.
2. **Conferência pelo caminho longo:** $4^2 - 2^2 = 16 - 4 = 12$ ✓.

**Exemplo 2.** Simplifique $(a+b)^2 - (a-b)^2 + 2ab$.

1. Substitua a identidade: $4ab + 2ab$.
2. Resultado: $6ab$.

### Erros comuns

- **Achar que $(a-b)^2 = a^2 - b^2$:** o termo do meio $-2ab$ só desaparece se $a$ ou $b$ for zero. Teste com $a=2, b=1$: $(2-1)^2 = 1$, mas $2^2 - 1^2 = 3$.
- **Confundir identidade com equação:** "$(a+b)^2 = a^2+2ab+b^2$" não é uma equação a resolver — é uma regra sempre válida.
- **"Provar" testando valores:** verificar em três números não prova identidade; um contraexemplo derruba, infinito exemplo não confirma.
- **Aplicar $(ab)^n = a^n b^n$ sem olhar o expoente:** com $n$ negativo e $a = 0$, a identidade falha (os dois lados nem existem). Condições de domínio são parte da identidade.
- **Ignorar $b \ne 0$ em $\left(\frac{a}{b}\right)^n$:** quociente com denominador zero não existe — a identidade pressupõe $b \ne 0$.

### E agora?

Identidades são as "peças" que um manipulador algébrico usa para transformar expressões preservando seu valor. O skill final da trilha, **Manipulação algébrica avançada**, junta tudo — identidades, fatoração e frações — em estratégias para simplificar e resolver problemas complexos.
