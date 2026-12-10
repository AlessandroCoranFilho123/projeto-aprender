# ADR-0004 — Autenticação futura: sessão com cookie HttpOnly (se houver login)

## Contexto

O documento original propôs decidir entre sessão com cookie HttpOnly e JWT. Na v1 não há login (ADR-0003). Caso um login seja implementado futuramente, a escolha é cookie HttpOnly.

## Decisão

- Autenticação futura: **sessão com cookie HttpOnly**, `SameSite=Lax`, `Secure=true` em produção (HTTPS).
- **Não usar `localStorage`** para tokens (risco de XSS).
- Front e backend podem compartilhar domínio ou usar CORS restritivo com credenciais.
- CSRF protegido conforme estratégia de sessão.
- Rate limiting no login.

## Consequências

- Protege contra roubo de token via XSS (cookie não acessível por JavaScript).
- Requer HTTPS em produção (`Secure`).
- Mais simples que JWT para o caso de front e back sob o mesmo domínio.
- Decisão adiada para quando houver login; não há implementação na v1.
