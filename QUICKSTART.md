# 🚀 Quick Start Guide - Pizza Online

## Cài Đặt & Chạy Nhanh

### 1. Cài đặt dependencies

```bash
# Cài đặt root dependencies
npm install

# Cài đặt server dependencies
cd server
npm install

# Cài đặt client dependencies
cd ../client
npm install

# Quay về root
cd ..
```

### 2. Setup database

```bash
# Chạy migrations để tạo tables
npm run db:migrate

# Seed dữ liệu mẫu (6 pizzas, 10 toppings)
npm run db:seed
```

### 3. Chạy ứng dụng

```bash
# Chạy cả client và server
npm run dev
```

Mở browser:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3000

### 4. Test API (Optional)

```bash
# Test PriceCalculator
npm test
```

## Luồng Sử Dụng

1. **Trang chủ (/)** - Xem giới thiệu, click "View Menu"
2. **Pizzas (/pizzas)** - Chọn pizza, size, toppings → Add to Cart
3. **Order (/order)** - Điền thông tin, chọn shipping/payment → Place Order
4. **Success** - Nhận order ID, xem chi tiết đơn hàng

## Test API Bằng curl

### Lấy danh sách pizzas
```bash
curl http://localhost:3000/api/pizzas
```

### Lấy toppings
```bash
curl http://localhost:3000/api/toppings
```

### Tính giá
```bash
curl -X POST http://localhost:3000/api/price/quote \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "pizzaId": 1,
        "size": "M",
        "quantity": 2,
        "toppingIds": [1, 2]
      }
    ],
    "shippingMethod": "express"
  }'
```

### Tạo đơn hàng
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer": {
      "name": "Nguyen Van A",
      "phone": "0901234567",
      "email": "test@example.com",
      "address": "123 Test St, HCMC"
    },
    "items": [
      {
        "pizzaId": 1,
        "size": "M",
        "quantity": 1,
        "toppingIds": [1]
      }
    ],
    "shippingMethod": "standard",
    "paymentMethod": "cod"
  }'
```

### Xem đơn hàng
```bash
curl http://localhost:3000/api/orders/1
```

## Troubleshooting

### Port đã được sử dụng

Nếu port 3000 hoặc 5173 đang được sử dụng:

**Server:**
```bash
# Sửa file .env (hoặc tạo mới)
PORT=3001
```

**Client:**
```bash
# Sửa client/vite.config.js
server: {
  port: 5174
}
```

### Database bị lỗi

Xóa và tạo lại database:
```bash
cd server
rm pizza.db
npm run db:migrate
npm run db:seed
```

### Module not found

Cài lại dependencies:
```bash
# Xóa node_modules và cài lại
rm -rf node_modules server/node_modules client/node_modules
npm run install:all
```

## NPM Scripts Hữu Ích

```bash
# Root level
npm run dev              # Chạy cả client & server
npm run dev:server       # Chỉ server
npm run dev:client       # Chỉ client
npm run db:migrate       # Chạy migrations
npm run db:seed          # Seed data
npm test                 # Chạy tests

# Server
cd server
npm run dev              # Dev mode với nodemon
npm start                # Production mode
npm run db:rollback      # Rollback migration
npm test                 # Run Jest tests

# Client
cd client
npm run dev              # Dev mode với Vite
npm run build            # Build for production
npm run preview          # Preview production build
```

## Design Patterns Demo

### Factory Pattern
```javascript
// server/src/domain/factory/PizzaFactory.js
const pizza = PizzaFactory.createPizza(pizzaData, 'M', 1.3);
```

### Decorator Pattern
```javascript
// server/src/domain/decorator/
let pizza = new ConcretePizza(...);
pizza = new CheeseDecorator(pizza, toppingData);
pizza = new MushroomDecorator(pizza, toppingData);
```

### Strategy Pattern
```javascript
// server/src/domain/strategy/
const shippingStrategy = ShippingStrategyFactory.getStrategy('express');
const fee = shippingStrategy.calculateFee(subtotal);
```

### Observer Pattern
```javascript
// client/src/services/eventBus.js & cartService.js
eventBus.subscribe(Events.CART_UPDATED, updateCart);
eventBus.publish(Events.CART_UPDATED, items);
```

## Cấu Trúc Database

- **pizzas** - Danh sách pizza
- **pizza_sizes** - Size options (S/M/L) với size_factor
- **toppings** - Toppings available
- **customers** - Thông tin khách hàng
- **orders** - Đơn hàng
- **order_items** - Items trong đơn
- **order_item_toppings** - Toppings của mỗi item

## Next Steps

Xem [README.md](./README.md) để biết chi tiết về:
- Design patterns implementation
- API documentation
- Testing strategy
- Architecture decisions


