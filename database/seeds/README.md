# Seeds de desenvolvimento

Os dados de desenvolvimento **não são mantidos aqui**.

A fonte de verdade do conteúdo é `content/` (versionado no Git). O banco é
derivado desse conteúdo pelo importador idempotente:

```powershell
mvn -f tools/content-importer/pom.xml compile exec:java `
  "-Ddb.url=jdbc:postgresql://localhost:5434/aprender" `
  "-Ddb.user=postgres" `
  "-Ddb.pass="
```

O importador valida skills, pré-requisitos, lições e questões antes de gravar.
Assim evitamos um seed SQL separado que poderia divergir de `content/`.

O `start-dev.bat` executa essa importação automaticamente depois que o backend
sobe (perfil `local`, PostgreSQL embutido na porta 5434).
