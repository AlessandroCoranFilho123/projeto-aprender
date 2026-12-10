@echo off
cd /d "%~dp0"
echo ====================================
echo  Iniciando ambiente do projeto-aprender
echo ====================================
echo.

REM Verifica se o Docker esta disponível
where docker >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Docker encontrado.
    echo [1/2] Subindo containers (Postgres + backend + frontend)...
    docker compose up -d
    echo.
    echo [2/2] Aguardando backend ficar saudavel...
    timeout /t 15 >nul
    curl -s http://localhost:8080/actuator/health >nul 2>&1
    if %errorlevel% equ 0 (
        echo [OK] Backend responde em http://localhost:8080
    ) else (
        echo [AVISO] Backend ainda nao respondeu. Aguarde mais alguns segundos.
    )
    echo.
    echo Ambiente pronto:
    echo  - Backend:  http://localhost:8080
    echo  - Frontend: http://localhost:3000
    echo  - Banco:    localhost:5432
    goto fim
)

REM Verifica se Java e Node estao disponíveis (modo sem Docker)
where java >nul 2>&1
set JAVA_OK=%errorlevel%
where npm >nul 2>&1
set NPM_OK=%errorlevel%

if %JAVA_OK% equ 0 if %NPM_OK% equ 0 (
    echo [OK] Java e Node encontrados.
    echo [AVISO] Modo sem Docker requer PostgreSQL na porta 5432.
    echo.
    echo Abra dois terminais e rode:
    echo   Terminal 1 (backend):  cd backend && mvn spring-boot:run
    echo   Terminal 2 (frontend): cd frontend && npm run dev
    echo.
    echo Apos subir, acesse: http://localhost:3000
    goto fim
)

echo [ERRO] Nenhum ambiente de execucao encontrado.
echo.
echo Opcao 1 (recomendada): instale o Docker Desktop
echo   https://www.docker.com/products/docker-desktop/
echo   Depois rode: start-dev.bat
echo.
echo Opcao 2: instale manualmente
echo   - Java 21 (JDK)
echo   - Node.js (vem com npm)
echo   - PostgreSQL na porta 5432
echo   Depois rode backend e frontend em terminais separados.
echo.
echo Para parar (se usou Docker): stop-ambiente.bat

:fim
echo.
pause