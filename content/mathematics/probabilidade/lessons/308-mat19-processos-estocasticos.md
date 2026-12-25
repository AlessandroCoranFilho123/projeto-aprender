---
skill: mat19-processos-estocasticos
title: "Processos estocásticos"
---

Um **processo estocástico** é uma família de variáveis aleatórias indexadas pelo tempo (ou por outro parâmetro). Ele descreve sistemas que evoluem de maneira probabilística ao longo do tempo, em vez de seguir um trajeto fixo e determinado. Exemplos: preços de ações, número de clientes em uma fila, movimento de partículas em suspensão.

### Notação

Um processo estocástico se escreve como $\{X(t) : t \in T\}$, onde cada $t$ é um instante e $X(t)$ é a variável aleatória do estado do sistema naquele instante.

Um caso importante é a **cadeia de Markov**, que satisfaz a **propriedade de Markov**:

$$
P(X_{n+1} \mid X_n, X_{n-1}, \dots, X_0) = P(X_{n+1} \mid X_n)
$$

Dado o estado presente, o futuro é independente do passado. As chances de ir de um estado a outro formam a **matriz de transição** (linha = estado atual, coluna = próximo estado, cada linha soma 1).

### Exemplo resolvido passo a passo

**Questão.** Qual é a ideia central do passeio aleatório simples (random walk)?

**Passo 1 — definir o modelo.** Em cada passo, o ponto salta $+1$ ou $-1$ com probabilidade $1/2$ cada, independente dos passos anteriores.

**Passo 2 — interpretar como processo estocástico.** A posição após $n$ passos, $X_n$, é uma variável aleatória que depende dos sorteios anteriores. Cada passo é independente e identicamente distribuído.

**Passo 3 — concluir.** É um processo estocástico (e também uma cadeia de Markov): o próximo estado depende apenas do estado atual (posição) e do sorteio do próximo passo.

### Conexões

Este skill depende de `mat19-distribuicao-exponencial` (pré-requisito declarado). Reúne e aplica ideias de vários skills anteriores: variáveis aleatórias (`mat19-variaveis-aleatorias`), independência (`mat19-eventos-independentes`), o processo de Poisson (contagem de chegadas ao longo do tempo) e a exponencial (tempo entre chegadas). A teoria das filas (espera em bancos, caixas, chamadas) é uma aplicação clássica de processos estocásticos.

### Erros comuns

- Achar que um processo estocástico é "um único experimento aleatório": na verdade, é uma família de variáveis aleatórias que evolui no tempo.
- Esquecer a propriedade de Markov: em uma cadeia de Markov, o futuro depende apenas do presente, não de todo o histórico.
- Confundir processo estocástico com sequência determinística: os passos são sorteados, não seguem uma regra fixa.
