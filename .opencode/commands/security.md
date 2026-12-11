---
description: Revisar segurança no backend, frontend e conteúdo
---

Faça uma revisão de segurança de: $ARGUMENTS

Considere o diff atual e os arquivos relacionados. Verifique:

- segredos, `.env`, senhas padrão, tokens e dados pessoais;
- validação de entrada e vínculos subject/skill/question no backend;
- IDOR, injeção, XSS, exposição de gabarito, CORS, Actuator e stack traces;
- dependências vulneráveis e lockfiles;
- URLs de API internas versus públicas e dados gravados no `localStorage`;
- Docker, portas expostas, usuário root e configurações de exemplo.

Use `security-review` e `springboot-security` quando aplicável. Classifique os achados por severidade, indique o arquivo e a correção, e separe problemas já corrigidos de riscos residuais. Não declare que uma varredura foi feita sem executá-la. Ausência de autenticação/rate limiting é risco de deploy público na v1, não evidência de segredo vazado.
