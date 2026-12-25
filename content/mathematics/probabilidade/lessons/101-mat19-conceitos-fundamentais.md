---
skill: mat19-conceitos-fundamentais
title: "Conceitos fundamentais"
---

Um **experimento aleatório** é aquele cujo resultado não se pode prever com certeza, mas cujos resultados possíveis são conhecidos (ex.: lançar um dado, jogar uma moeda, tirar uma bola de uma urna). É o oposto de um experimento determinístico, como $2 + 2$, que sempre dá $4$.

Para medir a chance de algo acontecer, precisamos primeiro descrever tudo o que pode acontecer e, depois, escolher os resultados que nos interessam.

### Espaço amostral

O **espaço amostral**, denotado por $\Omega$ (Omega), é o conjunto de todos os resultados possíveis de um experimento. Cada elemento de $\Omega$ chama-se **resultado** ou **ponto amostral**.

No lançamento de um dado comum de seis faces:

$$
\Omega = \{1, 2, 3, 4, 5, 6\}
$$

### Evento

Um **evento** é qualquer subconjunto do espaço amostral. Denotamos um evento por letra maiúscula, como $A$ ou $B$, e escrevemos $A \subseteq \Omega$ ("$A$ está contido em $\Omega$").

Exemplo: o evento "sair um número par" no dado é

$$
A = \{2, 4, 6\}
$$

pois esses são os resultados do dado que satisfazem a condição "ser par".

### Probabilidade de um evento (casos equiprováveis)

Quando todos os resultados do espaço amostral têm a mesma chance de ocorrer, a probabilidade de um evento $A$ é a razão entre o número de casos favoráveis ($|A|$) e o número de casos possíveis ($|\Omega|$):

$$
P(A) = \frac{|A|}{|\Omega|}
$$

Para o evento "número par" no dado:

$$
P(A) = \frac{|\{2, 4, 6\}|}{|\{1, 2, 3, 4, 5, 6\}|} = \frac{3}{6} = \frac{1}{2} = 50\%
$$

### Exemplo resolvido passo a passo

**Questão.** Lançando um dado comum, qual a probabilidade de sair um número maior que 4?

**Passo 1 — espaço amostral.** $\Omega = \{1, 2, 3, 4, 5, 6\}$, então $|\Omega| = 6$.

**Passo 2 — evento.** Os resultados maiores que 4 são $A = \{5, 6\}$, então $|A| = 2$.

**Passo 3 — probabilidade.**

$$
P(A) = \frac{2}{6} = \frac{1}{3} \approx 33{,}3\%
$$

### Conexões

Este skill define os blocos de construção que toda a trilha de probabilidade usa: espaço amostral (ponto de partida, sem pré-requisito), evento (usado em todas as lições seguintes) e a fórmula de Laplace $P(A)=|A|/|\Omega|$ (reaparece em "Probabilidade simples"). O próximo skill, `mat19-probabilidade-simples`, aplica essa fórmula a mais situações.

### Erros comuns

- Confundir espaço amostral com evento: o espaço amostral é o "universo" de todos os resultados; o evento é um subconjunto dele.
- Esquecer que os resultados precisam ser equiprováveis para usar $P(A)=|A|/|\Omega|$ (num dado viciado, essa fórmula não vale).
- Contar o mesmo resultado duas vezes ao listar o espaço amostral.
