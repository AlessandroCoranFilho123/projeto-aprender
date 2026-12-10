# ADR-0003 — Nenhum login/cadastro de usuário na v1

## Contexto

O documento original previu "um usuário (eu)" com arquitetura pronta para múltiplos usuários, tabelas `user_account`, `attempt`, `review_state`, `skill_mastery`, e discussão de sessão vs JWT. O usuário decidiu: **não haverá login no site**. Motivos: não lidar com dados sensíveis, evitar expor informações, e não pesar o banco de dados (Neon free tier de 1 GB) com contas de usuário.

## Decisão

- Não existe autenticação na v1.
- Não existem tabelas `user_account`, `attempt`, `review_state`, `skill_mastery` na v1.
- O banco de dados armazena **apenas conteúdo do projeto** (questões, lições, habilidades, roadmap).
- O progresso do aluno, se houver, fica apenas na sessão do navegador (memória/localStorage), sem persistência no servidor.
- Se um login for implementado no futuro, será reavaliado via novo ADR (sessão com cookie HttpOnly).

## Consequências

- Banco leve, adequado ao plano gratuito da Neon (1 GB), suficiente para centenas de simulados de conteúdo.
- Sem dados pessoais sensíveis no servidor; sem obrigações de LGPD relacionadas a cadastro de usuários na v1.
- Não há correção de tentativas associada a usuário; a correção de uma questão isolada ainda ocorre no servidor (o gabarito não vai ao frontend).
- Funcionalidades de revisão espaçada (SM-2) dependem de usuário e ficam para fase 4 futura.
