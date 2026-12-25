---
skill: mat24-maximos-e-minimos
title: "Máximos e mínimos"
---

Onde a derivada se anula ou não existe, a função pode mudar de sentido: de crescente para decrescente (máximo local) ou de decrescente para crescente (mínimo local). São os **pontos críticos**, candidatos a extremos.

**Neste tópico:** determinar pontos de máximo e mínimo locais e globais. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **avançado**.

### Notação

- Ponto crítico de $f$: $f'(c) = 0$ ou $f'(c)$ não existe.
- Teste da segunda derivada: se $f'(c) = 0$ e $f''(c) > 0$, então $c$ é mínimo local; se $f''(c) < 0$, então $c$ é máximo local.

### Exemplo passo a passo

Encontre o mínimo de $f(x) = x^2 - 4x + 3$.

$$
f'(x) = 2x - 4
$$

Igualando a zero:

$$
2x - 4 = 0 \quad \Rightarrow \quad x = 2
$$

Verifique a segunda derivada:

$$
f''(x) = 2 > 0
$$

Como $f''(2) > 0$, $x = 2$ é ponto de **mínimo local**. O valor mínimo é $f(2) = 4 - 8 + 3 = -1$.

### Erros comuns

- **Achar que todo ponto crítico é máximo ou mínimo:** alguns são nem um nem outro (exemplo: ponto de sela ou inflexão horizontal).
- **Esquecer os extremos do intervalo:** o máximo absoluto pode estar nas bordas, não apenas nos pontos críticos internos.
- **Confundir máximo local com máximo absoluto:** local é o melhor da vizinhança; absoluto é o melhor de todo o domínio.

### Conexão com o próximo tópico

Com máximo e mínimo definidos, passa-se a **otimização** (skill 303): modelar um problema real e encontrar o valor que maximiza ou minimiza uma grandeza.
