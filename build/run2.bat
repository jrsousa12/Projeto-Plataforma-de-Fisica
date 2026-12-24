@echo off
rem uso: run2.bat teste.py  (servidor estático + Firebase simulado na porta 8124)
cd /d "%~dp0.."
start /b python3 -m http.server 8123 >nul 2>&1
cd /d "%~dp0"
start /b python3 mockfb.py 8124 >nul 2>&1
timeout /t 2 >nul
python3 %*
rem tenta limpar os processos deixados para trás
taskkill /F /IM python3.exe >nul 2>&1
