# Kiến Trúc Hệ Thống - Pizza Online

## Tổng Quan Kiến Trúc

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT (React SPA)                       │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │   Pages     │  │  Components  │  │   Services   │       │
│  │  (Routes)   │  │   (UI/UX)    │  │ (Cart/API)   │       │
│  └─────────────┘  └──────────────┘  └──────────────┘       │
│         │                │                   │               │
│         └────────────────┴───────────────────┘               │
│                          │                                   │
│                    EventBus (Observer)                       │
└──────────────────────────┼──────────────────────────────────┘
                           │ HTTP/REST
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                   SERVER (Express API)                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                API Routes Layer                       │   │
│  │  /pizzas  /toppings  /orders  /price                │   │
│  └────────────────────┬─────────────────────────────────┘   │
│                       │                                      │
│  ┌────────────────────▼─────────────────────────────────┐   │
│  │              Domain Layer (Patterns)                  │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐           │   │
│  │  │ Factory  │  │Decorator │  │ Strategy │           │   │
│  │  └──────────┘  └──────────┘  └──────────┘           │   │
│  │  ┌──────────┐  ┌──────────┐                         │   │
│  │  │ Observer │  │  Pricing │                         │   │
│  │  └──────────┘  └──────────┘                         │   │
│  └────────────────────┬─────────────────────────────────┘   │
│                       │                                      │
│  ┌────────────────────▼─────────────────────────────────┐   │
│  │          Infrastructure Layer                         │   │
│  │  ┌────────────────┐  ┌──────────────────┐           │   │
│  │  │  Repositories  │  │    Database      │           │   │
│  │  │  (Data Access) │  │  (Knex+SQLite)   │           │   │
│  │  └────────────────┘  └──────────────────┘           │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Layered Architecture

### 1. Client Layer (Frontend)

**Công nghệ:** React + Vite + TailwindCSS

**Cấu trúc:**
```
client/src/
├── pages/          # Route components (Home, Pizzas, Order, etc.)
├── components/     # Reusable UI components
├── services/       # Business logic & API
│   ├── api.js          # Axios client
│   ├── eventBus.js     # Observer pattern
│   └── cartService.js  # Cart management + Undo
└── App.jsx         # Router setup
```

**Responsibilities:**
- Presentation & User Interaction
- Client-side state management
- Observer pattern cho real-time updates
- API communication
- Local storage persistence

### 2. API Layer (Backend Routes)

**Công nghệ:** Express.js

**Cấu trúc:**
```
server/src/api/routes/
├── pizzas.js       # GET /api/pizzas, /api/pizzas/:id
├── toppings.js     # GET /api/toppings
├── price.js        # POST /api/price/quote
└── orders.js       # POST /api/orders, GET /api/orders/:id
```

**Responsibilities:**
- HTTP request/response handling
- Input validation
- Route-level error handling
- Delegate business logic to domain layer

### 3. Domain Layer (Business Logic + Patterns)

**Vị trí:** `server/src/domain/`

#### 3.1 Factory Pattern
```
factory/
└── PizzaFactory.js
    - createPizza(pizzaData, size, sizeFactor)
    - createPizzaWithToppings(...)
    - applyTopping(pizza, topping)
```

**Vai trò:** Tạo đối tượng Pizza với size factors từ DB data

#### 3.2 Decorator Pattern
```
decorator/
├── Pizza.js                # Abstract base class
└── ToppingDecorator.js     # Concrete decorators
    - GenericToppingDecorator
    - CheeseDecorator
    - MushroomDecorator
    - etc.
```

**Vai trò:** Thêm toppings động, chain nhiều decorators

#### 3.3 Strategy Pattern
```
strategy/
├── ShippingStrategy.js
│   - StandardShipping (free if >= 200k, else 20k)
│   - ExpressShipping (40k fixed)
└── PaymentStrategy.js
    - CashOnDelivery
    - MockMomo
```

**Vai trò:** Hoán đổi thuật toán shipping/payment

#### 3.4 Observer Pattern
```
observer/
└── EventBus.js
    - subscribe(event, callback)
    - publish(event, data)
    - unsubscribeAll(event)
```

**Vai trò:** Pub/Sub cho cart updates

#### 3.5 Price Calculator (Facade)
```
pricing/
└── PriceCalculator.js
    - calculateItemPrice(...)
    - calculateOrderTotal(...)
    - setDiscountRate(rate)
```

**Vai trò:** Phối hợp Factory + Decorator + Strategy

### 4. Infrastructure Layer

**Vị trí:** `server/src/infra/`

#### 4.1 Database
```
database.js         # Knex instance configuration
```

#### 4.2 Repositories (Data Access)
```
repositories/
├── PizzaRepository.js
│   - findAll()
│   - findById(id)
│   - findByIdWithSize(id, size)
├── ToppingRepository.js
│   - findAll()
│   - findByIds(ids)
└── OrderRepository.js
    - create(orderData)      # Transaction
    - findById(id)
    - findAll(limit, offset)
    - updateStatus(id, status)
```

**Vai trò:** Abstract data access, tách biệt DB concerns

## Data Flow

### Đặt Hàng Flow (POST /api/orders)

