---
skill: mat21-logica-formal
title: "Lógica formal"
---

Um sistema formal é um conjunto de símbolos, uma sintaxe (a gramática das fórmulas bem formadas), axiomas e regras de inferência. Ele permite derivar teoremas de forma mecânica, sem depender do "significado" dos símbolos.

Neste tópico (nível avançado): estudar sistemas formais, regras de inferência e validade de argumentos.

### Componentes de um sistema formal

- **Linguagem formal:** alfabeto e regras de formação que definem quais combinações de símbolos são fórmulas bem formadas (sintaxe).
- **Axiomas:** proposições assumidas sem demonstração; são os pontos de partida.
- **Regras de inferência:** permitem derivar novas fórmulas a partir de existentes (exemplo: modus ponens).
- **Teorema:** fórmula demonstrável a partir dos axiomas por meio das regras.

### Sintaxe versus semântica

- **Sintaxe:** quais combinações de símbolos são válidas — a forma, sem conteúdo.
- **Semântica:** atribui valores de verdade às fórmulas por meio de interpretações (modelos) — o sentido.

### Propriedades de um sistema formal

- **Correção (soundness):** tudo que é demonstrável é verdadeiro em todo modelo (o sistema não prova falsidades).
- **Completude:** tudo que é válido (verdadeiro em todo modelo) é demonstrável.
- **Consistência:** nenhuma proposição e sua negação são ambas demonstráveis (não há contradição interna).

### Decidibilidade

Uma classe de fórmulas é decidível quando existe um algoritmo que, para qualquer fórmula da classe, termina respondendo se ela é válida ou não. A lógica proposicional é decidível (tabelas-verdade verificam toda fórmula); a lógica de primeira ordem é **indecidível** (teorema de Church-Turing). Regras de inferência são aplicáveis mecanicamente — é isso que permite a verificação de provas por computador.

### Exemplo passo a passo: modus ponens

1. Premissa 1: Se chove, então a rua está molhada ($p \to q$).
2. Premissa 2: Está chovendo ($p$).
3. Pelo modus ponens: a rua está molhada ($q$).

### Erros comuns

- Confundir sintaxe (forma) com semântica (significado/verdade).
- Achar que todo sistema consistente é completo: falso; Gödel mostra que sistemas com aritmética são incompletos.
- Achar que "demonstrável" e "verdadeiro" são a mesma coisa em qualquer sistema (correção e completude são propriedades distintas).

### Conexão

A lógica formal leva aos limites dos sistemas axiomáticos, tratados na lição de lógica matemática avançada (completude e incompletude de Gödel).
