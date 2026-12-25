---
skill: mat30-aritmetica-modular
title: "Aritmética modular"
---

A aritmética modular calcula com restos de divisão, como um relógio de 12 horas que volta ao zero após passar do módulo. Ela aparece em códigos de verificação, calendários e criptografia.

No nível intermediário, você deve combinar esse conceito com os anteriores (congruências, equações diofantinas), escolher o método adequado e justificar cada passagem.

**Neste tópico:** investigar propriedades de operações envolvendo restos de divisões.

### O módulo como ciclo

Trabalhar módulo $n$ significa enxergar os inteiros agrupados em classes pelo resto da divisão por $n$. Escreve-se

$$
a \equiv b \pmod n
$$

quando $a$ e $b$ têm o mesmo resto módulo $n$.

As operações (soma, subtração, multiplicação e potenciação) podem ser feitas classe a classe, e o resultado depende apenas dos restos.

### Último dígito = módulo 10

O último dígito de um número é precisamente seu resto módulo 10.

Exemplo: último dígito de $2^8$.

Os últimos dígitos das potências de 2 formam um ciclo:

$$
2^1=2,\quad 2^2=4,\quad 2^3=8,\quad 2^4=16\equiv6,\quad 2^5=32\equiv2,
$$

ciclo $2, 4, 8, 6$ de período 4. Como $8$ é múltiplo de 4, $2^8$ fecha o ciclo no último elemento:

$$
2^8 \equiv 6 \pmod{10}.
$$

Último dígito: **6**.

### Ciclos de outros números

As potências de 3 módulo 10:

$$
3^1=3,\quad 3^2=9,\quad 3^3=27\equiv7,\quad 3^4=81\equiv1,\quad 3^5\equiv3,
$$

ciclo $3, 9, 7, 1$ de período 4.

### Aplicações

Dígitos verificadores de CPF (módulo 11) e ISBN (módulo 10) usam aritmética modular para detectar erros de digitação via congruências.

### Erros comuns

- Achar que o ciclo dos últimos dígitos depende do número de dígitos: depende apenas da base módulo 10 e do período do número base.
- Esquecer reduzir módulo $n$ a cada etapa em potências grandes, o que deixa os números gigantes desnecessários.
- Achar que todo número tem inverso multiplicativo módulo $n$: só os coprimos com $n$ são invertíveis.
