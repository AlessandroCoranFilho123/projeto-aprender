---
description: Revisar qualidade e regressões do diff atual
---

Revise: $ARGUMENTS

1. Obtenha os arquivos alterados com `git status --short` e leia o diff completo.
2. Verifique corretude, tipos, contratos da API, estados vazios, acessibilidade e compatibilidade com a versão instalada de cada framework.
3. Procure duplicação, complexidade desnecessária, tratamento de erro ausente e alterações fora do escopo.
4. Exija testes para mudanças de comportamento e execute `/verify` nas partes afetadas.
5. Liste achados como `[SEVERIDADE] arquivo:linha — problema — correção`. Se não houver achados, diga isso explicitamente e liste os testes executados e as lacunas de cobertura.
