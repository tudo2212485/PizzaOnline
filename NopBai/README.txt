================================================================================
                    ĐỒ ÁN MÔN MẪU THIẾT KẾ - PIZZA ONLINE
================================================================================

MSSV: 2212485
Họ tên: Đỗ Trung Tú
Tên đồ án: Pizza Online - Hệ thống đặt pizza trực tuyến

================================================================================
                    CẤU TRÚC THƯ MỤC NỘP BÀI
================================================================================

📁 NopBai/
│
├── 📁 1. Source/                    → MÃ NGUỒN ĐẦY ĐỦ
│   ├── client/                      (React Frontend)
│   ├── server/                      (Express Backend)
│   ├── package.json                 (Root dependencies)
│   └── README.md                    (Hướng dẫn chi tiết)
│
├── 📁 2. ThucThi/                   → FILE TỰ CHẠY
│   ├── RUN_PROJECT.bat              (Windows - Double click để chạy)
│   ├── run_project.sh               (Mac/Linux - chmod +x rồi ./run_project.sh)
│   └── HUONG_DAN_CHAY.txt           (Hướng dẫn chi tiết)
│
├── 📁 3. Database/                  → DATABASE VÀ SCRIPTS
│   ├── pizza.db                     (SQLite database file)
│   ├── migrations/                  (8 migration files)
│   ├── seeds/                       (Seed data scripts)
│   └── DATABASE_INFO.txt            (Thông tin cấu trúc DB)
│
├── 📄 4. GitHub_Info.txt            → THÔNG TIN DỰ ÁN
│
└── 📁 5. Doc/                       → BÁO CÁO ĐỒ ÁN
    └── BAO_CAO_TEMPLATE.md          (Template báo cáo - chuyển sang Word)

================================================================================
                    HƯỚNG DẪN CHẠY NHANH (3 BƯỚC)
================================================================================

🟢 BƯỚC 1: Mở thư mục "2. ThucThi"

🟢 BƯỚC 2: Double-click file "RUN_PROJECT.bat" (Windows)
          hoặc chạy "./run_project.sh" (Mac/Linux)

🟢 BƯỚC 3: Đợi 1-2 phút, trình duyệt sẽ tự động mở http://localhost:5173

XONG! 🎉

================================================================================
                    YÊU CẦU HỆ THỐNG
================================================================================

✅ Node.js phiên bản 18 trở lên
   → Download: https://nodejs.org

✅ NPM phiên bản 9 trở lên (đi kèm Node.js)

✅ ~200MB dung lượng trống

✅ Trình duyệt hiện đại (Chrome, Firefox, Edge, Safari)

================================================================================
                    DESIGN PATTERNS ĐÃ ÁP DỤNG
================================================================================

✅ 1. FACTORY METHOD PATTERN
   → Tạo Pizza objects với các size khác nhau
   → Vị trí: server/src/domain/factory/PizzaFactory.js

✅ 2. DECORATOR PATTERN
   → Thêm toppings động vào pizza
   → Vị trí: server/src/domain/decorator/

✅ 3. STRATEGY PATTERN
   → Phương thức vận chuyển & thanh toán
   → Vị trí: server/src/domain/strategy/

✅ 4. OBSERVER PATTERN
   → Real-time cart updates qua EventBus
   → Vị trí: server/src/domain/observer/ & client/src/services/

✅ 5. REPOSITORY PATTERN
   → Tách biệt data access khỏi business logic
   → Vị trí: server/src/infra/repositories/

================================================================================
                    TÍNH NĂNG CHÍNH
================================================================================

✅ Xem menu 6 loại pizza với hình ảnh đẹp
✅ Tùy chỉnh size (S/M/L) và thêm 10 loại toppings
✅ Giỏ hàng thông minh với Undo/Redo
✅ Chọn phương thức vận chuyển (Tiêu chuẩn/Nhanh)
✅ Chọn phương thức thanh toán (Tiền mặt/MoMo)
✅ Đặt hàng và xem chi tiết đơn hàng
✅ Server-side price validation (bảo mật)
✅ Giao diện 100% tiếng Việt, responsive

================================================================================
                    CÔNG NGHỆ SỬ DỤNG
================================================================================

FRONTEND:
- React 18 + Vite
- TailwindCSS
- React Router
- Axios

BACKEND:
- Node.js + Express.js
- SQLite + Knex.js
- Better-sqlite3

TESTING:
- Jest

================================================================================
                    DATABASE
================================================================================

📊 7 bảng:
- pizzas (6 loại)
- pizza_sizes (18 records: 6 pizzas x 3 sizes)
- toppings (10 loại)
- customers
- orders
- order_items
- order_item_toppings

📊 Dữ liệu mẫu đầy đủ, sẵn sàng demo

================================================================================
                    XỬ LÝ LỖI
================================================================================

❌ Lỗi: "Node.js not found"
   → Cài Node.js từ https://nodejs.org

❌ Lỗi: "Port already in use"
   → Tắt ứng dụng đang dùng port 3000 hoặc 5173

❌ Lỗi: "Module not found"
   → Mở Terminal tại thư mục "1. Source"
   → Chạy: npm install
   → Chạy: cd server && npm install
   → Chạy: cd ../client && npm install

❌ Database lỗi
   → Xóa file "3. Database/pizza.db"
   → Chạy lại RUN_PROJECT.bat

================================================================================
                    LIÊN HỆ
================================================================================

Sinh viên: Đỗ Trung Tú
MSSV: 2212485
Email: [email của bạn]

================================================================================

Chúc thầy/cô có trải nghiệm tốt khi đánh giá đồ án! 🍕

================================================================================





