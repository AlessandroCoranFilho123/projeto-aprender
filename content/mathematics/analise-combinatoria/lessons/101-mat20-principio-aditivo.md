---
skill: mat20-principio-aditivo
title: "Princípio aditivo"
---

O **princípio aditivo** (ou princípio da soma) é a regra de contagem para quando você tem alternativas **mutuamente exclusivas**: escolher uma delas impede escolher as outras. Em vez de enumerar todas as possibilidades uma a uma, você soma as contagens de cada caso separado.

Neste nível básico, o foco é reconhecer a palavra-chave **"ou"** entre casos que não se sobrepõem e aplicar a soma com segurança.

### Notação

Se há $m$ maneiras de realizar a alternativa A e $n$ maneiras de realizar a alternativa B, e A e B não podem acontecer ao mesmo tempo, então o número total de maneiras de escolher **uma delas** é:

$$
m + n
$$

A regra se estende a mais de dois casos: some as contagens de todos os casos mutuamente exclusivos.

### Exemplo passo a passo

Uma jornada pode ser feita por **3 rotas de carro** ou **2 rotas de ônibus**. De quantas maneiras se pode fazer a jornada?

1. Caso carro: 3 rotas possíveis.
2. Caso ônibus: 2 rotas possíveis.
3. Os casos são exclusivos (você escolhe carro **ou** ônibus, não os dois ao mesmo tempo).
4. Aplique o princípio aditivo: $3 + 2 = 5$.

$$
3 + 2 = 5
$$

Há **5** maneiras de fazer a jornada.

### Erros comuns

- **Somar casos que não são exclusivos.** Se um aluno faz matemática **ou** física, mas alguns fazem ambas, somar $4 + 5$ conta os que fazem as duas disciplinas duas vezes. Nesses casos entra o princípio da inclusão e exclusão (skill avançado), não o simples princípio aditivo.
- **Usar o princípio aditivo para etapas sequenciais.** Se a escolha tem etapas ("escolha X **e depois** escolha Y"), as opções se multiplicam, não somam — esse é o princípio multiplicativo (skill `mat20-principio-multiplicativo`).

---

Este tópico pertence ao tema **Análise combinatória — contagem e possibilidades** e está no nível **básico**.
