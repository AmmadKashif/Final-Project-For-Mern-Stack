@echo off
REM Quick Start Script for Ammad Web Application

echo ============================================
echo    Ammad Web - Quick Start
echo ============================================
echo.

REM Check if Node is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [1/5] Checking Node.js installation...
node --version
echo.

echo [2/5] Installing Backend dependencies...
cd Backend
call npm install
cd ..
echo.

echo [3/5] Installing Frontend dependencies...
cd ammad-web\ammad-web
call npm install
cd ..\..
echo.

echo [4/5] Setting up environment files...
if not exist "Backend\.env" (
    echo Creating Backend\.env...
    (
        echo PORT=5000
        echo NODE_ENV=development
        echo FRONTEND_URL=http://localhost:5173
        echo MONGODB_URI=mongodb://localhost:27017/ammad-web
        echo CLERK_SECRET_KEY=your_clerk_secret_key
        echo CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
        echo STRIPE_SECRET_KEY=your_stripe_secret_key
        echo STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
        echo STRIPE_WEBHOOK_SECRET=your_webhook_secret
        echo JWT_SECRET=your_jwt_secret
        echo ADMIN_SECRET=dev_admin_secret_123
    ) > Backend\.env
    echo Backend\.env created!
)

if not exist "ammad-web\ammad-web\.env" (
    echo Creating ammad-web\ammad-web\.env...
    (
        echo VITE_API_URL=http://localhost:5000/api
    ) > ammad-web\ammad-web\.env
    echo ammad-web\ammad-web\.env created!
)
echo.

echo [5/5] Setup complete!
echo.
echo ============================================
echo         NEXT STEPS
echo ============================================
echo.
echo 1. Open TWO terminal windows
echo.
echo TERMINAL 1 - Backend:
echo   cd Backend
echo   npm run dev
echo.
echo TERMINAL 2 - Frontend:
echo   cd ammad-web\ammad-web
echo   npm run dev
echo.
echo Frontend will be available at: http://localhost:5173
echo Backend API at: http://localhost:5000/api
echo.
echo Admin Secret (for testing): dev_admin_secret_123
echo.
echo ============================================
pause
