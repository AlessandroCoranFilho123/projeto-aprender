---
skill: mat24-continuidade
title: "Continuidade"
---

Uma função é **contínua** quando seu gráfico pode ser desenhado sem tirar o lápis do papel: não há saltos, furos nem quebras. Mais formalmente, a continuidade liga o conceito de limite (skills 101 e 102) ao valor da função no ponto.

**Neste tópico:** analisar se uma função apresenta continuidade em determinado ponto ou intervalo. Este tópico pertence ao tema **Cálculo diferencial — derivadas e taxas de variação** e está no nível **básico**.

### Notação

Dizemos que $f$ é **contínua em $a$** quando se verificam três condições:

1. $f(a)$ está definido;
2. $\lim_{x \to a} f(x)$ existe (os limites laterais existem e são iguais);
3. $\lim_{x \to a} f(x) = f(a)$.

Se alguma delas falhar, $f$ é **descontínua** em $a$.

### Exemplo passo a passo

Verifique se $f(x) = \dfrac{1}{x - 3}$ é contínua em $x = 3$.

Em $x = 3$, o denominador é $3 - 3 = 0$, então $f(3)$ não está definido. Como a primeira condição já falha, $f$ **não é contínua em 3** — há uma assíntota vertical ali.

Para contraste, $g(x) = x^2$ é contínua em todo ponto: $g(a)$ está definido, o limite existe por substituição direta e $\lim_{x \to a} x^2 = a^2 = g(a)$.

### Erros comuns

- **Achar que todo gráfico "bonito" é contínuo:** um gráfico pode parecer contínuo à primeira vista e ter um furo ou um salto que não aparece em escala pequena.
- **Confundir continuidade com derivabilidade:** toda função derivável é contínua, mas o inverso não é verdadeiro (exemplo clássico: $f(x) = |x|$ é contínua em $0$, mas não derivável ali).
- **Esquecer que o ponto deve pertencer ao domínio:** se $f(a)$ não existe, a função não pode ser contínua em $a$.

### Conexão com o próximo tópico

A continuidade é pré-requisito para a **derivada** (skill 201): só faz sentido falar em taxa de variação instantânea onde a função não tem quebras.
