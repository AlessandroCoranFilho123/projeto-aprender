@echo off
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"
title projeto-aprender - inicializacao
echo ============================================
echo   projeto-aprender - subindo backend e frontend
echo ============================================
echo.

REM ---- Caminhos fixos (nao depende do PATH da sessao) ----
set "JAVA_HOME=C:\Program Files\Java\jdk-21.0.12+8"
if not exist "%JAVA_HOME%\bin\java.exe" (
    set "JAVA_HOME=C:\Program Files\Java\jdk-25.0.3"
)
set "NODE_HOME=C:\Program Files\nodejs"
set "PATH=%JAVA_HOME%\bin;%NODE_HOME%;%PATH%"

REM ---- Maven: PATH ou instalacao via Chocolatey / pasta padrao ----
where mvn >nul 2>&1
if errorlevel 1 (
    for /d %%D in ("C:\ProgramData\chocolatey\lib\maven\apache-maven-*") do (
        if exist "%%~fD\bin\mvn.cmd" set "PATH=%%~fD\bin;!PATH!"
    )
    if exist "C:\Program Files\Apache Maven\bin\mvn.cmd" set "PATH=C:\Program Files\Apache Maven\bin;!PATH!"
)

where java >nul 2>&1 || goto sem_java
where npm >nul 2>&1 || goto sem_node
where mvn >nul 2>&1 || goto sem_maven

echo [OK] Java:  %JAVA_HOME%
echo [OK] Node:  %NODE_HOME%
echo [OK] Maven: encontrado
echo.

echo [1/3] Iniciando o BACKEND em um novo terminal (porta 8080)...
echo       PostgreSQL embutido na porta 5434 (dados em backend\.pgdata).
start "projeto-aprender Backend" cmd /k "cd /d %~dp0backend && mvn spring-boot:run -Dspring-boot.run.profiles=local -Dspring-boot.run.testClasspath=all"

echo [2/3] Iniciando o FRONTEND em um novo terminal (porta 3000)...
start "projeto-aprender Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo [3/3] Aguardando backend e frontend responderem (pode levar ate 3 min)...
set /a TENTATIVAS=0
:aguardar
netstat -ano | findstr LISTENING | findstr ":8080 " >nul 2>&1
if errorlevel 1 goto aguardar_continuar
netstat -ano | findstr LISTENING | findstr ":3000 " >nul 2>&1
if errorlevel 1 goto aguardar_continuar
goto importar

:aguardar_continuar
set /a TENTATIVAS+=1
if %TENTATIVAS% geq 180 (
    echo [AVISO] Tempo esgotado. Veja as janelas do backend e do frontend.
    goto abrir_navegador
)
timeout /t 1 >nul 2>&1
if errorlevel 1 ping -n 2 127.0.0.1 >nul
goto aguardar

:importar
echo.
echo Importando conteudo de content\ para o banco local...
call mvn -q -f "%~dp0tools\content-importer\pom.xml" compile exec:java -Ddb.url=jdbc:postgresql://localhost:5434/aprender -Ddb.user=postgres -Ddb.pass=
if errorlevel 1 (
    echo.
    echo [ERRO] A importacao do conteudo falhou. O app NAO sera aberto.
    echo        Corrija o erro acima e rode este script novamente.
    pause
    exit /b 1
) else (
    echo [OK] Conteudo importado.
)

:abrir_navegador
echo.
echo Abrindo o navegador em http://localhost:3000 ...
start "" "http://localhost:3000"
echo.
echo Backend:  http://localhost:8080
echo Frontend: http://localhost:3000
echo Banco:    localhost:5434 (PostgreSQL embutido, perfil local)
echo.
echo Para parar: stop-dev.bat ou feche as duas janelas.
pause
goto :eof

:sem_java
echo.
echo [ERRO] Java nao encontrado em "%JAVA_HOME%".
echo   Instale o JDK 21 ou ajuste JAVA_HOME no inicio deste arquivo.
echo.
pause
exit /b 1

:sem_node
echo.
echo [ERRO] Node/npm nao encontrado em "%NODE_HOME%".
echo   Instale o Node.js ou ajuste NODE_HOME no inicio deste arquivo.
echo.
pause
exit /b 1

:sem_maven
echo.
echo [ERRO] Maven nao encontrado.
echo   Instale o Apache Maven: https://maven.apache.org/install.html
echo   Ou adicione a pasta bin do Maven ao PATH do Windows.
echo.
pause
exit /b 1
