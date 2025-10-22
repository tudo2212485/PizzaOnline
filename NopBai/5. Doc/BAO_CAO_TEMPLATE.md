# BÁO CÁO ĐỒ ÁN MÔN MẪU THIẾT KẾ

## THÔNG TIN SINH VIÊN

- **MSSV**: 2212485
- **Họ và tên**: Đỗ Trung Tú
- **Lớp**: [Điền lớp]
- **Môn học**: Mẫu Thiết Kế (Design Patterns)
- **Giảng viên**: [Tên giảng viên]

---

## MỤC LỤC

1. [Giới thiệu dự án](#1-giới-thiệu-dự-án)
2. [Công nghệ sử dụng](#2-công-nghệ-sử-dụng)
3. [Design Patterns đã áp dụng](#3-design-patterns-đã-áp-dụng)
4. [Cơ sở dữ liệu](#4-cơ-sở-dữ-liệu)
5. [Tính năng chính](#5-tính-năng-chính)
6. [Giao diện người dùng](#6-giao-diện-người-dùng)
7. [Hướng dẫn cài đặt và chạy](#7-hướng-dẫn-cài-đặt-và-chạy)
8. [Kết luận](#8-kết-luận)

---

## 1. GIỚI THIỆU DỰ ÁN

### 1.1. Tổng quan

Pizza Online là một hệ thống web full-stack cho phép khách hàng đặt pizza trực tuyến. Dự án được phát triển nhằm mục đích:

- Áp dụng các Design Patterns trong thực tế
- Xây dựng ứng dụng thương mại điện tử hoàn chỉnh
- Thể hiện kỹ năng phát triển full-stack với JavaScript

### 1.2. Mục tiêu

- ✅ Implement 5 Design Patterns chính: Factory, Decorator, Strategy, Observer, Repository
- ✅ Xây dựng hệ thống có kiến trúc rõ ràng, dễ maintain và extend
- ✅ Tạo giao diện thân thiện, responsive
- ✅ Đảm bảo tính bảo mật (server-side validation)

### 1.3. Phạm vi

- **Frontend**: SPA (Single Page Application) với React
- **Backend**: RESTful API với Express.js
- **Database**: SQLite với Knex migrations
- **Testing**: Unit tests cho business logic

---

## 2. CÔNG NGHỆ SỬ DỤNG

### 2.1. Frontend

| Công nghệ | Phiên bản | Mục đích |
|-----------|-----------|----------|
| React | 18.2.0 | UI Library |
| Vite | 5.0.8 | Build tool, Dev server |
| TailwindCSS | 3.3.6 | Utility-first CSS framework |
| React Router | 6.20.1 | Client-side routing |
| Axios | 1.6.2 | HTTP client |

### 2.2. Backend

| Công nghệ | Phiên bản | Mục đích |
|-----------|-----------|----------|
| Node.js | 18+ | Runtime environment |
| Express.js | 4.18.2 | Web framework |
| SQLite | - | Database |
| Knex.js | 3.0.1 | Query builder & migrations |
| Better-sqlite3 | 9.2.2 | SQLite driver |

### 2.3. Development Tools

- **Concurrently**: Chạy client & server đồng thời
- **Nodemon**: Auto-restart server khi code thay đổi
- **Jest**: Testing framework
- **ESLint**: Code linting

---

## 3. DESIGN PATTERNS ĐÃ ÁP DỤNG

### 3.1. Factory Method Pattern

**Vị trí**: `server/src/domain/factory/PizzaFactory.js`

**Mục đích**: Tạo đối tượng Pizza với các size khác nhau từ dữ liệu database.

**Cách hoạt động**:
```javascript
const pizza = PizzaFactory.createPizza(pizzaData, 'M', 1.3);
// Tạo pizza size M với size factor 1.3
```

**Lợi ích**:
- Tách biệt logic tạo object khỏi business logic
- Dễ mở rộng khi thêm loại pizza mới
- Áp dụng size factor tự động

### 3.2. Decorator Pattern

**Vị trí**: `server/src/domain/decorator/`

**Mục đích**: Thêm toppings động vào pizza, có thể chain nhiều toppings.

**Cách hoạt động**:
```javascript
let pizza = new ConcretePizza('Margherita', 100000, 'M', 1.3);
pizza = new CheeseDecorator(pizza, cheeseData);
pizza = new MushroomDecorator(pizza, mushroomData);
// Price: 130000 + 20000 + 15000 = 165000
```

**Lợi ích**:
- Thêm behavior động không sửa base class
- Chain unlimited decorators
- Tuân thủ Open/Closed Principle

### 3.3. Strategy Pattern

**Vị trí**: `server/src/domain/strategy/`

**Mục đích**: Tính phí vận chuyển và xử lý thanh toán với các chiến lược khác nhau.

**Shipping Strategies**:
- **StandardShipping**: Miễn phí nếu >= 200k, ngược lại 20k
- **ExpressShipping**: 40k cố định

**Payment Strategies**:
- **CashOnDelivery**: Thanh toán khi nhận hàng
- **MockMomo**: Giả lập thanh toán MoMo

**Lợi ích**:
- Dễ thêm phương thức mới
- Hoán đổi algorithm tại runtime
- Testable riêng từng strategy

### 3.4. Observer Pattern (Pub/Sub)

**Vị trí**: 
- Backend: `server/src/domain/observer/EventBus.js`
- Frontend: `client/src/services/eventBus.js`

**Mục đích**: Giỏ hàng phát sự kiện khi thay đổi, các UI components tự động cập nhật.

**Events**:
- `CART_UPDATED`: Giỏ hàng thay đổi
- `CART_ITEM_ADDED`: Thêm sản phẩm
- `CART_ITEM_REMOVED`: Xóa sản phẩm

**Lợi ích**:
- Loose coupling giữa components
- Real-time UI updates
- Dễ thêm subscribers mới

### 3.5. Repository Pattern

**Vị trí**: `server/src/infra/repositories/`

**Mục đích**: Tách biệt data access logic khỏi business logic.

**Repositories**:
- **PizzaRepository**: Quản lý pizzas và sizes
- **ToppingRepository**: Quản lý toppings
- **OrderRepository**: Quản lý orders (với transactions)

**Lợi ích**:
- Single Responsibility Principle
- Dễ test với mock repositories
- Thay đổi DB không ảnh hưởng business logic

---

## 4. CƠ SỞ DỮ LIỆU

### 4.1. Schema

**7 bảng chính**:

1. **pizzas**: Danh sách pizza
2. **pizza_sizes**: Size options (S/M/L)
3. **toppings**: Toppings available
4. **customers**: Thông tin khách hàng
5. **orders**: Đơn hàng
6. **order_items**: Items trong đơn
7. **order_item_toppings**: Toppings của items (many-to-many)

### 4.2. Dữ liệu mẫu

- **6 loại pizza**: Margherita, Pepperoni, Hawaii, Gà BBQ, Chay, Hải Sản
- **3 sizes**: S (x1.0), M (x1.3), L (x1.6)
- **10 toppings**: Phô mai, Nấm, Pepperoni, Xúc xích, Hành tây, v.v.

---

## 5. TÍNH NĂNG CHÍNH

### 5.1. Danh sách tính năng

✅ **Xem menu pizza**:
- Hiển thị 6 loại pizza với hình ảnh
- Thông tin chi tiết, giá cả

✅ **Tùy chỉnh pizza**:
- Chọn size (S/M/L)
- Thêm toppings (multi-select)
- Chọn số lượng

✅ **Giỏ hàng thông minh**:
- Cập nhật real-time (Observer pattern)
- Undo/Redo cho thao tác xóa
- Điều chỉnh số lượng

✅ **Đặt hàng**:
- Chọn phương thức vận chuyển (Strategy)
- Chọn phương thức thanh toán (Strategy)
- Điền thông tin khách hàng
- Tính giá server-side (bảo mật)

✅ **Xem đơn hàng**:
- Chi tiết đơn hàng sau khi đặt
- Thông tin khách hàng
- Breakdown giá

### 5.2. Bảo mật

- ✅ Server-side price validation
- ✅ SQL injection prevention (Knex parameterized queries)
- ✅ Input validation
- ✅ CORS configuration

---

## 6. GIAO DIỆN NGƯỜI DÙNG

### 6.1. Trang chủ (/)

[Screenshot trang chủ]

- Banner chào mừng
- Giới thiệu tính năng
- Call-to-action buttons

### 6.2. Menu Pizza (/pizzas)

[Screenshot menu]

- Grid layout responsive
- Hình ảnh pizza chất lượng cao
- Card với thông tin đầy đủ
- Form tùy chỉnh inline

### 6.3. Đặt hàng (/order)

[Screenshot đặt hàng]

- Giỏ hàng bên trái
- Form đặt hàng bên phải
- Real-time price calculation
- Responsive design

### 6.4. Giới thiệu (/about)

[Screenshot giới thiệu]

- Câu chuyện cửa hàng
- Giá trị cốt lõi
- Thông tin liên hệ

---

## 7. HƯỚNG DẪN CÀI ĐẶT VÀ CHẠY

### 7.1. Yêu cầu hệ thống

- Node.js >= 18
- NPM >= 9
- 200MB dung lượng trống

### 7.2. Các bước cài đặt

**Bước 1**: Cài dependencies
```bash
npm install
cd server && npm install
cd ../client && npm install
cd ..
```

**Bước 2**: Setup database
```bash
npm run db:migrate
npm run db:seed
```

**Bước 3**: Chạy dự án
```bash
npm run dev
```

**Bước 4**: Mở trình duyệt
```
Frontend: http://localhost:5173
Backend:  http://localhost:3000
```

### 7.3. Testing

```bash
npm test
```

---

## 8. KẾT LUẬN

### 8.1. Kết quả đạt được

✅ Xây dựng thành công ứng dụng Pizza Online full-stack  
✅ Áp dụng đầy đủ 5 Design Patterns theo yêu cầu  
✅ Code có cấu trúc rõ ràng, dễ maintain và extend  
✅ Giao diện đẹp, responsive, UX tốt  
✅ Có tests và documentation đầy đủ  

### 8.2. Bài học kinh nghiệm

**Về Design Patterns**:
- Hiểu rõ khi nào nên và không nên áp dụng pattern
- Patterns giúp code dễ maintain nhưng cũng tăng complexity
- Balance giữa over-engineering và simplicity

**Về Full-stack Development**:
- Tầm quan trọng của separation of concerns
- Server-side validation không thể thiếu
- Event-driven architecture giúp UI reactive

### 8.3. Hướng phát triển

- [ ] Thêm Authentication & Authorization
- [ ] Admin dashboard
- [ ] Real-time order tracking với WebSocket
- [ ] Payment gateway thật
- [ ] Deployment lên cloud (Vercel, Railway)

---

## PHỤ LỤC

### A. API Endpoints

- `GET /api/pizzas` - Danh sách pizza
- `GET /api/toppings` - Danh sách toppings
- `POST /api/price/quote` - Tính giá
- `POST /api/orders` - Tạo đơn hàng
- `GET /api/orders/:id` - Chi tiết đơn

### B. Cấu trúc thư mục

```
pizza-online/
├── client/          # React frontend
├── server/          # Express backend
│   ├── src/
│   │   ├── domain/      # Design Patterns
│   │   ├── infra/       # Database & Repos
│   │   └── api/         # Routes
│   ├── migrations/
│   └── seeds/
└── package.json
```

### C. Dependencies chính

**Frontend**: react, react-router-dom, axios, tailwindcss  
**Backend**: express, knex, better-sqlite3  
**Dev**: vite, nodemon, jest, concurrently  

---

**Ngày hoàn thành**: [Ngày tháng năm]

**Chữ ký sinh viên**

[Chữ ký]





