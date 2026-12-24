---
skill: mat06-descontos-percentuais
title: "Descontos percentuais"
---

Desconto é o aumento rodando ao contrário: em vez de acrescentar uma porcentagem do valor, **tira-se** essa porcentagem do valor original. "Camisa com $25\%$ de desconto" quer dizer: subtraem-se $25\%$ do preço original. O resultado é o **preço final** — que você paga — e o valor descontado é só a economia.

### Caminho 1: calcular o desconto e subtrair

**Exemplo passo a passo.** Uma camisa de R\$ 80,00 com $25\%$ de desconto custa quanto?

1. Desconto: $25\%$ de $80 = 20$. Você economiza R\$ 20,00.
2. Subtraia do original: $80 - 20 = 60$.

$$
80 - 0{,}25 \times 80 = 60
$$

### Caminho 2: o fator de desconto

Se você perde $p\%$ do valor, **mantém** $100\% - p\%$ dele. Logo:

$$
\text{fator de desconto de } p\% = 1 - \frac{p}{100}
$$

No exemplo da camisa:

$$
80 \times \left(1 - \frac{25}{100}\right) = 80 \times 0{,}75 = 60
$$

Ler o desconto como "pagar $75\%$ do preço" costuma ser mais rápido e menos sujeito a erro do que "subtrair um quarto". Alguns fatores úteis:

| Desconto | Fator | Leitura |
|---|---|---|
| $10\%$ | $0{,}9$ | paga nove décimos |
| $20\%$ | $0{,}8$ | paga quatro quintos |
| $30\%$ | $0{,}7$ | paga sete décimos |
| $50\%$ | $0{,}5$ | paga metade |

### Exemplo com número "de promoção"

Um produto de R\$ 150,00 com desconto de $40\%$:

1. Fator: $1 - 0{,}4 = 0{,}6$.
2. Preço final: $150 \times 0{,}6 = 90$.

$$
150 \times 0{,}6 = 90
$$

Conferência pelo outro caminho: $40\%$ de $150 = 60$, e $150 - 60 = 90$. ✓

### Economia × preço final

Preste atenção no que a questão pede. Num produto de R\$ 60,00 com desconto de $30\%$:

- O **preço final** é $60 \times 0{,}7 = 42$.
- A **economia** é $60 \times 0{,}3 = 18$.

Os dois números são corretos — respondem a perguntas diferentes. "Quanto o cliente economiza?" pede $18$; "quanto ele paga?" pede $42$.

### Erros comuns

- **Multiplicar pelo desconto em vez de pelo fator.** Quem faz $150 \times 0{,}4 = 60$ achou o **desconto**, não o preço final ($90$).
- **Somar em vez de subtrair.** Desconto **reduz**: o fator é $1 - \frac{p}{100} < 1$, então o preço final é sempre menor que o original.
- **Responder a pergunta errada.** Preço final e valor da economia não são a mesma coisa (ver acima).
- **Achar que desconto de $50\%$ seguido de $50\%$ zera o preço.** Não zera: sobra $25\%$ do original. Isso será explorado em porcentagens sucessivas.

### Conexões

Aumentos e descontos se combinam (porcentagens sucessivas, skill 204) e podem ser "desfeitos" quando você já conhece o preço final (porcentagem inversa, skill 301).