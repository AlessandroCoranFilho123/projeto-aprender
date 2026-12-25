---
skill: mat19-eventos-complementares
title: "Eventos complementares"
---

Às vezes é mais fácil contar o evento que **não** queremos do que o que queremos. O evento complementar de $A$ é "não $A$": tudo o que acontece no espaço amostral exceto os resultados de $A$.

Como um dos dois (ou $A$ acontece, ou não acontece) ocorre com certeza, as probabilidades somam 1.

### Notação

O complemento de $A$ se lê "não $A$" e pode ser escrito como $\overline{A}$, $A^c$ ou $\neg A$. A regra fundamental é:

$$
P(\text{não }A) = 1 - P(A)
$$

Equivalentemente:

$$
P(A) + P(\text{não }A) = 1
$$

### Exemplo resolvido passo a passo

**Questão.** Se a probabilidade de chover amanhã é 45%, qual a probabilidade de não chover?

**Passo 1 — identificar $P(A)$.** $P(\text{chuva}) = 45\% = 0{,}45$.

**Passo 2 — aplicar a regra do complemento.**

$$
P(\text{não chove}) = 1 - 0{,}45 = 0{,}55 = 55\%
$$

### Outro exemplo

**Questão.** No lançamento de um dado, $P(\text{sair par}) = 50\%$. Qual a probabilidade de não sair par?

$$
P(\text{não par}) = 1 - 50\% = 50\%
$$

(Impareis e pares dividem o dado igualmente, o que confere o cálculo.)

### Conexões

Este skill depende diretamente de `mat19-probabilidade-simples` (precisa de um $P(A)$ calculado). O complemento é a ferramenta-chave para eventos do tipo "pelo menos um" (ex.: pelo menos uma menina em uma família de 2 filhos), pois $1 - P(\text{nenhum})$ costuma ser muito mais fácil de calcular do que somar todos os casos favoráveis. É usado em `mat19-uniao-e-intersecao-de-eventos` e aparece nas lições avançadas.

### Erros comuns

- Achar que o complemento de "todos aprovados" é "todos reprovados": na verdade, o complemento é "ao menos um reprovado" (qualquer situação que não seja todos aprovados).
- Esquecer que $P(A)$ e $P(\text{não }A)$ somam 1, não 100% "por acaso" — é uma consequência de cobrirem todo o espaço amostral sem sobreposição.
- Aplicar o complemento a eventos que não são mutuamente exclusivos/exaustivos.
