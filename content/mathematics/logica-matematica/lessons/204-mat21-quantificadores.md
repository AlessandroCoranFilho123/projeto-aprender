---
skill: mat21-quantificadores
title: "Quantificadores"
---

Os quantificadores expressam quanto do domínio de discurso satisfaz uma propriedade. O quantificador universal $\forall$ ("para todo") afirma que a propriedade vale para todos; o quantificador existencial $\exists$ ("existe") afirma que vale para pelo menos um.

Neste tópico (nível intermediário): compreender quantificadores universal e existencial.

### Notação

- $\forall x\, P(x)$: "para todo $x$, $P(x)$" (universal).
- $\exists x\, P(x)$: "existe um $x$ tal que $P(x)$" (existencial).

O **domínio de discurso** é o conjunto sobre o qual $x$ varia e deve ser deixado explícito; sem ele, "para todo $x$" não tem sentido preciso.

### Formalização com restrição de domínio

Ao restringir o domínio, o conectivo usado dentro do quantificador importa:

- "Todo cachorro late" $\equiv \forall x\, (\text{cachorro}(x) \to \text{late}(x))$ — usa **condicional** dentro do $\forall$.
- "Existe número par primo" $\equiv \exists x\, (\text{par}(x) \land \text{primo}(x))$ — usa **conjunção** dentro do $\exists$ (o 2 é par e primo).

Usar $\land$ dentro do $\forall$ com restrição ($\forall x\,(\text{cachorro}(x) \land \text{late}(x))$) diria que **tudo** no domínio é cachorro e late — errado. Usar $\to$ dentro do $\exists$ com restrição é quase sempre verdadeiro de forma trivial — errado; use $\land$.

### Negação dos quantificadores (De Morgan dos quantificadores)

- $\neg\forall x\, P(x) \equiv \exists x\, \neg P(x)$
- $\neg\exists x\, P(x) \equiv \forall x\, \neg P(x)$

Negar o universal exige um contraexemplo ("existe um $x$ onde $P$ falha"); negar o existencial exige que todos falhem.

### Exemplo passo a passo

Negue "Todo aluno passou".

1. Formalize: $\forall x\, P(x)$, onde $P(x) = "$x$ passou".
2. Negue: $\neg\forall x\, P(x) \equiv \exists x\, \neg P(x)$.
3. Traduza: "Existe um aluno que **não** passou."

Não é "todos os alunos reprovaram" (seria $\forall x\, \neg P(x)$, uma afirmação mais forte). Basta um aluno que não passou para derrubar o universal.

### Verdade por vacuidade

"Para todo $x$ no conjunto vazio, $P(x)$" é verdadeira por **vacuidade**: como não há elementos para testar, não existe contraexemplo possível, então a afirmação universal vale.

### Erros comuns

- Achar que a negação de "todos" é "nenhum". O correto é "existe um que não".
- Usar $\land$ dentro do $\forall$ com restrição de domínio (faz com que todo o domínio satisfaça as duas condições).
- Usar $\to$ dentro do $\exists$ com restrição (gera uma afirmação quase sempre vazia e trivial).

### Conexão

Quantificadores e predicados são a base da lógica de predicados (nível avançado) e dos métodos de demonstração envolvendo universais e existenciais.
