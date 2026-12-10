@echo off
cd /d "%~dp0"
echo ====================================
echo  Iniciando ambiente Aprender+ (local)
echo ====================================

echo [1/3] Subindo containers (Postgres + backend + frontend)...
docker compose up -d

echo [2/3] Aguardando backend ficar saudavel...
timeout /t 15 >nul

echo [3/3] Verificando saude do backend...
curl -s http://localhost:8080/actuator/health >nul 2>&1
if %errorlevel% equ 0 (
    echo Backend OK: http://localhost:8080
) else (
    echo Backend ainda nao respondeu. Tente novamente em alguns segundos.
)

echo.
echo Ambiente pronto:
echo  - Backend:  http://localhost:8080
echo  - Frontend: http://localhost:3000
echo  - Banco:    localhost:5432
echo.
pause