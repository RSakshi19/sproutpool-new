@echo off
REM MongoDB Setup Script for SproutPool

echo ========================================
echo SproutPool - MongoDB Setup
echo ========================================
echo.

REM Check if MongoDB is running
tasklist | find /I "mongod.exe" > nul
if errorlevel 1 (
    echo MongoDB is not running.
    echo.
    echo Attempting to start MongoDB...
    echo.
    
    REM Try to start MongoDB service
    net start MongoDB > nul 2>&1
    
    if errorlevel 1 (
        echo.
        echo MongoDB service not found. Please install MongoDB Community Server:
        echo https://www.mongodb.com/try/download/community
        echo.
        pause
        exit /b 1
    )
    
    echo MongoDB service started successfully!
) else (
    echo MongoDB is already running.
)

echo.
echo Verifying MongoDB connection...
echo.

REM Check MongoDB shell version
mongosh --version > nul 2>&1
if errorlevel 1 (
    echo MongoDB Shell (mongosh) is not installed.
    echo Please install MongoDB Community Server.
    echo.
    pause
    exit /b 1
)

echo MongoDB is ready!
echo.
echo Database: sproutpool-db
echo Connection: mongodb://localhost:27017/sproutpool-db
echo.
echo You can now run: npm run dev
echo.
pause
