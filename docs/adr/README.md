# Decisões de arquitetura (ADRs)

Este diretório registra as decisões estruturais do projeto. Uma ADR aceita é vinculante até ser substituída por outra; o código e a documentação devem refletir a decisão vigente.

## Índice

| ADR | Título | Status |
|---|---|---|
| [0001](0001-nome-projeto-repositorio.md) | Nome do projeto e repositório | Aceita |
| [0002](0002-licenca-mit.md) | Licença MIT (código e conteúdo) | Aceita |
| [0003](0003-sem-login-v1.md) | Nenhum login/cadastro de usuário na v1 | Aceita |
| [0004](0004-autenticacao-futuro-cookie-httponly.md) | Autenticação futura: sessão com cookie HttpOnly (se houver login) | Aceita (futuro) |
| [0005](0005-frontend-nextjs-cliente.md) | Frontend: Next.js usado como cliente (sem API routes) | Substituída pela ADR-0020 |
| [0006](0006-banco-apenas-conteudo.md) | Banco de dados armazena apenas conteúdo do projeto | Aceita |
| [0007](0007-resposta-numerica-fracao-nao-simplificada.md) | Resposta numérica: fração não simplificada é aceita | Aceita |
| [0008](0008-tema-inicial-fundamentos.md) | Tema inicial: Fundamentos | Aceita |
| [0009](0009-estrutura-monorepo.md) | Estrutura do repositório (monorepo público) | Aceita |
| [0010](0010-stack-tecnologica.md) | Stack tecnológica | Aceita; nota de implementação (Zonky/SpotBugs) |
| [0011](0011-esquema-inicial-banco-dados.md) | Esquema inicial do banco de dados | Aceita; evoluída por migrações aditivas |
| [0012](0012-versionamento-questao-ponta-a-ponta.md) | Versionamento de questão de ponta a ponta | Aceita |
| [0013](0013-semantica-question-skill.md) | Semântica de `question_skill` e skill primária explícita | Aceita |
| [0014](0014-uma-licao-por-skill.md) | Uma lição por skill na v1 | Aceita |
| [0015](0015-importacao-snapshot-reconciliado.md) | Importação como snapshot reconciliado | Aceita |
| [0016](0016-release-importacao-obrigatoria.md) | Release com importação obrigatória e observável | Aceita |
| [0017](0017-api-v1-contrato-openapi.md) | API v1 e contrato OpenAPI como fonte de verdade | Aceita |
| [0018](0018-erros-tipados-nullability.md) | Erros tipados, nullability e contrato de falha | Aceita |
| [0019](0019-listas-amostragem-cache.md) | Listas limitadas, amostragem no servidor e cache por publicação | Aceita |
| [0020](0020-frontend-hibrido-server-client.md) | Frontend híbrido: Server Components para conteúdo, Client Components para prática | Aceita; substitui a ADR-0005 |
| [0021](0021-disciplinas-e-idiomas.md) | Disciplinas e idiomas como evolução por dados | Aceita |

## Fase 3 das auditorias

As ADRs 0012–0021 foram aceitas em 12/12/2026 como resultado da Fase 3 (Arquitetura) da remediação. Elas fecham versionamento, semântica de relações, cardinalidade de lição, snapshot de importação, release, contrato, erros, paginação/amostragem/cache, fronteira do Next.js e evolução de disciplinas.

O mapa de implementação por fase, com as mudanças de schema e de código correspondentes, está em [`docs/auditorias/03-handoff-fases-4-e-6.md`](../auditorias/03-handoff-fases-4-e-6.md). Decisões deliberadamente adiadas (staging de importação, soft delete/histórico, paginação por cursor, múltiplas lições, i18n, novos tipos de questão e hierarquia topic/module/subtopic) estão listadas nesse handoff e não são consideradas pendências em aberto da Fase 3.
