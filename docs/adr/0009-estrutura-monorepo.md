# ADR-0009 — Estrutura do repositório (monorepo público)

## Contexto

O documento original definia uma estrutura de monorepo com `frontend/`, `backend/`, `content/`, `database/seeds/`, `tools/content-importer/`, `docs/`, `.github/`, `docker-compose.yml`, `README.md`, `LICENSE`, `LICENSE-CONTENT`.

## Decisão

Estrutura mantida conforme especificada:

```
projeto-aprender/
├── frontend/
├── backend/
├── content/                 # fonte de verdade do conteúdo
│   └── mathematics/
│       └── fundamentos/
├── database/
│   └── seeds/
├── tools/
│   └── content-importer/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── PEDAGOGY.md
│   ├── ROADMAP.md
│   ├── CONTRIBUTING.md
│   └── adr/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── workflows/
├── docker-compose.yml
├── README.md
├── LICENSE
├── LICENSE-CONTENT
├── .env.example
└── .gitignore
```

## Consequências

- Fonte de verdade do conteúdo = arquivos em `content/` versionados no Git.
- Banco é derivado, populado por importador idempotente.
- Repositório público no GitHub com CI via GitHub Actions.
- Ambiente local via Docker Compose.
