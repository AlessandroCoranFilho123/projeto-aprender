---
skill: mat08-equacoes-biquadradas
title: "Equações biquadradas"
---

Uma **equação biquadrada** é uma equação do quarto grau com a forma

$$
ax^4 + bx^2 + c = 0 \qquad \text{com} \qquad a \neq 0,
$$

ou seja, só aparecem potências **pares** da incógnita: quarta e segunda (e, eventualmente, o termo constante). Exemplos: $x^4 - 16 = 0$, $x^4 - 5x^2 + 4 = 0$, $x^4 + x^2 = 0$.

Parece um problema novo e assustador — mas não é. O truque é transformá-la numa equação do segundo grau, que você já resolve com Bhaskara, usando uma **substituição**.

### A substituição $y = x^2$

Repare que $x^4 = (x^2)^2$. Definindo $y = x^2$:

$$
ax^4 + bx^2 + c = 0 \quad\Longrightarrow\quad ay^2 + by + c = 0,
$$

uma equação **quadrática em $y$**. O roteiro completo:

1. Substitua $y = x^2$ e resolva a quadrática em $y$ (fatoração, Bhaskara ou discriminante).
2. Para **cada** valor de $y$ obtido, volte para a equação $x^2 = y$ e discuta os três casos:
   - $y > 0$: $x = \pm\sqrt{y}$ — **duas** raízes reais;
   - $y = 0$: $x = 0$ — **uma** raiz real;
   - $y < 0$: $x^2 = y$ é impossível em $\mathbb{R}$ — **nenhuma** raiz real (não existe número real ao quadrado dando negativo).
3. Liste todas as raízes encontradas.

Uma biquadrada tem, no máximo, **4 raízes reais**: dois valores de $y$, cada um gerando $\pm x$.

### Exemplos passo a passo

**Exemplo 1.** Resolva $x^4 - 16 = 0$.

1. Substitua $y = x^2$: $y^2 - 16 = 0 \Rightarrow y^2 = 16 \Rightarrow y = \pm 4$.
2. Volte para $x$, caso a caso:
   - $y = -4$: $x^2 = -4$ é impossível em $\mathbb{R}$ — nenhuma raiz;
   - $y = 4$: $x^2 = 4 \Rightarrow x = \pm 2$.
3. Verificação: $2^4 = 16$ ✓ e $(-2)^4 = 16$ ✓.

Raízes reais: $2$ e $-2$.

**Exemplo 2.** Resolva $x^4 - 13x^2 + 36 = 0$.

1. Substitua $y = x^2$: $y^2 - 13y + 36 = 0$.
2. Bhaskara: $\Delta = 169 - 144 = 25$, logo $y = \frac{13 \pm 5}{2}$, ou seja, $y = 9$ ou $y = 4$.
3. Volte para $x$:
   - $x^2 = 9 \Rightarrow x = \pm 3$;
   - $x^2 = 4 \Rightarrow x = \pm 2$.
4. Quatro raízes reais: $-3, -2, 2, 3$. Verificação de uma delas: $3^4 - 13 \times 3^2 + 36 = 81 - 117 + 36 = 0$ ✓.

**Exemplo 3 (o caso-limite $y = 0$).** Resolva $x^4 + x^2 = 0$.

1. Substitua $y = x^2$: $y^2 + y = 0$.
2. Fatore: $y(y + 1) = 0 \Rightarrow y = 0$ ou $y = -1$.
3. Volte para $x$:
   - $y = 0$: $x^2 = 0 \Rightarrow x = 0$ — **uma raiz real**;
   - $y = -1$: $x^2 = -1$ impossível em $\mathbb{R}$ — nada aqui.
4. Conjunto-solução: $\{0\}$.

Este exemplo é uma armadilha clássica: como $y = 0$ **não é positivo** mas também **não é negativo**, quem decora "y positivo dá duas raízes, y negativo não dá" pode esquecer o caso do zero. A regra completa está no roteiro acima.

**Exemplo 4 (sem raiz real).** Resolva $x^4 + 4 = 0$.

1. Substitua $y = x^2$: $y^2 + 4 = 0 \Rightarrow y^2 = -4$ — sem solução em $\mathbb{R}$ (discriminante $\Delta = 0 - 16 < 0$).
2. Nem preciso voltar para $x$: se não existe $y$ real, não existe $x$ real.
3. Leitura direta: $x^4 \geq 0$ para todo $x$ real, então $x^4 = -4$ é impossível. **Nenhuma raiz real.**

### Biquadradas "disfarçadas"

O mesmo truque serve quando a equação não está na forma óbvia:

- $x^6 - 7x^3 - 8 = 0$: potências $6$ e $3$ — a substituição é $y = x^3$ (o expoente maior é o dobro do menor: $6 = 2 \times 3$). Vale o mesmo raciocínio, com $x = \sqrt[3]{y}$ (raiz cúbica, que existe para qualquer sinal de $y$).
- Equações que só contêm $x^2$ e constantes também são biquadradas "puras" e caem no Exemplo 1.

A condição para o truque é: **todos os expoentes da incógnita devem ser múltiplos de um mesmo número e o expoente maior deve ser o dobro do menor** (para a substituição gerar uma quadrática).

### Erros comuns

- **Aceitar $y$ negativo gerando raiz real.** De $x^2 = -1$ não se tira nada em $\mathbb{R}$; chute "complexo" não é solução numa questão de raízes reais.
- **Esquecer o caso $y = 0$** (Exemplo 3): a raiz $x = 0$ costuma ser justamente a que falta em quem só aplica $\pm\sqrt{y}$.
- **Escrever só $x = \sqrt{y}$** e perder a raiz negativa: $x^2 = y$ com $y > 0$ dá $x = \pm\sqrt{y}$.
- **Trocar a substituição.** Em $x^4 - 5x^2 + 4$, o certo é $y = x^2$ (e não $y = x^4$ nem $y = 2x$): o objetivo é que a equação vire quadrática.
- **Contar raízes de cabeça.** Biquadrada tem no máximo 4 raízes reais, mas pode ter menos: toda raiz não nula vem em par $\pm x$ e o zero, se existir, conta separadamente. O caminho seguro é **listar caso a caso** (cada $y$ positivo gera duas raízes; $y = 0$ gera uma; $y < 0$ não gera nada), nunca decorar a contagem.

### E agora?

Você acabou de usar uma substituição para vencer uma equação de grau 4. A ideia de "trocar o que incomoda por uma letra nova" reaparece no skill de **equações polinomiais de grau superior** (305). Antes disso, o próximo skill — **equações irracionais** — traz outro tipo de armadilha: elevçar os dois lados ao quadrado para eliminar a raiz pode gerar **soluções falsas** (raízes estranhas), e verificar passa a ser obrigatório.