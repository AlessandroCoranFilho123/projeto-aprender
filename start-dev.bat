@echo off
cd /d "%~dp0"
title projeto-aprender - inicializacao
echo ============================================
echo   projeto-aprender - subindo backend e frontend
echo ============================================
echo.

REM ---- Configura caminhos explicitos (nao depende do PATH) ----
set JAVA_HOME=C:\Program Files\Java\jdk-21.0.12+8
set PATH=%JAVA_HOME%\bin;%PATH%
set NODE_HOME=C:\Program Files\nodejs
set PATH=%NODE_HOME%;%PATH%

echo [OK] Java: %JAVA_HOME%
echo [OK] Node: %NODE_HOME%

REM ---- Procura Maven ----
set MAVEN_CMD=mvn
where mvn >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Maven: mvn (no PATH)
) else if exist "C:\Program Files\Apache Maven\bin\mvn.cmd" (
    set MAVEN_CMD="C:\Program Files\Apache Maven\bin\mvn.cmd"
    echo [OK] Maven: C:\Program Files\Apache Maven\bin\mvn.cmd
) else if exist "C:\apache-maven\bin\mvn.cmd" (
    set MAVEN_CMD="C:\apache-maven\bin\mvn.cmd"
    echo [OK] Maven: C:\apache-maven\bin\mvn.cmd
) else if exist "C:\Users\Alessandro\apache-maven\bin\mvn.cmd" (
    set MAVEN_CMD="C:\Users\Alessandro\apache-maven\bin\mvn.cmd"
    echo [OK] Maven: C:\Users\Alessandro\apache-maven\bin\mvn.cmd
) else (
    echo.
    echo [ERRO] Maven nao encontrado.
    echo   Instale o Apache Maven: https://maven.apache.org/install.html
    echo   Ou adicione a pasta bin do Maven ao PATH do Windows.
    echo.
    echo Depois de instalar, rode novamente: start-dev.bat
    pause
    exit /b 1
)

echo.
echo [1/2] Iniciando o BACKEND em um novo terminal (porta 8080)...
start "projeto-aprender Backend" cmd /k "cd /d %~dp0backend && %MAVEN_CMD% spring-boot:run -Dspring-boot.run.profiles=docker"

echo [2/2] Iniciando o FRONTEND em um novo terminal (porta 3000)...
start "projeto-aprender Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo Aguarde:
echo   - Backend  ~30-60s  (ate aparecer 'Started AprenderBackendApplication')
echo   - Frontend ~5s      (ate aparecer 'Local: http://localhost:3000')
echo.
echo Abra o navegador em: http://localhost:3000
echo.
echo Para parar: stop-dev.bat ou feche os dois terminais.
pause