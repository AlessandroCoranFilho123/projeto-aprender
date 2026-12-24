---
skill: mat08-equacoes-logaritmicas
title: "Equações logarítmicas"
---

O logaritmo é a operação **inversa** da potência: enquanto $2^x = 8$ pergunta "quanto vale a potência de base $2$ que dá $8$?", o logaritmo responde essa pergunta direto: $\log_2 8 = 3$. Nas **equações logarítmicas**, a incógnita aparece **dentro do logaritmo** (como argumento ou até como base), e resolver significa aplicá-lo as propriedades que "desmontam" os logaritmos até sobrar uma equação elementar.

### Notação e definição

Para base $a > 0$, $a \neq 1$ e argumento $x > 0$:

$$
\log_a x = b \iff a^b = x.
$$

A definição é uma ponte de mão dupla: todo logaritmo pode virar potência e vice-versa. Consequências imediatas:

- $\log_a 1 = 0$ (pois $a^0 = 1$).
- $\log_a a = 1$ (pois $a^1 = a$).
- O **argumento é sempre positivo**: $\log_a x$ só existe para $x > 0$. Essa restrição é a chave de todo o tópico — é ela que cria as "raízes estranhas" dos logaritmos, primas das raízes estranhas das equações irracionais (skill 204).

### Propriedades (as mesmas dos expoentes, traduzidas)

Como $\log_a$ desfaz potências, as propriedades de potências viram propriedades de logaritmos (para $x, y > 0$):

1. $\log_a(x \cdot y) = \log_a x + \log_a y$ (logaritmo do produto = soma).
2. $\log_a\left(\frac{x}{y}\right) = \log_a x - \log_a y$ (logaritmo do quociente = diferença).
3. $\log_a(x^n) = n \cdot \log_a x$ (expoente vai para frente).
4. Mudança de base: $\log_a x = \frac{\log x}{\log a}$ (na base que quiser, por exemplo decimal ou natural).

Atenção ao erro espelho: $\log(x + y)$ **não** é $\log x + \log y$ — logaritmo de soma não se decompõe.

### O roteiro

1. **Domínio:** anote as condições de todos os logaritmos (argumento $> 0$; base $> 0$ e $\neq 1$ quando a base é expressão com a incógnita).
2. **Reduce:** use as propriedades para juntar os logaritmos (ou separe), até chegar a um único logaritmo de cada lado — ou a uma equação sem logaritmo, se possível.
3. **Desça o logaritmo:** aplique a definição ($\log_a x = b \iff x = a^b$) ou iguale argumentos quando os dois lados forem logaritmos da mesma base.
4. **Resolva** a equação resultante (primeiro ou segundo grau).
5. **Verifique no domínio:** descarte qualquer solução que torne algum argumento $\leq 0$.

### Exemplos passo a passo

**Exemplo 1 (direto pela definição).** Resolva $\log_2 x = 3$.

1. Pela definição: $x = 2^3 = 8$.
2. Domínio: $x > 0$ ✓ ($8 > 0$).
3. Verificação: $\log_2 8 = 3$ ✓.

**Exemplo 2 (soma de logaritmos).** Resolva $\log_2 x + \log_2(x - 2) = 3$.

1. Domínio: $x > 0$ **e** $x - 2 > 0$, ou seja, $x > 2$.
2. Propriedade 1 (soma = logaritmo do produto): $\log_2\big(x(x-2)\big) = 3$.
3. Definição: $x(x - 2) = 2^3 = 8$, ou seja, $x^2 - 2x - 8 = 0$.
4. Fatore: $(x - 4)(x + 2) = 0 \Rightarrow x = 4$ ou $x = -2$.
5. Domínio: $x = -2$ está fora ($-2 \not> 2$) — **raiz estranha**. Sobra $x = 4$.
6. Verificação: $\log_2 4 + \log_2 2 = 2 + 1 = 3$ ✓.

**Exemplo 3 (base desconhecida).** Resolva $\log_x 27 = 3$.

1. Agora a **base** é a incógnita: as condições são $x > 0$ e $x \neq 1$.
2. Definição: $x^3 = 27 \Rightarrow x = 3$.
3. Condições: $3 > 0$ e $3 \neq 1$ ✓.
4. Verificação: $\log_3 27 = 3$ ✓ (pois $3^3 = 27$).

**Exemplo 4 (argumento quadrático).** Resolva $\log_2(x^2 - 5) = 3$.

1. Domínio: $x^2 - 5 > 0$.
2. Definição: $x^2 - 5 = 2^3 = 8 \Rightarrow x^2 = 13 \Rightarrow x = \pm\sqrt{13}$.
3. Domínio: $(\pm\sqrt{13})^2 - 5 = 13 - 5 = 8 > 0$ ✓ para ambos.
4. Verificação: $\log_2 8 = 3$ ✓ nas duas.

### Equação exponencial × equação logarítmica

Os dois skills são espelhos. A tabela abaixo resume a ponte:

| Equação exponencial | Equação logarítmica |
|---|---|
| $2^x = 8$ | $\log_2 x = 3$ |
| incógnita no expoente | incógnita no argumento |
| resolve-se reescrevendo na mesma base | resolve-se pela definição $x = a^b$ |
| pode não ter solução real (ex.: $2^x = -1$) | exige argumento $> 0$ (domínio!) |

### Erros comuns

- **Ignorar o domínio.** Em $\log_2 x + \log_2(x-2) = 3$, a equação "limpa" tem duas raízes ($4$ e $-2$), mas só $4$ é solução: anotar $x > 2$ **antes** de resolver economiza tempo e evita erro.
- **Decompor logaritmo de soma.** $\log(x + y) \neq \log x + \log y$. A propriedade 1 vale para **produto** dentro do logaritmo, não para soma.
- **Esquecer as condições da base.** Em $\log_x 27 = 3$, a base precisa ser positiva e diferente de $1$ — por isso $x = 3$ é aceito e, em variantes, valores como $x = 1$ seriam rejeitados.
- **Aplicar $\log(x^2) = 2\log x$ sem cuidado.** A identidade vale para $x > 0$; para $x < 0$ seria preciso $\log(x^2) = 2\log|x|$. Em equações, o seguro é trabalhar com o argumento completo.
- **Trocar a direção da definição.** $\log_a x = b$ vira $x = a^b$ (e não $a = x^b$ nem $x = b^a$).

### E agora?

Você já viu, no skill 204, que operações "não inversíveis" (elevar ao quadrado) geram soluções falsas — e que o domínio é a ferramenta de diagnóstico. Nos logs, a história se repete com a restrição argumento $> 0$. O próximo skill, **Equações modulares** (303), apresenta mais uma armadilha: o módulo $|x|$ força a equação a se abrir em **casos**, e cada caso precisa respeitar a sua condição — sem casos a mais e sem casos faltando.