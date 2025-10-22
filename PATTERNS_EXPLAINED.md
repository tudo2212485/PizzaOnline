# Design Patterns Chi Tiết - Pizza Online

## Tổng Quan

Dự án Pizza Online minh họa 5 design patterns chính:

1. **Factory Method** - Tạo objects
2. **Decorator** - Thêm behavior động
3. **Strategy** - Hoán đổi algorithms
4. **Observer** - Event-driven updates
5. **Repository** - Data access abstraction

---

## 1. Factory Method Pattern

### 📍 Vị Trí
`server/src/domain/factory/PizzaFactory.js`

### 🎯 Mục Đích
Đóng gói logic tạo đối tượng Pizza với các configurations khác nhau (size, toppings).

### 💡 Vấn Đề Giải Quyết
- Tạo Pizza objects phức tạp với nhiều parameters
- Áp dụng size factor từ database
- Tách biệt creation logic khỏi business logic

### 📝 Implementation

```javascript
// Factory Method
export class PizzaFactory {
  static createPizza(pizzaData, size, sizeFactor) {
    return new ConcretePizza(
      pizzaData.name,
      pizzaData.description,
      pizzaData.base_price,
      size,
      sizeFactor
    );
  }

  static createPizzaWithToppings(pizzaData, size, sizeFactor, toppings = []) {
    let pizza = this.createPizza(pizzaData, size, sizeFactor);
    
    // Chain decorators
    for (const topping of toppings) {
      pizza = new GenericToppingDecorator(pizza, topping);
    }
    
    return pizza;
  }
}
```

### 🔨 Usage Example

```javascript
// Trong PriceCalculator
const pizza = PizzaFactory.createPizza(
  { name: 'Margherita', base_price: 89000, ... },
  'M',
  1.3
);

console.log(pizza.getPrice()); // 115700 (89000 * 1.3)
```

### ✅ Benefits
- Single Responsibility: PizzaFactory chỉ lo tạo objects
- Easy to extend: Thêm pizza types mới không ảnh hưởng existing code
- Consistency: Tất cả pizzas được tạo theo cùng một pattern

### 🎓 OOP Principles
- **Encapsulation**: Creation logic được đóng gói
- **Abstraction**: Client không cần biết implementation details

---

## 2. Decorator Pattern

### 📍 Vị Trí
`server/src/domain/decorator/`

### 🎯 Mục Đích
Thêm toppings (responsibilities) vào Pizza objects một cách động, không sửa base class.

### 💡 Vấn Đề Giải Quyết
- User muốn customize pizza với nhiều toppings
- Số lượng combinations là vô hạn
- Không thể tạo subclass cho mỗi combination

### 📝 Implementation

```javascript
// Base Component
export class Pizza {
  getDescription() { throw new Error('Must implement'); }
  getPrice() { throw new Error('Must implement'); }
  getToppings() { return []; }
}

// Concrete Component
export class ConcretePizza extends Pizza {
  constructor(name, description, basePrice, size, sizeFactor) {
    super();
    this.name = name;
    this.basePrice = basePrice;
    this.sizeFactor = sizeFactor;
  }

  getDescription() {
    return `${this.name} (${this.size})`;
  }

  getPrice() {
    return this.basePrice * this.sizeFactor;
  }
}

// Decorator
export class GenericToppingDecorator extends Pizza {
  constructor(pizza, toppingData) {
    super();
    this.pizza = pizza;
    this.toppingData = toppingData;
  }

  getDescription() {
    return `${this.pizza.getDescription()}, + ${this.toppingData.name}`;
  }

  getPrice() {
    return this.pizza.getPrice() + this.toppingData.price;
  }

  getToppings() {
    return [...this.pizza.getToppings(), this.toppingData];
  }
}
```

### 🔨 Usage Example

```javascript
let pizza = new ConcretePizza('Margherita', ..., 100000, 'M', 1.3);
// Price: 130000

pizza = new GenericToppingDecorator(pizza, { name: 'Cheese', price: 15000 });
// Price: 145000
// Description: "Margherita (M), + Cheese"

pizza = new GenericToppingDecorator(pizza, { name: 'Mushroom', price: 10000 });
// Price: 155000
// Description: "Margherita (M), + Cheese, + Mushroom"

console.log(pizza.getPrice());       // 155000
console.log(pizza.getDescription()); // Full description
console.log(pizza.getToppings());    // [cheese, mushroom]
```

### ✅ Benefits
- **Open/Closed Principle**: Thêm toppings mới không sửa existing code
- **Flexible**: Chain unlimited decorators
- **Dynamic**: Apply decorators at runtime
- **Single Responsibility**: Mỗi decorator làm 1 việc

### 🎓 OOP Principles
- **Composition over Inheritance**: Wrap objects thay vì extend
- **Polymorphism**: Decorators implement cùng interface với Pizza

---

## 3. Strategy Pattern

### 📍 Vị Trí
`server/src/domain/strategy/`

### 🎯 Mục Đích
Cho phép hoán đổi shipping/payment algorithms tại runtime.

