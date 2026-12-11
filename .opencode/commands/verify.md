---
description: Verificar as partes alteradas do Projeto Aprender
---

Execute a verificação para: $ARGUMENTS

1. Inspecione `git status --short` e `git diff` para determinar o escopo.
2. Rode os comandos aplicáveis:
   - `mvn -f backend/pom.xml test`
   - `mvn -f tools/content-importer/pom.xml test`
   - `npm --prefix frontend run typecheck`
   - `npm --prefix frontend test`
   - `npm --prefix frontend run build`
   - `npm --prefix frontend audit`
   - `git diff --check`
3. Se uma ferramenta não estiver disponível, informe exatamente qual verificação ficou pendente; não a trate como aprovada.
4. Revise também comportamento e regressões, não apenas a saída dos comandos.
5. Produza uma tabela com comando, resultado e evidência, seguida de PASS ou FAIL e das pendências reais.
