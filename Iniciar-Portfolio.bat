@echo off
title Portfolio - Valentin Olivieri
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo No se ha encontrado Node.js. Abriendo el archivo directamente...
  start "" "%~dp0index.html"
  exit /b
)

node "%~dp0server.js"
if errorlevel 1 pause
