@echo off
setlocal EnableExtensions
title projeto-aprender - parar
echo Parando os processos do projeto-aprender (backend, frontend e PostgreSQL embutido)...
echo.

for %%P in (3000 8080 5434) do (
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr LISTENING ^| findstr ":%%P "') do (
        call :encerrar "%%P" "%%a"
    )
)

echo.
echo Pronto. Agora voce pode iniciar novamente com start-dev.bat
pause
exit /b 0

:encerrar
if defined encerrado_%~1 exit /b 0
set "encerrado_%~1=1"
echo   Porta %~1 - encerrando PID %~2
taskkill /F /T /PID %~2 >nul 2>&1
exit /b 0
