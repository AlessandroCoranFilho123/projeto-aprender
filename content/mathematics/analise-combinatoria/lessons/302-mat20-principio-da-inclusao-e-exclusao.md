---
skill: mat20-principio-da-inclusao-e-exclusao
title: "Princípio da inclusão e exclusão"
---

O **princípio da inclusão e exclusão** conta o tamanho de uma união de conjuntos evitando a dupla contagem de elementos que pertencem a mais de um conjunto. A ideia é somar os tamanhos individuais e, em seguida, subtrair as interseções que foram contadas a mais.

Neste nível avançado, você deve aplicar a fórmula para dois e três conjuntos e usá-la para contar elementos que satisfazem "pelo menos uma" de várias propriedades.

### Notação

Para dois conjuntos:

$$
|A \cup B| = |A| + |B| - |A \cap B|
$$

A interseção $|A \cap B|$ foi somada duas vezes (uma em $|A|$ e outra em $|B|$), então se subtrai uma vez.

Para três conjuntos:

$$
|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|
$$

### Exemplo passo a passo

Numa turma, 30 estudam inglês, 25 estudam espanhol e 10 estudam ambos. Quantos alunos estudam pelo menos um dos dois idiomas?

1. $|A| = 30$ (inglês), $|B| = 25$ (espanhol), $|A \cap B| = 10$ (ambos).
2. Some os individuais: $30 + 25 = 55$.
3. Os 10 bilíngues foram contados duas vezes, então subtraia a interseção: $55 - 10 = 45$.

$$
|A \cup B| = 30 + 25 - 10 = 45
$$

**45** alunos estudam pelo menos um dos dois idiomas.

### Erros comuns

- **Esquecer de subtrair a interseção.** $30 + 25 = 55$ conta os bilíngues duas vezes e superestima a união.
- **Achar que a fórmula de três conjuntos só subtrai.** Para três conjuntos, depois de subtrair as interseções duplas, se soma a interseção tripla (que foi removida a mais).

---

Este tópico pertence ao tema **Análise combinatória — contagem e possibilidades** e está no nível **avançado**.