### 💡 Vấn Đề Giải Quyết
- Nhiều cách tính shipping fee khác nhau
- Nhiều phương thức thanh toán
- Tránh if/else phức tạp
- Dễ thêm methods mới

### 📝 Implementation

#### Shipping Strategy

```javascript
// Strategy Interface
export class ShippingStrategy {
  calculateFee(subtotal) {
    throw new Error('Must implement');
  }
  
  getEstimatedTime() {
    throw new Error('Must implement');
  }
}

// Concrete Strategy 1
export class StandardShipping extends ShippingStrategy {
  calculateFee(subtotal) {
    if (subtotal >= 200000) {
      return 0; // Free shipping
    }
    return 20000;
  }

  getEstimatedTime() {
    return '45-60 minutes';
  }
}

// Concrete Strategy 2
export class ExpressShipping extends ShippingStrategy {
  calculateFee(subtotal) {
    return 40000; // Fixed fee
  }

  getEstimatedTime() {
    return '20-30 minutes';
  }
}

// Factory for strategies
export class ShippingStrategyFactory {
  static getStrategy(method) {
    switch (method?.toLowerCase()) {
      case 'standard':
        return new StandardShipping();
      case 'express':
        return new ExpressShipping();
      default:
        return new StandardShipping();
    }
  }
}
```

#### Payment Strategy

```javascript
export class CashOnDelivery extends PaymentStrategy {
  processPayment(amount, customerInfo) {
    return {
      success: true,
      method: 'COD',
      message: `Payment of ${amount}đ will be collected on delivery`
    };
  }
}

export class MockMomo extends PaymentStrategy {
  processPayment(amount, customerInfo) {
    const success = Math.random() > 0.1; // 90% success
    return {
      success,
      method: 'MoMo',
      message: success ? 'Payment processed' : 'Payment failed',
      transactionId: success ? `MOMO-${Date.now()}` : null
    };
  }
}
```

### 🔨 Usage Example

```javascript
// Client code
const shippingMethod = 'express'; // From user selection
const strategy = ShippingStrategyFactory.getStrategy(shippingMethod);

const fee = strategy.calculateFee(150000);
const time = strategy.getEstimatedTime();

console.log(`Fee: ${fee}đ, Estimated: ${time}`);
// Output: "Fee: 40000đ, Estimated: 20-30 minutes"

// Easy to switch
const standardStrategy = ShippingStrategyFactory.getStrategy('standard');
console.log(standardStrategy.calculateFee(150000)); // 20000
console.log(standardStrategy.calculateFee(250000)); // 0 (free)
```

### ✅ Benefits
- **Open/Closed**: Thêm shipping methods không sửa existing code
- **Testable**: Test từng strategy riêng
- **Runtime Switching**: User chọn strategy khi đặt hàng
- **No Conditionals**: Không cần if/else chains

### 🎓 OOP Principles
- **Polymorphism**: Tất cả strategies implement cùng interface
- **Encapsulation**: Algorithm details ẩn bên trong strategy classes

---

## 4. Observer Pattern (Pub/Sub)

### 📍 Vị Trí
- Backend: `server/src/domain/observer/EventBus.js`
- Frontend: `client/src/services/eventBus.js`, `client/src/services/cartService.js`

### 🎯 Mục Đích
Tạo one-to-many dependency: khi Cart thay đổi, tất cả subscribers tự động được notify.

### 💡 Vấn Đề Giải Quyết
- Header cần biết cart count/total
- CartPanel cần biết items changed
- Không muốn tight coupling giữa Cart và UI components
- Tránh prop drilling

### 📝 Implementation

#### EventBus (Subject)

```javascript
export class EventBus {
  constructor() {
    this.subscribers = {}; // { eventName: [callbacks] }
  }

  subscribe(eventName, callback) {
    if (!this.subscribers[eventName]) {
      this.subscribers[eventName] = [];
    }
    
    this.subscribers[eventName].push(callback);
    
    // Return unsubscribe function
    return () => {
      this.subscribers[eventName] = this.subscribers[eventName]
        .filter(cb => cb !== callback);
    };
  }

  publish(eventName, data) {
    if (!this.subscribers[eventName]) return;
    
    this.subscribers[eventName].forEach(callback => {
      try {
        callback(data);
      } catch (error) {
        console.error(`Error in subscriber for ${eventName}:`, error);
      }
    });
  }
}

// Singleton
export const eventBus = new EventBus();

// Event constants
export const Events = {
  CART_UPDATED: 'cart:updated',
  CART_ITEM_ADDED: 'cart:item:added',
  CART_ITEM_REMOVED: 'cart:item:removed'
};
```

#### Publisher (CartService)

```javascript
class CartService {
  addItem(pizza, size, toppings, quantity) {
    const item = { /* ... */ };
    this.items.push(item);
    
    // Notify observers
    eventBus.publish(Events.CART_ITEM_ADDED, item);
    eventBus.publish(Events.CART_UPDATED, this.items);
  }

  removeItem(itemId) {
    this.items = this.items.filter(item => item.id !== itemId);
    
    // Notify observers
    eventBus.publish(Events.CART_UPDATED, this.items);
  }
}
```

