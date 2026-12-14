# Política de segurança

O projeto-aprender é uma plataforma pública de estudos sem login na v1. Levamos a sério falhas que afetem a integridade do conteúdo, a correção das respostas, a disponibilidade da API ou a segurança de quem contribui.

## Como relatar uma vulnerabilidade

**Não abra uma issue pública com detalhes exploráveis, segredos ou dados de terceiros.**

Use o canal privado do GitHub:

1. Acesse a aba **Security** do repositório.
2. Escolha **Report a vulnerability** (GitHub Security Advisory).
3. Descreva o problema com o máximo de contexto possível.

Se o canal privado não estiver disponível, entre em contato com o mantenedor pelo perfil do GitHub, sem publicar detalhes técnicos.

## O que incluir

- Versão, commit ou URL afetada.
- Passos para reproduzir, com requisições ou payloads mínimos.
- Impacto observado (leitura indevida, alteração de conteúdo, indisponibilidade, XSS etc.).
- Se o achado envolve segredo, informe apenas o tipo e o local; **não cole a credencial**.
- Se você já tem uma correção, descreva a abordagem.

## O que esperar

- Confirmação de recebimento em até **7 dias**.
- Avaliação inicial e classificação de severidade em até **14 dias**.
- Correção ou mitigação conforme a severidade e a disponibilidade do mantenedor; este é um projeto pessoal/educacional, sem SLA contratual.
- Crédito público após a correção, se você desejar.

## Escopo

Estão no escopo:

- API `/api/v1` (validação, autorização, exposição de gabarito, injeção, rate limit).
- Frontend (XSS, CSP, exposição de segredos, dependências).
- Importação de conteúdo (YAML, path traversal, validação, integridade do catálogo).
- Pipeline e deploy (Gitleaks, OSV, permissões de workflow, deploy hook).
- Containers e configuração do Docker Compose.

Fora do escopo:

- Ataques de negação de serviço volumétricos contra Render/Neon/Vercel.
- Engenharia social e acesso físico.
- Vulnerabilidades em serviços de terceiros (relate ao fornecedor).
- Falhas que dependam de configuração local insegura explicitamente documentada como não suportada.

## Divulgação responsável

Pedimos que você:

- não explore a falha além do necessário para demonstrá-la;
- não acesse, altere ou exclua dados de outras pessoas;
- não publique detalhes antes de uma correção ou de um prazo combinado (sugerimos 90 dias);
- não execute testes que degradem a disponibilidade do serviço.

## Segredos

Se encontrar uma credencial real no repositório ou no histórico, trate como incidente: não a use, não a copie para issues e avise o mantenedor pelo canal privado. A resposta inclui rotação imediata e verificação do histórico, conforme [`docs/SECURITY.md`](docs/SECURITY.md).

## Versões suportadas

A v1 em `master` é a versão suportada. Não há branches de manutenção de longo prazo.
