@echo off
chcp 65001 >nul
echo ================================================================================
echo                    PIZZA ONLINE - AUTO SETUP & RUN
echo ================================================================================
echo.
echo MSSV: 2212485 - Đỗ Trung Tú
echo.
echo ================================================================================

cd "..\1. Source"

echo [1/5] Kiểm tra Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js chưa được cài đặt!
    echo → Vui lòng tải tại: https://nodejs.org
    pause
    exit /b 1
)
echo ✅ Node.js đã cài đặt

echo.
echo [2/5] Cài đặt dependencies (có thể mất vài phút)...
if not exist "node_modules" (
    call npm install
)
if not exist "server\node_modules" (
    cd server
    call npm install
    cd ..
)
if not exist "client\node_modules" (
    cd client
    call npm install
    cd ..
)
echo ✅ Dependencies đã cài đặt

echo.
echo [3/5] Setup database...
if not exist "server\pizza.db" (
    call npm run db:migrate
    call npm run db:seed
    echo ✅ Database đã được tạo
) else (
    echo ✅ Database đã tồn tại
)

echo.
echo [4/5] Khởi động server...
echo ⏳ Đang khởi động backend và frontend...
echo.
echo ================================================================================
echo 🍕 Pizza Online đang chạy!
echo.
echo 📱 Frontend: http://localhost:5173
echo 🔌 Backend:  http://localhost:3000
echo.
echo Nhấn Ctrl+C để thoát
echo ================================================================================
echo.

call npm run dev

pause





