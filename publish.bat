@echo off
:: Script de Publicação Automática do Repositório - Megamania Remake
chcp 65001 > nul
echo =======================================================
echo 🚀 Configurando e Enviando o Projeto para o GitHub...
echo =======================================================
echo.

:: Definir nome do repositório remoto
set REMOTE_URL=https://github.com/beatrizadiniz/megamania-remake.git

:: Ajustar branch para main
echo [1/3] Ajustando branch principal para main...
git branch -M main
if %ERRORLEVEL% neq 0 (
    echo ❌ Erro ao renomear branch para main.
    pause
    exit /b %ERRORLEVEL%
)

:: Tentar adicionar o remoto (ignora erro se já existir)
echo [2/3] Conectando ao repositório remoto do GitHub...
git remote add origin %REMOTE_URL% 2>nul
if %ERRORLEVEL% neq 0 (
    echo ⚠️  O repositório remoto 'origin' já estava configurado. Atualizando URL...
    git remote set-url origin %REMOTE_URL%
)

:: Fazer o push inicial
echo [3/3] Enviando arquivos para o GitHub...
echo.
git push -u origin main

if %ERRORLEVEL% equ 0 (
    echo.
    echo =======================================================
    echo 🎉 Sucesso! Seu projeto foi publicado com sucesso!
    echo Acesse: https://github.com/beatrizadiniz/megamania-remake
    echo =======================================================
) else (
    echo.
    echo ❌ Ocorreu um erro ao fazer o git push.
    echo.
    echo Se o seu repositório remoto no GitHub já contiver arquivos (como README ou LICENSE),
    echo tente sincronizar o repositório local executando o seguinte comando no terminal:
    echo.
    echo    git pull origin main --rebase
    echo    git push -u origin main
    echo.
)

pause
