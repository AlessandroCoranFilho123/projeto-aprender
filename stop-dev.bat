@echo off
title projeto-aprender - parar
echo Parando os processos do projeto-aprender (backend, frontend e PostgreSQL)...

for %%P in (3000 8080 5432) do (
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr LISTENING ^| findstr ":%%P "') do (
        echo   Porta %%P - encerrando PID %%a
        taskkill /F /T /PID %%a >nul 2>&1
    )
)

echo.
echo Pronto. Agora voce pode iniciar novamente com start-dev.bat
pause