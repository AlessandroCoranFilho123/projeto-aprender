---
skill: mat09-inequacoes-fracionarias
title: "Inequações fracionárias"
---

Uma **inequação fracionária** é uma desigualdade em que a incógnita aparece no denominador (ou no numerador e no denominador), como $\dfrac{x-1}{x-2} > 0$. O principal ponto de atenção é o **domínio**: valores que anulam o denominador devem ser excluídos, porque divisão por zero não existe. Para resolver, usamos o **teorema do sinal** (tabela de sinais) a partir dos pontos críticos: as raízes do numerador e do denominador.

### Notação e método de resolução

Dada $\dfrac{P(x)}{Q(x)} \mathrel{\square} 0$:

1. **Determine o domínio:** exclua todos os valores de $x$ que anulam $Q(x)$.
2. **Encontre os pontos críticos:** raízes de $P(x) = 0$ (sinal pode trocar ali) e raízes de $Q(x) = 0$ (expressão não definida, sinal também pode trocar).
3. Monte a tabela de sinais: no intervalo mais à esquerda, avalie o sinal de cada fator; em cada ponto crítico, o sinal pode trocar se o fator tiver multiplicidade ímpar.
4. Escolha os intervalos onde o sinal da fração coincide com a desigualdade desejada, excluindo sempre os pontos onde $Q(x) = 0$.

### Exemplo passo a passo

Resolva $\dfrac{x-1}{x-2} > 0$.

1. Domínio: $x - 2 \neq 0$, então $x \neq 2$. O 2 fica sempre de fora.
2. Pontos críticos: numerador zero em $x = 1$; denominador zero em $x = 2$.
3. Tabela de sinais (fatores $x-1$ e $x-2$):

| Intervalo | Sinal de $x-1$ | Sinal de $x-2$ | Sinal do quociente |
|---|---|---|---|
| $x < 1$ | $-$ | $-$ | $+$ |
| $1 < x < 2$ | $+$ | $-$ | $-$ |
| $x > 2$ | $+$ | $+$ | $+$ |

4. Queremos $> 0$: os intervalos com sinal $+$ são $x < 1$ e $x > 2$, excluindo $x = 2$ (já excluído pelo domínio).

Solução: $x < 1$ ou $x > 2$, ou $(-\infty, 1) \cup (2, +\infty)$.

Outro exemplo: resolva $\dfrac{x-3}{x+1} \leq 0$.

1. Domínio: $x \neq -1$.
2. Pontos críticos: $x = 3$ (numerador) e $x = -1$ (denominador).
3. Tabela de sinais:

| Intervalo | Sinal de $x-3$ | Sinal de $x+1$ | Sinal do quociente |
|---|---|---|---|
| $x < -1$ | $-$ | $-$ | $+$ |
| $-1 < x < 3$ | $-$ | $+$ | $-$ |
| $x > 3$ | $+$ | $+$ | $+$ |

4. Queremos $\leq 0$: o intervalo com sinal $-$ é $-1 < x < 3$. O ponto $x = 3$ entra (faz o numerador zero, e a desigualdade é não estrita). O ponto $x = -1$ fica de fora (denominador).

Solução: $(-1, 3]$.

### Erros comuns

- **Multiplicar cruzado sem conhecer o sinal do denominador:** se o denominador for negativo, o sentido da desigualdade se inverte. Por isso se usa a tabela de sinais em vez de multiplicar diretamente.
- **Esquecer de excluir o zero do denominador:** o ponto onde $Q(x) = 0$ nunca pertence à solução, mesmo que a desigualdade seja $\leq$ ou $\geq$.
- **Incluir o denominador no conjunto-solução:** a expressão não existe ali, então não pode ser solução.

### Conexão com o próximo skill

A tabela de sinais e a exclusão de pontos críticos são a base para inequações **modulares**, onde o módulo cria comportamentos diferentes em cada lado de um ponto de corte, exigindo análise caso a caso.
