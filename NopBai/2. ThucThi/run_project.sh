#!/bin/bash

echo "================================================================================"
echo "                    PIZZA ONLINE - AUTO SETUP & RUN"
echo "================================================================================"
echo ""
echo "MSSV: 2212485 - Đỗ Trung Tú"
echo ""
echo "================================================================================"

cd "../1. Source"

echo "[1/5] Kiểm tra Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js chưa được cài đặt!"
    echo "→ Vui lòng tải tại: https://nodejs.org"
    exit 1
fi
echo "✅ Node.js đã cài đặt: $(node --version)"

echo ""
echo "[2/5] Cài đặt dependencies (có thể mất vài phút)..."
if [ ! -d "node_modules" ]; then
    npm install
fi
if [ ! -d "server/node_modules" ]; then
    cd server
    npm install
    cd ..
fi
if [ ! -d "client/node_modules" ]; then
    cd client
    npm install
    cd ..
fi
echo "✅ Dependencies đã cài đặt"

echo ""
echo "[3/5] Setup database..."
if [ ! -f "server/pizza.db" ]; then
    npm run db:migrate
    npm run db:seed
    echo "✅ Database đã được tạo"
else
    echo "✅ Database đã tồn tại"
fi

echo ""
echo "[4/5] Khởi động server..."
echo "⏳ Đang khởi động backend và frontend..."
echo ""
echo "================================================================================"
echo "🍕 Pizza Online đang chạy!"
echo ""
echo "📱 Frontend: http://localhost:5173"
echo "🔌 Backend:  http://localhost:3000"
echo ""
echo "Nhấn Ctrl+C để thoát"
echo "================================================================================"
echo ""

npm run dev





