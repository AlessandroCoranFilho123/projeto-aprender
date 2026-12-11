---
description: Implementar uma mudança com ciclo RED-GREEN-REFACTOR
---

Aplique TDD em: $ARGUMENTS

1. Converta o comportamento pedido em um teste pequeno e observável.
2. Rode o teste e registre a falha esperada (RED). Se já passar, revise o teste ou o pressuposto.
3. Implemente a menor alteração que faça o teste passar (GREEN).
4. Refatore sem mudar o comportamento e rode novamente os testes (REFACTOR).
5. Use `mvn -f backend/pom.xml test` para o backend e `npm --prefix frontend test` mais `npm --prefix frontend run typecheck` para o frontend.
6. Finalize com a verificação aplicável e descreva qual garantia cada teste adicionado cobre.
