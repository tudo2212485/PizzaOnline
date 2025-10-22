# Contributing to Pizza Online

## Development Setup

1. Fork the repository
2. Clone your fork
3. Install dependencies: `npm run install:all`
4. Setup database: `npm run db:migrate && npm run db:seed`
5. Create a feature branch: `git checkout -b feature/your-feature`

## Code Style

### JavaScript/React
- Use ES6+ syntax
- Use async/await for async operations
- Use arrow functions for callbacks
- Follow existing code formatting

### Naming Conventions
- **Components**: PascalCase (`PizzaCard.jsx`)
- **Files**: camelCase for utils, PascalCase for components
- **Variables**: camelCase
- **Constants**: UPPER_SNAKE_CASE
- **Classes**: PascalCase

### Comments
- Document complex logic
- Explain WHY, not WHAT
- Use JSDoc for functions

```javascript
/**
 * Calculate pizza price with toppings using Decorator pattern
 * @param {Object} pizzaData - Pizza data from database
 * @param {string} size - Size (S/M/L)
 * @param {number} sizeFactor - Size multiplier
 * @param {Array} toppings - Array of topping objects
 * @returns {Object} Price calculation result
 */
calculateItemPrice(pizzaData, size, sizeFactor, toppings = []) {
  // Implementation
}
```

## Design Patterns

When adding new features, consider which design pattern(s) to use:

- **Factory**: For creating complex objects
- **Decorator**: For adding dynamic behavior
- **Strategy**: For interchangeable algorithms
- **Observer**: For event-driven updates
- **Repository**: For data access

## Testing

### Running Tests
```bash
npm test
```

### Writing Tests
- Write tests for business logic
- Test edge cases
- Use descriptive test names

```javascript
describe('PriceCalculator', () => {
  test('should calculate price for pizza with toppings', () => {
    // Arrange
    const pizza = { base_price: 100000 };
    const toppings = [{ price: 10000 }];
    
    // Act
    const result = calculator.calculateItemPrice(pizza, 'M', 1.3, toppings);
    
    // Assert
    expect(result.price).toBe(140000);
  });
});
```

## Git Workflow

### Commit Messages
Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add vegetarian pizza option
fix: correct shipping fee calculation
docs: update API documentation
test: add tests for PriceCalculator
refactor: extract topping logic to decorator
```

### Pull Request Process

1. Update README if needed
2. Add tests for new features
3. Ensure all tests pass
4. Update documentation
5. Request review

## Project Structure

```
pizza-online/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Route pages
│   │   └── services/    # Business logic
│   └── package.json
├── server/          # Express backend
│   ├── src/
│   │   ├── domain/      # Design patterns
│   │   ├── infra/       # Database & repositories
│   │   └── api/         # Routes
│   ├── migrations/      # Database migrations
│   ├── seeds/           # Seed data
│   └── __tests__/       # Tests
└── package.json     # Root package
```

## Adding New Features

### Example: Add New Pizza Type

1. **Database**: Add migration if schema changes needed
2. **Seed**: Add to `seeds/001_initial_data.js`
3. **Backend**: Repository already handles it
4. **Frontend**: Will automatically load from API
5. **Test**: Add test case if business logic changes

### Example: Add New Topping

1. **Database**: Insert into `toppings` table via seed
2. **Backend**: ToppingRepository handles it
3. **Decorator**: GenericToppingDecorator works for all
4. **Frontend**: ToppingSelector loads dynamically
5. **Test**: Verify decorator chain works

### Example: Add New Shipping Method

1. **Strategy**: Create new class extending `ShippingStrategy`
```javascript
export class OvernightShipping extends ShippingStrategy {
  calculateFee(subtotal) {
    return 60000;
  }
  
  getEstimatedTime() {
    return 'Next day delivery';
  }
}
```

2. **Factory**: Add to `ShippingStrategyFactory`
```javascript
case 'overnight':
  return new OvernightShipping();
```

3. **Frontend**: Add option to shipping selection
4. **Test**: Test new strategy

## API Development

### Adding New Endpoint

1. Create route file in `server/src/api/routes/`
2. Import in `server/src/index.js`
3. Use repositories for data access
4. Add error handling
5. Document in README

```javascript
// routes/promotions.js
import express from 'express';
import { PromotionRepository } from '../../infra/repositories/PromotionRepository.js';

const router = express.Router();
const promotionRepo = new PromotionRepository();

router.get('/', async (req, res) => {
  try {
    const promotions = await promotionRepo.findActive();
    res.json(promotions);
  } catch (error) {
    console.error('Error fetching promotions:', error);
    res.status(500).json({ error: 'Failed to fetch promotions' });
  }
});

export default router;
```

## Database Changes

### Creating Migration

```bash
cd server
npx knex migrate:make add_promotions_table
```

### Migration Template

```javascript
export function up(knex) {
  return knex.schema.createTable('promotions', (table) => {
    table.increments('id').primary();
    table.string('code').unique().notNullable();
    table.decimal('discount_percent', 5, 2);
    table.timestamp('valid_from').notNullable();
    table.timestamp('valid_until').notNullable();
  });
}

export function down(knex) {
  return knex.schema.dropTableIfExists('promotions');
}
```

## Frontend Development

### Adding New Page

1. Create component in `client/src/pages/`
2. Add route in `App.jsx`
3. Update navigation in `Layout.jsx`
4. Ensure responsive design

### Adding New Component

1. Create in `client/src/components/`
2. Use TailwindCSS for styling
3. Make it reusable
4. Handle loading/error states

## Common Issues

### Port Already in Use
```bash
# Find process using port
netstat -ano | findstr :3000

# Kill process (Windows)
taskkill /PID <PID> /F
```

### Database Locked
```bash
# Reset database
cd server
rm pizza.db
npm run db:migrate
npm run db:seed
```

### Module Not Found
```bash
# Clear and reinstall
rm -rf node_modules */node_modules
npm run install:all
```

## Questions?

- Open an issue for bugs
- Start a discussion for feature ideas
- Check existing documentation first

## License

By contributing, you agree that your contributions will be licensed under the MIT License.





