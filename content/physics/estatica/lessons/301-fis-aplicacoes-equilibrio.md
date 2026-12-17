---
skill: fis-aplicacoes-equilibrio
title: "Aplicações do equilíbrio: vigas, cabos e escadas"
---

Problemas de equilíbrio de corpos extensos (vigas, placas suspensas, escadas) exigem as **duas condições** ao mesmo tempo:

1. **Equilíbrio translacional**: $\sum F_x = 0$ e $\sum F_y = 0$;
2. **Equilíbrio rotacional**: $\sum \tau = 0$ em relação a **qualquer** eixo — escolha o eixo que eliminar a maior quantidade de incógnitas (de preferência, o ponto onde atua uma força desconhecida).

### Receita geral

- desenhe o diagrama com **todas** as forças (pesos, normal, tração, atrito);
- posicione os pesos nos **centros de gravidade** dos corpos;
- aplique $\sum \tau = 0$ em torno de um apoio;
- use $\sum F = 0$ para fechar as incógnitas restantes.

### Exemplo 1

Uma viga homogênea de 200 N e 4 m de comprimento está apoiada nas duas extremidades. Onde está o centro de gravidade e quanto pesa cada apoio?

Resolução: homogênea → CG no meio (2 m). Por simetria, cada apoio sustenta metade: $R_A = R_B = 100$ N. Verificação pelo torque em torno de A: $R_B \times 4 = 200 \times 2$, logo $R_B = 100$ N.

### Exemplo 2

A mesma viga agora suporta uma pessoa de 100 N parada a 1 m do apoio A. Quais são as novas reações?

Resolução: torques em torno de A: $R_B \times 4 = 200 \times 2 + 100 \times 1$, logo $R_B = 125$ N; da condição translacional, $R_A = 300 - 125 = 175$ N — o apoio mais próximo da pessoa sobrecarrega.

### Exemplo 3

Uma placa homogênea de peso 100 N é sustentada por dois cabos verticais, um em cada extremidade. Quanta tração cada cabo suporta?

Resolução: por simetria (CG no meio), cada cabo suporta **50 N** — a soma das trações equilibra o peso ($\sum F_y = 0$).