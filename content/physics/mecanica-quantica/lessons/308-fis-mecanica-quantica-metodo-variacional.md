---
skill: fis-mecanica-quantica-metodo-variacional
title: "Método variacional"
---

Este tema constrói a mecânica quântica de forma axiomática e resolve os sistemas exatamente solúveis, antes de apresentar métodos aproximados e tópicos de estrutura.

**Neste tópico:** Obter limites superiores para a energia do estado fundamental. Este tópico pertence ao tema **Mecânica quântica** e está no nível **avançado**.

### Conceitos essenciais

- **Método variacional** — a energia média de qualquer função tentativa limita a energia do estado fundamental por cima.
- **Funcional de energia** — $E[\psi] = \frac{\langle \psi | H | \psi \rangle}{\langle \psi | \psi \rangle}$.
- **Parâmetro variacional** — parâmetro ajustável que minimiza o funcional de energia.

### Fórmulas e propriedades

- $E[\psi] = \frac{\langle \psi | H | \psi \rangle}{\langle \psi | \psi \rangle} \ge E_0$.

### Exemplo

**Pergunta:** Com a função de teste $E[\alpha] = \alpha + \frac{1}{\alpha}$ (em unidades de $\hbar\omega$), minimize em relação a $\alpha$ e calcule o valor ótimo $\alpha^*$. (responda apenas com o número)

**Resolução:** $dE/d\alpha = 1 - 1/\alpha^2 = 0$ implica $\alpha^* = 1$, onde $E = 2\,\hbar\omega$. Resposta: 1.
