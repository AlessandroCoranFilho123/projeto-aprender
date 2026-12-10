@echo off
cd /d "%~dp0"
echo ====================================
echo  Parando ambiente Aprender+ (local)
echo ====================================

docker compose down

echo.
echo Ambiente parado.
pause