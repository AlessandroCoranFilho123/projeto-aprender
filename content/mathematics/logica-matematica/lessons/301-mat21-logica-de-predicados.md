---
skill: mat21-logica-de-predicados
title: "Lógica de predicados"
---

A lógica de predicados estende a lógica proposicional com variáveis, predicados e quantificadores, permitindo falar de objetos e das relações entre eles. É a base da matemática formal moderna.

Neste tópico (nível avançado): estudar estruturas lógicas envolvendo variáveis, relações e quantificadores.

### Notação

- $P(x, y)$: predicado (relação) sobre variáveis.
- $\forall x\, \exists y\, P(x, y)$: "para todo $x$ existe um $y$ tal que $P(x, y)$".
- Escopo de um quantificador: a fórmula que ele governa, delimitada por parênteses ou por convenção.

### Variável ligada versus livre

- **Variável ligada:** está sob o escopo de um quantificador; seu valor é "fingido" pelo quantificador.
- **Variável livre:** não está sob nenhum quantificador; depende do contexto e impede a fórmula de ser uma proposição fechada.

### A ordem dos quantificadores importa

$\forall x\, \exists y\, P(x, y)$ e $\exists y\, \forall x\, P(x, y)$ **não são equivalentes**:

- $\forall x\, \exists y\, P(x, y)$: para cada $x$ existe um $y$ (que pode depender de $x$).
- $\exists y\, \forall x\, P(x, y)$: existe um $y$ fixo que serve para todo $x$ (mais forte; implica a primeira, não o inverso).

### Exemplo passo a passo

Compare "Toda pessoa tem uma mãe" e "Existe uma mãe de todas as pessoas":

- Toda pessoa tem sua própria mãe: $\forall p\, \exists m\, \text{Mãe}(m, p)$.
- Uma única mãe para todas as pessoas: $\exists m\, \forall p\, \text{Mãe}(m, p)$.

São afirmações distintas em lógica de predicados. A segunda implica a primeira, mas o inverso não vale.

### Distribuição dos quantificadores

- $\forall x\, (P(x) \land Q(x)) \equiv \forall x\, P(x) \land \forall x\, Q(x)$ (válido).
- $\exists x\, (P(x) \land Q(x))$ implica $\exists x\, P(x) \land \exists x\, Q(x)$, mas o inverso **não** vale.
- $\forall x\, (P(x) \lor Q(x))$ **não** implica $\forall x\, P(x) \lor \forall x\, Q(x)$: pode haver um $x$ com $P$ e outro com $Q$, sem que nenhum universal isolado valha.

### Forma normal prenex e skolemização

- **Forma normal prenex:** coloca todos os quantificadores no início da fórmula, seguidos de uma matriz sem quantificadores.
- **Skolemização:** elimina quantificadores existenciais introduzindo funções (ou constantes) de Skolem, que dependem dos quantificadores universais à esquerda.

### Erros comuns

- Achar que $\forall x\, \exists y$ e $\exists y\, \forall x$ são equivalentes (não são).
- Achar que $\exists$ distribui sobre $\land$ como $\forall$ faz (não: $\exists x\,(P \land Q)$ é mais forte que $\exists x\,P \land \exists x\,Q$).
- Esquecer que a ordem dos quantificadores muda o significado da afirmação.

### Conexão

Esta lição prepara os métodos de demonstração e a lógica formal, que tratam de provar afirmações sobre variáveis e quantificadores de forma rigorosa.
