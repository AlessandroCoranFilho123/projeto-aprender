# ADR-0008 — Tema inicial: Fundamentos (adição, subtração, multiplicação, divisão)

## Contexto

O documento original sugeria "Frações" ou "Equações de 1º grau" como tema inicial. O usuário definiu que o objetivo é aprender desde o básico até o avançado, então o tema inicial deve ser **Fundamentos**: números naturais, adição, subtração, multiplicação, divisão, propriedades e expressões numéricas — seguindo a ordem natural da matemática, sem pular etapas.

## Decisão

- Tema inicial: **Fundamentos** (caminho de conteúdo: `content/mathematics/fundamentos/`).
- Primeira habilidade: adição de números de um dígito, depois subtração, multiplicação, divisão, expressões numéricas.
- O grafo de habilidades fica em `content/mathematics/fundamentos/skills.yml`.
- ~20 a 30 questões reais no tema inicial, com explicação e distratores baseados em erros comuns.
- Tipos de questão na v1: múltipla escolha, verdadeiro/falso, resposta numérica.

## Consequências

- O aluno começa do zero, respeitando a didática de avanço natural.
- Conteúdo futuro (frações, equações, etc.) entra como entradas "planejado" no roadmap, sem conteúdo inicialmente.
- Arquitetura preparada para adicionar novas matérias (Português, História, Física) apenas cadastrando conteúdo.
