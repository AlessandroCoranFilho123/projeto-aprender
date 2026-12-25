---
skill: mat22-relacoes-matematicas
title: "Relações matemáticas"
---

O produto cartesiano $A \times B$ cria todos os pares ordenados $(a, b)$. Uma **relação binária** seleciona quais desses pares fazem sentido: é um subconjunto de $A \times B$. A partir daí, classificamos relações por propriedades — reflexividade, simetria e transitividade — que são a base de equivalências e ordens.

### Relação binária

Uma **relação binária** $R$ entre conjuntos $A$ e $B$ é qualquer subconjunto de $A \times B$:

$$R \subseteq A \times B$$

Escrevemos $a \, R \, b$ (lê-se "a está em relação com b por $R$") quando o par $(a, b)$ pertence a $R$. Se $A = B$, dizemos que $R$ é uma relação **sobre** $A$ ($R \subseteq A \times A$).

### Reflexividade

$R$ sobre $A$ é **reflexiva** quando todo elemento está relacionado consigo mesmo:

$$a \, R \, a \quad \text{para todo } a \in A$$

### Simetria

$R$ é **simétrica** quando a relação funciona nos dois sentidos:

$$\text{se } a \, R \, b \text{, então } b \, R \, a$$

### Transitividade

$R$ é **transitiva** quando a relação "passa adiante":

$$\text{se } a \, R \, b \text{ e } b \, R \, c \text{, então } a \, R \, c$$

### Exemplo passo a passo

Seja $A = \{1, 2, 3\}$ e a relação

$$R = \{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1)\}$$

sobre $A$.

**Reflexiva?** Precisa de $(1,1), (2,2), (3,3)$. Todos estão em $R$. **Sim.**

**Simétrica?** Todo par tem seu inverso: $(1,2)$ tem $(2,1)$; $(2,1)$ tem $(1,2)$. Os pares $(a,a)$ são seus próprios inversos. **Sim.**

**Transitiva?** Verifique combinações: $1 \, R \, 2$ e $2 \, R \, 1$ implicam $1 \, R \, 1$ (está em $R$). Não há pares que quebrem a regra. **Sim.**

Como é reflexiva, simétrica e transitiva, $R$ é uma **relação de equivalência** (detalhada na próxima lição).

### Erros comuns

- **Confundir reflexiva com simétrica:** reflexiva fala de $a \, R \, a$ (mesmo elemento); simétrica fala de $a \, R \, b \implies b \, R \, a$ (dois elementos).
- **Acreditar que toda relação é transitiva:** a relação "ser pai de" não é transitiva (pai de pai não é pai).
- **Acreditar que reflexividade vem de graça:** uma relação sobre $A$ só é reflexiva se **todos** os $(a, a)$ estiverem presentes.

### Conexão com o próximo skill

Uma relação reflexiva, simétrica e transitiva é uma **relação de equivalência**, que particiona o conjunto em classes. Esse é o conteúdo da lição **Relações de equivalência**.
