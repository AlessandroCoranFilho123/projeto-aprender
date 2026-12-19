---
skill: por-sint-parsing
title: "Parsing sintático"
---

Este tema articula a análise estrutural da oração a modelos gerativos e funcionais contemporâneos.

**Neste tópico:** Interpretar ambiguidade e estratégias de análise automática. Este tópico pertence ao tema **Sintaxe avançada — constituição, movimento e modelos formais** e está no nível **avançado**.

### Conceitos essenciais

- **Ambiguidade de anexação** — incerteza sobre a que nó uma estrutura se liga na análise incremental.
- **Fechamento tardio** — tendência a anexar novos itens ao constituinte mais recente.
- **Parsing sintático** — procedimento automático que constrói árvores para uma sequência.

### Exemplo

**Pergunta:** Em "Vi o menino com o binóculo", o fechamento tardio tende a anexar "com o binóculo"...

**Resolução:** O fechamento tardio é a estratégia de anexar ao constituinte aberto mais recentemente construído, o DP "o menino".
