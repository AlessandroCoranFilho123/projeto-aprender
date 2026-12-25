---
skill: mat19-uniao-e-intersecao-de-eventos
title: "União e interseção de eventos"
---

Agora queremos combinar eventos: "A ou B" (pelo menos um deles acontece) e "A e B" (ambos acontecem ao mesmo tempo). O erro mais comum é somar as probabilidades sem cuidar da sobreposição, o que conta resultados duas vezes.

### Notação

- **União** ($A \cup B$, "A ou B"): resultados em que acontece $A$, ou $B$, ou ambos.
- **Interseção** ($A \cap B$, "A e B"): resultados em que acontecem $A$ **e** $B$ ao mesmo tempo.

Regra da adição (para qualquer par de eventos):

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

Subtraímos $P(A \cap B)$ porque essa parte está contida tanto em $P(A)$ quanto em $P(B)$ e seria contada duas vezes.

Se $A$ e $B$ são **mutuamente exclusivos** (não podem ocorrer juntos), então $P(A \cap B) = 0$ e a regra simplifica para:

$$
P(A \cup B) = P(A) + P(B)
$$

### Exemplo resolvido passo a passo

**Questão.** Se $P(A) = 40\%$, $P(B) = 50\%$ e $P(A \text{ e } B) = 10\%$, qual é $P(A \text{ ou } B)$?

**Passo 1 — identificar os dados.** $P(A) = 40\%$, $P(B) = 50\%$, $P(A \cap B) = 10\%$.

**Passo 2 — aplicar a regra da adição.**

$$
P(A \cup B) = 40\% + 50\% - 10\% = 80\%
$$

**Passo 3 — interpretar.** A chance de acontecer pelo menos um dos dois eventos é 80%. Sem subtrair os 10% da interseção, teríamos errado 90%.

### Outro exemplo

**Questão.** $P(A) = 60\%$, $P(B) = 30\%$, $P(A \text{ e } B) = 20\%$. Qual é $P(A \text{ ou } B)$?

$$
P(A \cup B) = 60\% + 30\% - 20\% = 70\%
$$

### Conexões

Este skill depende de `mat19-eventos-complementares` (que já usa a ideia de união com o complemento: $P(A \cup \text{não }A) = 1$). A interseção é o ponto de partida de `mat19-eventos-independentes` (onde $P(A \cap B) = P(A)\times P(B)$) e de `mat19-probabilidade-condicional` (onde $P(A \cap B)$ aparece no numerador).

### Erros comuns

- Somar $P(A) + P(B)$ sem subtrair a interseção quando os eventos não são exclusivos (conta o "e" duas vezes).
- Achar que "A ou B" exclui a possibilidade de ambos acontecerem; em probabilidade, "ou" é inclusivo (um, outro ou ambos).
- Esquecer que eventos mutuamente exclusivos têm interseção vazia ($P(A \cap B) = 0$).
