---
skill: mat18-desvio-padrao
title: "Desvio padrão"
---

O **desvio padrão** é a raiz quadrada da variância. Como a variância fica em unidades ao quadrado (ex.: cm²), o desvio padrão volta à unidade original dos dados (ex.: cm), tornando-o mais fácil de interpretar.

Esta lição pressupõe a variância (lição anterior, nível 205).

### A fórmula

$$
\sigma = \sqrt{\sigma^2}
$$

Onde $\sigma^2$ é a variância populacional. Ou seja, primeiro calcula-se a variância e depois tira-se a raiz quadrada.

### Exemplo passo a passo

Se a variância de um conjunto é 4:

$$
\sigma = \sqrt{4} = 2
$$

O desvio padrão é 2, na mesma unidade dos dados originais.

Se a variância é 16:

$$
\sigma = \sqrt{16} = 4
$$

Desvio padrão = 4.

Usando o exemplo da lição anterior: conjunto 3, 5, 7, 9 tem variância 5. Seu desvio padrão é:

$$
\sigma = \sqrt{5} \approx 2{,}236
$$

### Como interpretar

- **Desvio padrão pequeno**: os dados estão concentrados perto da média (pequena dispersão).
- **Desvio padrão grande**: os dados estão espalhados longe da média (grande dispersão).
- **Desvio padrão igual a zero**: todos os valores do conjunto são iguais (não há dispersão).

### Erros comuns

- **Confundir variância com desvio padrão.** Variância é o quadrado do desvio; desvio padrão é a raiz da variância. Eles têm unidades diferentes.
- **Achar que desvio padrão pode ser negativo.** É uma raiz quadrada de grandeza não negativa, então é sempre $\ge 0$.
- **Esquecer que desvio padrão 0 significa todos os valores iguais.** Não é "sem dados" nem "média zero".

### Conexões

O desvio padrão fecha o bloco de medidas de dispersão básica (amplitude, variância, desvio padrão). Em seguida vem **Quartis e percentis** (lição 207), que medem posições relativas em vez de dispersão absoluta.
