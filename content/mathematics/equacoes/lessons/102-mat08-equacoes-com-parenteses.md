---
skill: mat08-equacoes-com-parenteses
title: "Equações com parênteses"
---

No skill anterior você resolveu equações diretas como $2x + 5 = 17$. Agora os agrupamentos aparecem: $3(x + 2) = 14$, $5(x - 2) = 3x$. Para resolver, é preciso primeiro **eliminar os parênteses**, e o instrumento que permite isso é a **propriedade distributiva**.

### A propriedade distributiva

A multiplicação "distribui" sobre a soma (ou subtração):

$$
a(b + c) = ab + ac \qquad \text{e} \qquad a(b - c) = ab - ac.
$$

O fator de fora multiplica **cada** termo de dentro. Exemplos numéricos para fixar: $3(10 + 4) = 3 \times 10 + 3 \times 4 = 30 + 12 = 42$, que é o mesmo que $3 \times 14$.

O ponto que mais gera erro é o **sinal**: um menos antes do parênteses inverte os sinais de todos os termos lá dentro.

$$
-2(x - 1) = -2 \cdot x + (-2) \cdot (-1) = -2x + 2
$$

Repare: $-2 \times (-1) = +2$ — menos com menos dá mais.

### O roteiro de resolução

Equações com parênteses seguem sempre a mesma sequência:

1. **Distribuir** (eliminar parênteses).
2. **Reduzir termos semelhantes** de cada lado.
3. **Reunir** os termos com $x$ de um lado e os números do outro.
4. **Isolar** $x$ e **verificar** substituindo na equação original.

### Exemplos passo a passo

**Exemplo 1.** Resolva $2(x + 3) = 14$.

1. Duas saídas: distribuir ($2x + 6 = 14$) ou dividir os dois lados por $2$ ($x + 3 = 7$). Vamos pela segunda, que é mais curta: $x + 3 = 7$.
2. Subtraia $3$ dos dois lados: $x = 4$.
3. Verificação: $2(4 + 3) = 2 \times 7 = 14$ ✓.

**Exemplo 2.** Resolva $2x + 3(x + 1) = 18$.

1. Distribua o $3$: $2x + 3x + 3 = 18$.
2. Reduza: $5x + 3 = 18$.
3. Subtraia $3$: $5x = 15$.
4. Divida por $5$: $x = 3$.
5. Verificação: $2 \times 3 + 3(3 + 1) = 6 + 12 = 18$ ✓.

**Exemplo 3.** Resolva $-2(x - 1) = 2x + 6$ (com o sinal negativo).

1. Distribua o $-2$: $-2x + 2 = 2x + 6$.
2. Some $2x$ aos dois lados: $2 = 4x + 6$.
3. Subtraia $6$: $-4 = 4x$.
4. Divida por $4$: $x = -1$.
5. Verificação: lado esquerdo $-2(-1 - 1) = -2 \times (-2) = 4$; lado direito $2(-1) + 6 = 4$ ✓.

**Exemplo 4.** Resolva $3(2x - 1) = 21$.

1. Distribua: $6x - 3 = 21$.
2. Some $3$: $6x = 24$.
3. Divida por $6$: $x = 4$.
4. Verificação: $3(8 - 1) = 3 \times 7 = 21$ ✓.

### Parênteses aninhados

Quando há um parênteses dentro do outro, comece pelo **mais interno** (a mesma ordem de prioridade das operações numéricas). Resolva $2 - 3[\,x - (1 + x)\,] = 5$... na verdade, antes de calcular, simplifique de dentro para fora: $x - (1 + x) = x - 1 - x = -1$, e a equação vira $2 - 3(-1) = 5$, ou seja, $2 + 3 = 5$ — uma identidade: **qualquer** $x$ resolve. Nem toda equação tem solução única; isso aparece com mais força no skill de equações literais.

### Erros comuns

- **Distribuir para só um termo.** $3(x + 2)$ **não** é $3x + 2$: o $3$ multiplica o $x$ **e** o $2$, dando $3x + 6$.
- **Esquecer de inverter os sinais** quando o parênteses vem precedido de $-$: $-(x - 3) = -x + 3$, nunca $-x - 3$.
- **Distribuir sobre equação em vez de expressão.** A distributiva age sobre o parênteses; os demais termos da equação ficam intactos até o passo de reunir.
- **Errar o sinal de produto.** Em $-2(x - 1)$, o termo $(-2)(-1)$ é $+2$.
- **Pular a verificação.** Com dois níveis de sinal (distribuição + isolamento), é fácil escorregar; substituir na original pega o erro na hora.

### E agora?

Com parênteses dominados, o próximo passo são as **equações com frações** (skill 103), em que os coeficientes vêm na forma $\frac{x}{2} + \frac{x}{4} = 6$ — e a estratégia é prima vizinha: em vez de distribuir, **elimina-se** o que incomoda (os denominadores) multiplicando tudo por um número certo.