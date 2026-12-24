---
skill: mat05-regra-de-tres-composta
title: "Regra de três composta"
---

A **regra de três composta** resolve problemas com **três ou mais grandezas proporcionais** ligadas a uma incógnita. Exemplos típicos: máquinas, dias e horas por dia produzindo peças; operários, turnos e prazo de uma obra; pessoas, dias e gasto com alimentação.

A ideia é a mesma da regra de três simples — proporções e multiplicação cruzada —, mas cada grandeza é classificada **separadamente** em relação à incógnita.

### O método

1. **Isole a incógnita** e liste as outras grandezas.
2. **Classifique cada grandeza** em relação à incógnita: se, mantendo as demais fixas, o aumento dela provoca **aumento** da incógnita, é **direta**; se provoca **diminuição**, é **inversa**.
3. **Monte a igualdade:** incógnita $=$ valor conhecido $\times$ fator de cada grandeza direta $\times$ fator inverso de cada grandeza inversa. O "fator" de uma grandeza é a razão entre o valor novo e o antigo (direta) ou entre o antigo e o novo (inversa).
4. **Calcule e verifique** o sentido do resultado.

### Exemplo 1 (todas diretas)

2 máquinas idênticas fazem 120 peças em 3 dias. Quantas peças 4 máquinas farão em 6 dias, no mesmo ritmo?

- Peças e máquinas: mais máquinas → mais peças: **direta** → fator $\frac{4}{2}$.
- Peças e dias: mais dias → mais peças: **direta** → fator $\frac{6}{3}$.

$$
x = 120 \times \frac{4}{2} \times \frac{6}{3} = 120 \times 2 \times 2 = 480
$$

**Resposta: 480 peças.** Verificação: cada máquina faz $120 \div 2 \div 3 = 20$ peças por dia; com 4 máquinas em 6 dias: $4 \times 6 \times 20 = 480$ ✓.

### Exemplo 2 (com grandezas inversas)

20 operários, trabalhando 8 h/dia, terminam uma obra em 15 dias. Quantos dias 30 operários, trabalhando 10 h/dia, levam?

A incógnita é o **tempo** (dias):

- Dias e operários: mais operários → **menos** dias: **inversa** → fator $\frac{20}{30}$.
- Dias e horas/dia: mais horas por dia → **menos** dias: **inversa** → fator $\frac{8}{10}$.

$$
d = 15 \times \frac{20}{30} \times \frac{8}{10} = 15 \times \frac{160}{300} = 8
$$

**Resposta: 8 dias.** Verificação de sentido: mais operários e mais horas por dia devem encurtar o prazo — $8 < 15$ ✓.

### Exemplo 3 (misto)

6 impressoras, imprimindo 4 h/dia durante 5 dias, usam 3 resmas de papel. Quantas resmas 10 impressoras, com 6 h/dia durante 4 dias, usam?

Resmas cresce com as três grandezas (mais impressoras, mais horas/dia, mais dias → mais papel): todas **diretas**.

$$
x = 3 \times \frac{10}{6} \times \frac{6}{4} \times \frac{4}{5} = 3 \times \frac{240}{120} = 6
$$

**Resposta: 6 resmas.**

### Erros comuns

- **Classificar todas as grandezas como diretas.** O erro clássico: em problemas com prazo, "mais gente" **reduz** o tempo. Classifique cada grandeza individualmente contra a incógnita.
- **Inverter o fator das grandezas inversas.** Para grandeza inversa, o fator é $\frac{\text{antigo}}{\text{novo}}$; para direta, $\frac{\text{novo}}{\text{antigo}}$.
- **Comparar grandezas entre si em vez de com a incógnita.** A pergunta certa é sempre: "o que acontece com a **incógnita** se eu dobrar só esta grandeza?"
- **Esquecer unidades compatíveis.** Horas por dia com horas por dia; dias com dias. Converta antes (ex.: 1 semana = 7 dias).

### Conexões

Você já monta proporções com duas grandezas (regra de três simples) e sabe reconhecer relações diretas e inversas. A composta generaliza o mesmo teste de sentido para várias grandezas — e o próximo nível do tema usa tudo isso na **divisão proporcional** (distribuir um total em partes proporcionais) e nas **escalas**.