@echo off
echo ====================================
echo Starting Workflow Manager
echo ====================================
echo.
echo Server will run on http://localhost:3001
echo Client will run on http://localhost:3000
echo.
echo Press Ctrl+C in each window to stop
echo.

start "Workflow Manager - Server" cmd /k "cd server && npm run dev"
timeout /t 3 /nobreak > nul
start "Workflow Manager - Client" cmd /k "cd client && npm run dev"

echo.
echo Both server and client are starting in separate windows...
echo Once started, open http://localhost:3000 in your browser
echo.
