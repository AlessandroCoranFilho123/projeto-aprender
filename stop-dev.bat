@echo off
setlocal EnableExtensions
title projeto-aprender - parar
echo Parando os processos do projeto-aprender (backend, frontend e PostgreSQL embutido)...
echo So serao encerrados processos java/node cujo comando contenha o diretorio do projeto.
echo.

powershell -NoProfile -ExecutionPolicy Bypass -Command "$root = (Get-Location).Path; $ports = @(3000, 8080, 5434); foreach ($port in $ports) { $lines = netstat -ano | Select-String -Pattern (':' + $port + '\s') | Select-String -Pattern 'LISTENING'; foreach ($line in $lines) { if ($line.Line -match '\s(\d+)\s*$') { $procId = [int]$Matches[1]; $proc = Get-CimInstance Win32_Process -Filter ('ProcessId=' + $procId) -ErrorAction SilentlyContinue; if (-not $proc) { continue }; $cmd = $proc.CommandLine; $nameOk = $proc.Name -match '^(java|node|npm)(\.exe)?$'; $pathOk = $cmd -and ($cmd.Contains($root) -or $cmd -match 'projeto-aprender'); if ($nameOk -and $pathOk) { Write-Host ('  Porta {0} - encerrando PID {1} ({2})' -f $port, $procId, $proc.Name); Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue } else { Write-Host ('  Porta {0} - ignorando PID {1} ({2}): nao identificado como do projeto' -f $port, $procId, $proc.Name) } } } }"

echo.
echo Pronto. Agora voce pode iniciar novamente com start-dev.bat
pause
exit /b 0
