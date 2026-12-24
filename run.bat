@echo off
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install Node.js LTS, restart your terminal, and run this file again.
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo Installing project dependencies for the first run...
  call npm install
  if errorlevel 1 (
    echo Dependency installation failed.
    pause
    exit /b 1
  )
)

curl.exe --silent --fail http://localhost:5173/ >nul 2>nul
if not errorlevel 1 (
  echo The app already appears to be running. Opening it in your browser...
  start "" "http://localhost:5173/"
  exit /b 0
)

echo Starting React app...
call npm start
pause
