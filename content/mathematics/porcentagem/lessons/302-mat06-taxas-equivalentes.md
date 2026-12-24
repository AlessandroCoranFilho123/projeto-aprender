---
skill: mat06-taxas-equivalentes
title: "Taxas equivalentes"
---

Duas taxas são **equivalentes** quando, aplicadas a um mesmo capital, produzem o **mesmo montante** no mesmo período. A pergunta central deste skill é: "$2\%$ ao mês equivale a quanto no período de 2 meses? E $36\%$ ao ano equivale a qual taxa mensal?" A resposta depende de um detalhe decisivo: o regime é de **juros simples** (taxa sempre sobre o capital inicial) ou de **juros compostos** (taxa sobre o montante acumulado)?

### Juros simples: as taxas se somam

No regime simples, a taxa incide sempre sobre o capital inicial. Logo, em $n$ períodos de taxa $i$, a taxa total do período é a soma:

$$
i_{\text{período}} = n \times i
$$

**Exemplo passo a passo.** Uma taxa de $2\%$ ao mês, em 2 meses, equivale a quanto no período?

$$
i_{\text{período}} = 2 \times 2\% = 4\%
$$

E o caminho inverso: $36\%$ **ao ano** equivale, em juros simples, a quanto **ao mês**? Como 1 ano tem 12 meses:

$$
i_{\text{mês}} = \frac{36\%}{12} = 3\% \text{ ao mês}
$$

Conferência: $3\% \times 12 = 36\%$ ao ano. ✓

### Juros compostos: os fatores se multiplicam

No regime composto, cada período transforma o montante pelo fator $(1+i)$, e os fatores se multiplicam (porcentagens sucessivas!). A taxa equivalente para $n$ períodos é:

$$
i_{\text{período}} = (1+i)^n - 1
$$

**Exemplo.** No regime composto, $10\%$ ao mês em 2 meses equivale a quanto no período?

$$
i_{\text{período}} = (1{,}1)^2 - 1 = 1{,}21 - 1 = 21\%
$$

Não é $20\%$: no segundo mês a taxa incide sobre o montante já corrigido ($1{,}1 \times 1{,}1$, e não $1 + 0{,}1 + 0{,}1$).

### Comparando os regimes com o mesmo número

Repare no contraste, com a mesma taxa de $2\%$ ao mês por 2 meses:

- Simples: $2\% + 2\% = 4\%$ no período.
- Composto: $(1{,}02)^2 - 1 = 1{,}0404 - 1 = 4{,}04\%$ no período.

A diferença parece pequena, mas é exatamente o tipo de pegadinha que aparece em provas: **$4{,}04\%$ é a resposta do regime composto**; se o enunciado diz "juros simples", a resposta é $4\%$. Sempre identifique o regime antes de calcular.

Quanto maior o número de períodos, maior a distância entre os regimes: $2\%$ ao mês por 12 meses dá $24\%$ (simples) contra $(1{,}02)^{12} - 1 \approx 26{,}8\%$ (composto).

### Equivalência entre taxas em períodos diferentes (composto)

Taxas equivalentes no regime composto preservam o mesmo montante. Se $i$ é a taxa por período e $n$ é o número de períodos, a taxa do período completo é $(1+i)^n - 1$; o caminho inverso extrai a taxa por período:

$$
i_{\text{período}} = (1 + i_{\text{período completo}})^{1/n} - 1
$$

**Exemplo.** Uma aplicação rende $21\%$ em 2 meses (regime composto). Qual é a taxa mensal equivalente?

$$
i_{\text{mês}} = (1{,}21)^{1/2} - 1 = 1{,}1 - 1 = 10\% \text{ ao mês}
$$

Pois $\sqrt{1{,}21} = 1{,}1$: $21\%$ em 2 meses é exatamente $10\%$ ao mês composto.

### Exemplo completo

Um capital de R\$ 100,00 é aplicado a $10\%$ ao mês (composto) por 2 meses:

1. Fator do período: $(1{,}1)^2 = 1{,}21$.
2. Montante: $100 \times 1{,}21 = 121$.
3. Rendimento: $121 - 100 = 21$ reais — exatamente os $21\%$ da taxa equivalente do período.

### Erros comuns

- **Somar taxas no regime composto.** $10\% + 10\% = 20\%$ está errado no composto: o certo é $(1{,}1)^2 - 1 = 21\%$.
- **Ignorar o regime do enunciado.** A mesma pergunta ("$2\%$ ao mês em 2 meses equivale a?") tem respostas diferentes ($4\%$ ou $4{,}04\%$) conforme o regime.
- **Dividir taxa anual por 12 no regime composto.** A divisão por 12 só vale em juros simples; no composto, a taxa mensal equivalente de $36\%$ ao ano seria $(1{,}36)^{1/12} - 1 \approx 2{,}6\%$, não $3\%$.
- **Confundir taxa do período com taxa por unidade de tempo.** "$21\%$ no período de 2 meses" e "$10\%$ ao mês" descrevem a mesma aplicação no regime composto — mas são grandezas diferentes.

### Conexões

Esta lição fecha o ciclo iniciado nas porcentagens sucessivas: fatores multiplicativos, taxa por período e a fórmula $i_{\text{período}} = (1+i)^n - 1$ são a ponte direta para a lição de **aplicações financeiras** (303), onde juros, inflação, impostos e investimentos aparecem combinados.