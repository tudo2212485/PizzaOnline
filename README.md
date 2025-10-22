# 🍕 Pizza Online - Full-Stack Web Application

Dự án web đặt pizza trực tuyến được xây dựng với JavaScript full-stack, minh họa các Design Patterns quan trọng trong phát triển phần mềm.

## 📋 Mục Lục

- [Tổng Quan](#tổng-quan)
- [Công Nghệ](#công-nghệ)
- [Design Patterns](#design-patterns)
- [Cấu Trúc Thư Mục](#cấu-trúc-thư-mục)
- [Cài Đặt & Chạy](#cài-đặt--chạy)
- [API Endpoints](#api-endpoints)
- [Testing](#testing)
- [Tính Năng](#tính-năng)

## 🎯 Tổng Quan

Pizza Online là một ứng dụng web full-stack cho phép người dùng:
- Xem danh sách pizza từ database
- Tùy chỉnh size (S/M/L) và chọn toppings
- Thêm vào giỏ hàng với cập nhật real-time
- Chọn phương thức vận chuyển và thanh toán
- Đặt hàng và nhận mã đơn hàng

Dự án này được thiết kế để **minh họa các Design Patterns** trong một ứng dụng thực tế, bao gồm Factory, Decorator, Strategy, Observer và Repository patterns.

## 🛠️ Công Nghệ

### Frontend
- **React 18** - UI library
- **Vite** - Build tool & dev server
- **React Router** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite** - Database
- **Knex.js** - SQL query builder & migrations
- **Better-sqlite3** - SQLite driver

### DevOps & Tools
- **Concurrently** - Run multiple processes
- **Nodemon** - Auto-restart server
- **Jest** - Testing framework
- **dotenv** - Environment variables

## 🎨 Design Patterns

### 1. Factory Method / Abstract Factory

**Vị trí:** `server/src/domain/factory/PizzaFactory.js`

**Mục đích:** Tạo đối tượng Pizza với các size khác nhau (S/M/L) từ dữ liệu database.

**Cách hoạt động:**
```javascript
// Tạo pizza với size cụ thể
const pizza = PizzaFactory.createPizza(pizzaData, 'M', 1.3);

// Tạo pizza với toppings
const pizza = PizzaFactory.createPizzaWithToppings(
  pizzaData, 'L', 1.6, toppings
);
```

**Lợi ích:**
- Tách biệt logic tạo đối tượng khỏi business logic
- Dễ mở rộng thêm loại pizza mới
- Áp dụng size factor tự động

### 2. Decorator Pattern

**Vị trí:** `server/src/domain/decorator/`

**Mục đích:** Thêm toppings động vào pizza, mỗi topping là một decorator wrapping pizza object.

**Cách hoạt động:**
```javascript
let pizza = new ConcretePizza('Margherita', ..., 100000, 'M', 1.3);
pizza = new CheeseDecorator(pizza, cheeseTopping);
pizza = new MushroomDecorator(pizza, mushroomTopping);

console.log(pizza.getDescription()); // "Margherita (M) - ..., + Cheese, + Mushrooms"
console.log(pizza.getPrice()); // 130000 + 15000 + 10000 = 155000
```

**Lợi ích:**
- Thêm tính năng động không cần sửa class gốc
- Chain được nhiều decorators
- Tuân thủ Open/Closed Principle

### 3. Strategy Pattern

**Vị trí:** `server/src/domain/strategy/`

**Mục đích:** Tính phí vận chuyển và xử lý thanh toán với các chiến lược khác nhau.

**Shipping Strategy:**
```javascript
// StandardShipping: Free nếu >= 200k, ngược lại 20k
// ExpressShipping: 40k cố định

const strategy = ShippingStrategyFactory.getStrategy('express');
const fee = strategy.calculateFee(subtotal);
const time = strategy.getEstimatedTime(); // "20-30 minutes"
```

**Payment Strategy:**
```javascript
// CashOnDelivery: Thu tiền khi giao hàng
// MockMomo: Giả lập thanh toán MoMo

const paymentStrategy = PaymentStrategyFactory.getStrategy('momo');
const result = paymentStrategy.processPayment(total, customerInfo);
```

**Lợi ích:**
- Dễ thêm phương thức vận chuyển/thanh toán mới
- Hoán đổi thuật toán không ảnh hưởng code khác
- Testable và maintainable

### 4. Observer Pattern (Pub/Sub)

**Vị trí:** 
- Backend: `server/src/domain/observer/EventBus.js`
- Frontend: `client/src/services/eventBus.js`, `client/src/services/cartService.js`

**Mục đích:** Giỏ hàng phát sự kiện khi có thay đổi, các component subscribe để cập nhật real-time.

**Cách hoạt động:**
```javascript
// CartService publish event
eventBus.publish(Events.CART_UPDATED, this.items);

// Header component subscribe
useEffect(() => {
  const unsubscribe = eventBus.subscribe(Events.CART_UPDATED, updateCart);
  return () => unsubscribe();
}, []);
```

**Events:**
- `CART_UPDATED` - Giỏ hàng thay đổi
- `CART_ITEM_ADDED` - Thêm sản phẩm
- `CART_ITEM_REMOVED` - Xóa sản phẩm
- `CART_CLEARED` - Xóa toàn bộ giỏ hàng

**Lợi ích:**
- Loose coupling giữa các components
- Cập nhật UI tự động khi state thay đổi
- Dễ thêm subscribers mới

### 5. Repository Pattern

**Vị trí:** `server/src/infra/repositories/`

**Mục đích:** Tách biệt data access layer khỏi business logic.

**Repositories:**
- `PizzaRepository` - Truy vấn pizzas và sizes
- `ToppingRepository` - Truy vấn toppings
- `OrderRepository` - Tạo và truy vấn orders
- `CustomerRepository` - Quản lý customers (merged trong OrderRepository)

**Lợi ích:**
- Single Responsibility Principle
- Dễ test với mock repositories
- Thay đổi database không ảnh hưởng business logic

### 6. Price Calculator (Facade Pattern)

**Vị trí:** `server/src/domain/pricing/PriceCalculator.js`

**Mục đích:** Tính toán giá phức tạp, phối hợp Factory + Decorator + Strategy.

**Cách hoạt động:**
```javascript
const calculator = new PriceCalculator();
const breakdown = calculator.calculateOrderTotal(items, 'express');
// Returns: { subtotal, discount, shippingFee, total, items, estimatedTime }
```

**Lợi ích:**
- Đóng gói logic phức tạp
- API đơn giản cho client
- Tính giá server-side (security)

## 📁 Cấu Trúc Thư Mục

```
pizza-online/
├── client/                      # React Frontend
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── Layout.jsx       # Main layout với header/footer
│   │   │   ├── PizzaCard.jsx    # Card hiển thị pizza
│   │   │   ├── ToppingSelector.jsx
│   │   │   └── CartPanel.jsx    # Giỏ hàng
│   │   ├── pages/               # Route pages
│   │   │   ├── Home.jsx
│   │   │   ├── Pizzas.jsx
│   │   │   ├── Order.jsx
│   │   │   ├── About.jsx
│   │   │   └── OrderSuccess.jsx
│   │   ├── services/            # Business logic
│   │   │   ├── api.js           # API client
│   │   │   ├── eventBus.js      # Observer pattern
│   │   │   └── cartService.js   # Cart với Undo
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── server/                      # Express Backend
│   ├── src/
│   │   ├── domain/              # 🎯 Design Patterns
│   │   │   ├── factory/
│   │   │   │   └── PizzaFactory.js
│   │   │   ├── decorator/
│   │   │   │   ├── Pizza.js
│   │   │   │   └── ToppingDecorator.js
│   │   │   ├── strategy/
│   │   │   │   ├── ShippingStrategy.js
│   │   │   │   └── PaymentStrategy.js
│   │   │   ├── observer/
│   │   │   │   └── EventBus.js
│   │   │   └── pricing/
│   │   │       └── PriceCalculator.js
│   │   ├── infra/               # Infrastructure
│   │   │   ├── database.js
│   │   │   └── repositories/
│   │   │       ├── PizzaRepository.js
│   │   │       ├── ToppingRepository.js
│   │   │       └── OrderRepository.js
│   │   ├── api/                 # API Routes
│   │   │   └── routes/
│   │   │       ├── pizzas.js
│   │   │       ├── toppings.js
│   │   │       ├── price.js
│   │   │       └── orders.js
│   │   └── index.js             # Server entry
│   ├── migrations/              # Knex migrations
│   ├── seeds/                   # Seed data
│   ├── __tests__/               # Jest tests
│   ├── knexfile.js
│   ├── jest.config.js
│   └── package.json
│
├── package.json                 # Root package
└── README.md
```

## 🚀 Cài Đặt & Chạy

### Yêu Cầu

- Node.js >= 18
- npm >= 9

### Cài Đặt

```bash
# Clone repository
git clone <repository-url>
cd pizza-online

# Cài đặt dependencies cho tất cả packages
npm install
cd server && npm install
cd ../client && npm install
cd ..

# Hoặc dùng script
npm run install:all
```

### Setup Database

```bash
# Chạy migrations
npm run db:migrate

# Seed dữ liệu mẫu (6 pizzas, 10 toppings)
npm run db:seed
```

### Chạy Development

```bash
# Chạy cả client và server cùng lúc
npm run dev

# Server: http://localhost:3000
# Client: http://localhost:5173
```

### Chạy Riêng Lẻ

```bash
# Chỉ server
cd server
npm run dev

# Chỉ client
cd client
npm run dev
```

### Chạy Tests

```bash
# Chạy Jest tests
npm test

# Hoặc trong server folder
cd server
npm test
```

## 📡 API Endpoints

### Pizzas

```http
GET /api/pizzas
```
Trả về danh sách tất cả pizzas với available_sizes.

```http
GET /api/pizzas/:id
```
Trả về chi tiết một pizza.

### Toppings

```http
GET /api/toppings
```
Trả về danh sách tất cả toppings.

### Price Quote

```http
POST /api/price/quote
Content-Type: application/json

{
  "items": [
    {
      "pizzaId": 1,
      "size": "M",
      "quantity": 2,
      "toppingIds": [1, 2]
    }
  ],
  "shippingMethod": "express"
}
```

Trả về breakdown giá sử dụng Strategy + Decorator patterns.

### Orders

```http
POST /api/orders
Content-Type: application/json

{
  "customer": {
    "name": "Nguyen Van A",
    "phone": "0901234567",
    "email": "example@email.com",
    "address": "123 Main St, District 1, HCMC"
  },
  "items": [...],
  "shippingMethod": "standard",
  "paymentMethod": "cod"
}
```

Tạo đơn hàng mới. Server tự tính giá (không tin client).

```http
GET /api/orders/:id
```

Trả về chi tiết đơn hàng.

## 🧪 Testing

Dự án bao gồm unit tests cho `PriceCalculator` sử dụng Jest.

**Test cases:**
- ✅ Tính giá 1 pizza size M + 2 toppings
- ✅ Tính tổng nhiều items với shipping strategies khác nhau
- ✅ Xử lý duplicate toppings
- ✅ Áp dụng discount
- ✅ Shipping fees cho đơn nhỏ/lớn
- ✅ Pizza không có toppings

```bash
# Chạy tests
npm test

# Xem coverage
cd server && npm test -- --coverage
```

## ✨ Tính Năng

### Frontend

- [x] **Home Page** - Banner, CTA buttons
- [x] **Pizzas Page** - Danh sách pizzas với filter
- [x] **Order Page** - Giỏ hàng, form đặt hàng
- [x] **About Page** - Giới thiệu patterns
- [x] **Real-time Cart** - Observer pattern, cập nhật header
- [x] **Undo/Redo** - Command pattern cơ bản cho cart
- [x] **Responsive Design** - TailwindCSS, mobile-friendly
- [x] **Size Selection** - S/M/L với size factors
- [x] **Topping Customization** - Checkbox multi-select
- [x] **Shipping Options** - Standard/Express
- [x] **Payment Methods** - COD/MoMo

### Backend

- [x] **RESTful API** - Express routes
- [x] **Server-side Validation** - Không tin client
- [x] **Price Calculation** - Factory + Decorator + Strategy
- [x] **Database Migrations** - Knex migrations
- [x] **Seed Data** - 6 pizzas, 10 toppings
- [x] **Transaction Support** - Order creation với Knex transactions
- [x] **Error Handling** - Try/catch, proper status codes
- [x] **CORS** - Configured cho dev

## 🗄️ Database Schema

### pizzas
- id (PK)
- name
- description
- base_price

### pizza_sizes
- id (PK)
- pizza_id (FK)
- size (S/M/L)
- size_factor (1.0/1.3/1.6)

### toppings
- id (PK)
- name
- price

### customers
- id (PK)
- name
- phone
- email
- address

### orders
- id (PK)
- customer_id (FK)
- status
- shipping_method
- payment_method
- subtotal
- discount
- shipping_fee
- total
- created_at

### order_items
- id (PK)
- order_id (FK)
- pizza_id (FK)
- size
- quantity
- unit_price

### order_item_toppings
- order_item_id (FK)
- topping_id (FK)

## 🎓 Bài Học & Best Practices

### 1. Separation of Concerns
- Domain logic tách biệt khỏi infrastructure
- Repository pattern cho data access
- API routes chỉ xử lý HTTP concerns

### 2. Security
- **Không tin client pricing** - Server tự tính giá
- Input validation trên server
- SQL injection prevention với Knex

### 3. Maintainability
- Design patterns giúp code dễ đọc, dễ mở rộng
- Clear naming conventions
- Comments giải thích patterns

### 4. Scalability
- Strategy pattern dễ thêm shipping/payment methods
- Factory pattern dễ thêm pizza types
- Observer pattern giúp UI reactive

## 📸 Screenshots

*(Có thể thêm screenshots của các trang sau khi chạy dự án)*

## 🔮 Mở Rộng Trong Tương Lai

- [ ] Command Pattern cho Undo/Redo đầy đủ
- [ ] State Pattern cho Order status workflow
- [ ] Caching với Redis
- [ ] Authentication & Authorization
- [ ] Admin dashboard
- [ ] Real-time order tracking với WebSocket
- [ ] Email notifications
- [ ] Payment gateway integration thực

## 📝 License

MIT

## 👨‍💻 Author

DoTrungTu - 2212485

---

**Note:** Đây là dự án demo cho mục đích học tập về Design Patterns. Payment và shipping methods là mock/stub implementations.


