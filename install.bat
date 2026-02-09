@echo off
echo ========================================
echo Internship Certificate System Installer
echo ========================================
echo.

echo [1/4] Installing Backend Dependencies...
cd server
call npm install
if errorlevel 1 (
    echo ERROR: Backend installation failed!
    pause
    exit /b 1
)
echo Backend dependencies installed successfully!
echo.

echo [2/4] Creating Upload Directories...
if not exist "uploads\templates" mkdir uploads\templates
if not exist "uploads\certificates" mkdir uploads\certificates
echo Upload directories created!
echo.

echo [3/4] Installing Frontend Dependencies...
cd ..\client
call npm install
if errorlevel 1 (
    echo ERROR: Frontend installation failed!
    pause
    exit /b 1
)
echo Frontend dependencies installed successfully!
echo.

echo [4/4] Setup Complete!
echo.
echo ========================================
echo Next Steps:
echo ========================================
echo 1. Setup MySQL database:
echo    mysql -u root -p ^< database/schema.sql
echo.
echo 2. Configure server/.env with your MySQL credentials
echo.
echo 3. Start backend: cd server ^&^& npm run dev
echo.
echo 4. Start frontend: cd client ^&^& npm run dev
echo.
echo 5. Access at http://localhost:3000
echo ========================================
pause