```
1. Client Form Submission
   ↓
2. API Route (/api/orders)
   - Validate customer info
   - Validate items structure
   ↓
3. Fetch Data (Infrastructure)
   - PizzaRepository.findByIdWithSize()
   - ToppingRepository.findByIds()
   ↓
4. Calculate Price (Domain)
   - PizzaFactory.createPizza()
   - Apply ToppingDecorators
   - ShippingStrategy.calculateFee()
   - PriceCalculator.calculateOrderTotal()
   ↓
5. Process Payment (Domain)
   - PaymentStrategy.processPayment()
   ↓
6. Save Order (Infrastructure)
   - OrderRepository.create() [Transaction]
     • Insert/Update customer
     • Insert order
     • Insert order_items
     • Insert order_item_toppings
   ↓
7. Return Response
   - orderId, total, payment info
```

### Cart Update Flow (Observer Pattern)

```
1. User Action (Add/Remove Item)
   ↓
2. CartService
   - Update items array
   - Save to localStorage
   - Publish CART_UPDATED event
   ↓
3. EventBus
   - Notify all subscribers
   ↓
4. Subscribers Update
   - Header (cart count & total)
   - CartPanel (item list)
   - Any other observers
```

## Design Decisions

### 1. Tại sao sử dụng Repository Pattern?

**Lý do:**
- Tách biệt data access khỏi business logic
- Dễ test (mock repositories)
- Thay đổi DB không ảnh hưởng domain layer
- Single Responsibility Principle

### 2. Tại sao tính giá ở server?

**Security:**
- Client có thể bị manipulate
- Server là single source of truth
- Validate pricing trước khi lưu DB

### 3. Tại sao dùng Observer cho Cart?

**Benefits:**
- Loose coupling giữa components
- Auto-update UI khi state thay đổi
- Dễ thêm subscribers mới
- Không cần prop drilling

### 4. Tại sao dùng Strategy cho Shipping/Payment?

**Flexibility:**
- Dễ thêm methods mới
- Không sửa existing code (Open/Closed)
- Testable từng strategy riêng
- Runtime switching

### 5. Tại sao dùng Decorator cho Toppings?

**Dynamic Behavior:**
- Thêm features không sửa base class
- Chain unlimited toppings
- Separation of concerns
- Follows OCP (Open/Closed Principle)

## Database Schema Design

### Normalization

**Third Normal Form (3NF):**
- No transitive dependencies
- Each table has single purpose
- Foreign keys maintain referential integrity

### Key Relationships

```
pizzas (1) ──→ (*) pizza_sizes
pizzas (1) ──→ (*) order_items
toppings (*) ──→ (*) order_items [through order_item_toppings]
customers (1) ──→ (*) orders
orders (1) ──→ (*) order_items
```

### Indexes (Potential Optimization)

```sql
CREATE INDEX idx_pizza_sizes_pizza_id ON pizza_sizes(pizza_id);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_orders_customer_id ON orders(customer_id);
CREATE INDEX idx_orders_created_at ON orders(created_at);
```

## Error Handling Strategy

### Client
- Try/catch cho async operations
- User-friendly error messages
- Fallback UI states (loading, error)

### Server
- Input validation
- Repository error handling
- Route-level try/catch
- Global error handler
- Proper HTTP status codes

## Testing Strategy

### Unit Tests (Jest)
- PriceCalculator logic
- Domain pattern implementations
- Pure functions

### Integration Tests (Future)
- API endpoints
- Database operations
- End-to-end workflows

### Manual Testing
- Browser testing
- API testing (curl/Postman)
- Cross-browser compatibility

## Performance Considerations

### Current
- SQLite for simplicity
- In-memory calculations
- LocalStorage for cart persistence

### Future Optimizations
- Redis caching
- Database connection pooling
- Query optimization
- CDN for static assets
- Code splitting (React lazy loading)

## Security Measures

### Implemented
- Server-side price validation
- Input sanitization (Knex prevents SQL injection)
- CORS configuration

### Future
- Authentication (JWT)
- Authorization (RBAC)
- Rate limiting
- HTTPS in production
- Environment variable protection

## Scalability Path

### Phase 1 (Current)
- Single server
- SQLite database
- Monolithic architecture

### Phase 2 (Future)
- PostgreSQL/MySQL
- Separate API & Frontend servers
- Redis for sessions/cache

### Phase 3 (Future)
- Microservices (Order Service, Pizza Service, etc.)
- Message queue (RabbitMQ/Kafka)
- Container orchestration (Docker + Kubernetes)
- Load balancing

## Monitoring & Logging (Future)

- Winston/Pino for structured logging
- Error tracking (Sentry)
- Performance monitoring (New Relic, DataDog)
- Database query analysis

## Deployment Architecture (Future)

```
[Cloudflare CDN]
       │
       ↓
[Load Balancer]
       │
   ┌───┴───┐
   ↓       ↓
[Server1] [Server2]
   │       │
   └───┬───┘
       ↓
  [Database Primary]
       │
       ↓
  [Database Replica]
```

---

**Kết luận:** Dự án được thiết kế với kiến trúc layered rõ ràng, áp dụng Design Patterns phù hợp cho từng use case, và có roadmap mở rộng trong tương lai.





