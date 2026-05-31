@echo off
echo ========================================
echo   fileWeber - File Server
echo ========================================
echo.

if not exist "node_modules" (
    echo Installing dependencies...
    npm install
    echo.
)

echo Starting server...
echo.
node server.js
pause
