@echo off
echo ====================================
echo Workflow Manager - Development Setup
echo ====================================
echo.

echo Installing dependencies...
echo.

echo [1/3] Installing root dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error installing root dependencies
    pause
    exit /b %errorlevel%
)

echo [2/3] Installing server dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo Error installing server dependencies
    pause
    exit /b %errorlevel%
)
cd ..

echo [3/3] Installing client dependencies...
cd client
call npm install
if %errorlevel% neq 0 (
    echo Error installing client dependencies
    pause
    exit /b %errorlevel%
)
cd ..

echo.
echo ====================================
echo Installation complete!
echo ====================================
echo.
echo To start the application, run:
echo   start-dev.bat
echo.
pause
