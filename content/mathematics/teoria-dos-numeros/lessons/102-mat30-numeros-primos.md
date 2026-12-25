---
skill: mat30-numeros-primos
title: "Números primos"
---

Depois da divisibilidade, surge a pergunta: quais inteiros não se quebram em fatores menores? Esses são os **números primos**, os "átomos" dos inteiros — todo número maior que 1 se constrói a partir deles.

No nível básico, a prioridade é compreender o significado, reconhecer os elementos envolvidos e resolver casos diretos com segurança.

**Neste tópico:** investigar propriedades e distribuição dos números primos.

### O que é um número primo

Um número primo é um natural maior que 1 que tem **exatamente dois divisores positivos**: 1 e ele mesmo.

- 2, 3, 5, 7, 11, 13, 17, 19 são primos.
- 1 **não** é primo: tem apenas um divisor (ele mesmo).
- 4, 6, 8, 9, 10 são **compostos**: têm mais de dois divisores.

### Como testar se um número é primo

Para decidir se um número $n$ é primo, basta tentar dividi-lo pelos primos até $\sqrt{n}$. Se nenhum dividir, $n$ é primo.

Exemplo: é 97 primo?

$\sqrt{97} \approx 9,8$, então teste os primos 2, 3, 5, 7:

- 97 não é par → não divide por 2.
- $9 + 7 = 16$, não é múltiplo de 3 → não divide por 3.
- Não termina em 0 ou 5 → não divide por 5.
- $97 = 7 \cdot 13 + 6$ → não divide por 7.

Como nenhum primo até $\sqrt{97}$ divide 97, **97 é primo**.

### Fatos importantes

- 2 é o único primo par: todo par maior que 2 é divisível por 2, logo composto.
- Existem infinitos primos (prova de Euclides): se $p_1, \dots, p_m$ fossem todos, então $p_1 \cdot p_2 \cdot \dots \cdot p_m + 1$ teria um fator primo fora da lista.
- Os primos ficam mais raros à medida que os números crescem, mas nunca acabam.

### Erros comuns

- Achar que todo número ímpar é primo: 9, 15, 21, 25, 27, 33, 35, 39, 49, 51 são ímpares e compostos.
- Achar que 1 é primo: ele tem um único divisor, não dois.
- Testar divisão por todos os números até $n$: basta ir até $\sqrt{n}$ e apenas pelos primos.