#### Subscriber (React Component)

```javascript
function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);

  useEffect(() => {
    const updateCart = () => {
      setCartCount(cartService.getItemCount());
      setCartTotal(cartService.getTotal());
    };

    // Subscribe to cart updates
    const unsubscribe = eventBus.subscribe(Events.CART_UPDATED, updateCart);
    
    // Cleanup on unmount
    return () => unsubscribe();
  }, []);

  return (
    <div>Cart: {cartCount} items - {cartTotal}đ</div>
  );
}
```

### 🔨 Flow Diagram

```
User clicks "Add to Cart"
         │
         ↓
  CartService.addItem()
         │
         ├─→ Update items array
         ├─→ Save to localStorage
         └─→ eventBus.publish(CART_UPDATED, items)
                      │
         ┌────────────┼────────────┐
         ↓            ↓            ↓
     Header     CartPanel    CartSummary
         │            │            │
         └────────────┴────────────┘
              All update UI automatically
```

### ✅ Benefits
- **Loose Coupling**: Cart không biết ai đang lắng nghe
- **Scalability**: Dễ thêm subscribers mới
- **Real-time**: UI tự động cập nhật
- **No Prop Drilling**: Không cần pass callbacks qua nhiều levels

### 🎓 OOP Principles
- **Separation of Concerns**: Cart chỉ lo business logic, không lo UI updates
- **Open/Closed**: Thêm observers không sửa Cart code

---

## 5. Repository Pattern

### 📍 Vị Trí
`server/src/infra/repositories/`

### 🎯 Mục Đích
Tách biệt data access logic khỏi business logic.

### 💡 Vấn Đề Giải Quyết
- Business logic không nên biết về SQL
- Dễ test với mock repositories
- Thay đổi database không ảnh hưởng domain layer
- Centralize data access

### 📝 Implementation

```javascript
export class PizzaRepository {
  async findAll() {
    const pizzas = await db('pizzas').select('*');
    
    for (const pizza of pizzas) {
      const sizes = await db('pizza_sizes')
        .where('pizza_id', pizza.id)
        .select('size', 'size_factor');
      
      pizza.available_sizes = sizes;
    }
    
    return pizzas;
  }

  async findByIdWithSize(id, size) {
    const pizza = await this.findById(id);
    
    if (!pizza) return null;
    
    const sizeData = pizza.available_sizes.find(s => s.size === size);
    if (!sizeData) {
      throw new Error(`Size ${size} not available`);
    }
    
    return {
      ...pizza,
      size: size,
      size_factor: sizeData.size_factor
    };
  }
}
```

### 🔨 Usage in API Route

```javascript
// Without Repository (Bad)
router.get('/pizzas', async (req, res) => {
  const pizzas = await db('pizzas').select('*'); // Direct DB access
  res.json(pizzas);
});

// With Repository (Good)
const pizzaRepository = new PizzaRepository();

router.get('/pizzas', async (req, res) => {
  const pizzas = await pizzaRepository.findAll(); // Clean abstraction
  res.json(pizzas);
});
```

### ✅ Benefits
- **Single Responsibility**: Repository chỉ lo data access
- **Testability**: Mock repository trong tests
- **Maintainability**: Thay đổi DB query không ảnh hưởng business logic
- **Consistency**: Tất cả data access qua repositories

### 🎓 OOP Principles
- **Abstraction**: Hide database implementation details
- **Encapsulation**: Database logic đóng gói trong repositories

---

## Pattern Collaboration

Các patterns làm việc cùng nhau trong `PriceCalculator`:

```javascript
export class PriceCalculator {
  calculateOrderTotal(items, shippingMethod = 'standard') {
    let subtotal = 0;

    for (const item of items) {
      // 1. FACTORY: Tạo pizza
      let pizza = PizzaFactory.createPizza(
        item.pizzaData,
        item.size,
        item.sizeFactor
      );
      
      // 2. DECORATOR: Thêm toppings
      for (const topping of item.toppings || []) {
        pizza = new GenericToppingDecorator(pizza, topping);
      }
      
      subtotal += pizza.getPrice() * item.quantity;
    }

    // 3. STRATEGY: Tính shipping
    const shippingStrategy = ShippingStrategyFactory.getStrategy(shippingMethod);
    const shippingFee = shippingStrategy.calculateFee(subtotal);

    return {
      subtotal,
      shippingFee,
      total: subtotal + shippingFee
    };
  }
}
```

## Kết Luận

Mỗi pattern giải quyết một vấn đề cụ thể:

| Pattern | Giải quyết vấn đề gì? |
|---------|----------------------|
| **Factory** | Tạo objects phức tạp một cách consistent |
| **Decorator** | Thêm behavior động không sửa base class |
| **Strategy** | Hoán đổi algorithms tại runtime |
| **Observer** | Loose coupling, real-time updates |
| **Repository** | Tách data access khỏi business logic |

Kết hợp các patterns tạo nên một hệ thống:
- **Maintainable** - Dễ sửa đổi
- **Extensible** - Dễ mở rộng
- **Testable** - Dễ test
- **Loosely Coupled** - Components độc lập





