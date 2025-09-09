@echo off
echo ========================================
echo    EduFlex AI - Quick Start
echo ========================================
echo.

echo [1/3] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/
    pause
    exit /b 1
)
echo ✅ Node.js is installed

echo.
echo [2/3] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)
echo ✅ Dependencies installed successfully

echo.
echo [3/3] Starting EduFlex AI...
echo.
echo 🚀 EduFlex AI is starting...
echo 📱 Open your browser and go to: http://localhost:5000
echo.
echo Press Ctrl+C to stop the server
echo.

node server.js
