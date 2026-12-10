# ADR-0007 — Resposta numérica: fração não simplificada é aceita

## Contexto

O documento original pedia regras explícitas de equivalência para resposta numérica (`1/2`, `0,5`, `0.5`, `2/4`, vírgula decimal brasileira, tolerância, fração não simplificada). O usuário decidiu: **aceitar fração não simplificada** (ex.: `2/4` aceito como `1/2`).

## Decisão

- Resposta numérica aceita:
  - Frações não simplificadas como corretas (ex.: `2/4` = `1/2`).
  - Vírgula decimal brasileira (`0,5` = `0.5`).
  - Ponto decimal também aceito.
  - Tolerância definida para valores decimais (ex.: ±0,01 ou percentual, a definir na implementação).
- Regras documentadas e implementadas **no servidor** (correção nunca no frontend).
- Gabarito estruturado em `question_version.answer_json` com valor esperado e regras de equivalência.

## Consequências

- Maior flexibilidade para o aluno; reduz marcação incorreta por questões de formatação.
- Complexidade no backend para normalizar e comparar respostas numéricas.
- Regras precisam ser testadas com cobertura mínima (ADR de qualidade/CI).
