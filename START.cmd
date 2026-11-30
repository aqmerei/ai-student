@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js 22.20 or later is required for the local server.
  echo Sign-in and server-side progress require this local server.
  pause
  exit /b 1
)
echo The browser will open after the server is ready.
echo Keep this window open during the demo.
node server.mjs --open
pause
