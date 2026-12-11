# Ferramentas de agente do Projeto Aprender

Este diretório contém uma seleção local de recursos do **ECC / `ecc-universal` 2.2.3**, de <https://github.com/affaan-m/ECC> (licença MIT). O catálogo completo não foi copiado: foram escolhidos apenas recursos úteis para este monorepo Next.js + Spring Boot.

## O que está incluído

- `skills/`: 17 skills para Next.js, React, acessibilidade, APIs, Spring Boot, JPA/PostgreSQL, testes, segurança, Docker e ADRs.
- `commands/`: comandos `/verify`, `/security`, `/review` e `/tdd`, adaptados aos comandos reais deste repositório.
- `skills/ECC-LICENSE`: licença MIT do material ECC copiado.

O plugin ECC completo não é carregado automaticamente. Isso evita dependência de uma instalação global e hooks com efeitos colaterais; as skills e os comandos locais funcionam como conteúdo versionado do projeto.

## Hook de pré-commit

O repositório também inclui `.githooks/pre-commit`, que verifica whitespace, arquivos `.env` e padrões comuns de segredos apenas no conteúdo staged. Para ativá-lo neste clone:

```sh
git config core.hooksPath .githooks
```

Ele não substitui `gitleaks`, testes, auditoria de dependências ou revisão humana.
