@echo off
cd /d "%~dp0"
echo ====================================
echo  Parando ambiente do projeto-aprender
echo ====================================
echo.

REM Tenta parar via Docker Compose primeiro
where docker >nul 2>&1
if %errorlevel% equ 0 (
    echo [1/2] Parando containers via Docker Compose...
    docker compose down >nul 2>&1
    echo [OK] Containers parados (se existiam).
)

REM Tenta encerrar processos nas portas (modo sem Docker)
echo [2/2] Encerrando processos nas portas 3000, 8080 e 5432...
for %%P in (3000 8080 5432) do (
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr LISTENING ^| findstr ":%%P "') do (
        echo   Porta %%P - encerrando PID %%a
        taskkill /F /T /PID %%a >nul 2>&1
    )
)

echo.
echo Pronto. Rode start-dev.bat para iniciar novamente.
pause