import { PriceCalculator } from '../src/domain/pricing/PriceCalculator.js';

describe('PriceCalculator', () => {
    let calculator;

    beforeEach(() => {
        calculator = new PriceCalculator();
    });

    test('should calculate price for 1 pizza size M with 2 toppings', () => {
        const pizzaData = {
            id: 1,
            name: 'Margherita',
            description: 'Classic pizza',
            base_price: 100000
        };

        const toppings = [
            { id: 1, name: 'Extra Cheese', price: 15000 },
            { id: 2, name: 'Mushrooms', price: 10000 }
        ];

        const result = calculator.calculateItemPrice(
            pizzaData,
            'M',
            1.3,  // size factor for M
            toppings
        );

        // Expected: (100000 * 1.3) + 15000 + 10000 = 155000
        expect(result.price).toBe(155000);
        expect(result.toppings).toHaveLength(2);
        expect(result.description).toContain('Margherita');
        expect(result.description).toContain('Extra Cheese');
        expect(result.description).toContain('Mushrooms');
    });

    test('should calculate total for multiple items with different shipping strategies', () => {
        const items = [
            {
                pizzaData: {
                    id: 1,
                    name: 'Margherita',
                    base_price: 100000
                },
                size: 'M',
                sizeFactor: 1.3,
                quantity: 2,
                toppings: [
                    { id: 1, name: 'Extra Cheese', price: 15000 }
                ]
            },
            {
                pizzaData: {
                    id: 2,
                    name: 'Pepperoni',
                    base_price: 120000
                },
                size: 'L',
                sizeFactor: 1.6,
                quantity: 1,
                toppings: []
            }
        ];

        // Test with standard shipping
        const standardResult = calculator.calculateOrderTotal(items, 'standard');

        // Item 1: (100000 * 1.3 + 15000) * 2 = 290000
        // Item 2: (120000 * 1.6) * 1 = 192000
        // Subtotal: 482000
        // Shipping: 20000 (standard, under 200k would be 20k but total is over, so free)
        // Actually, subtotal is 482000, so shipping should be free
        expect(standardResult.subtotal).toBe(482000);
        expect(standardResult.shippingFee).toBe(0); // Free for orders >= 200k
        expect(standardResult.total).toBe(482000);

        // Test with express shipping
        const expressResult = calculator.calculateOrderTotal(items, 'express');
        expect(expressResult.subtotal).toBe(482000);
        expect(expressResult.shippingFee).toBe(40000); // Fixed express fee
        expect(expressResult.total).toBe(522000);
    });

    test('should handle duplicate toppings correctly', () => {
        const pizzaData = {
            id: 1,
            name: 'Test Pizza',
            base_price: 100000
        };

        const toppings = [
            { id: 1, name: 'Cheese', price: 10000 },
            { id: 1, name: 'Cheese', price: 10000 },
            { id: 2, name: 'Pepperoni', price: 20000 }
        ];

        const result = calculator.calculateItemPrice(
            pizzaData,
            'S',
            1.0,
            toppings
        );

        // Each topping is added independently (even duplicates)
        // Price: 100000 + 10000 + 10000 + 20000 = 140000
        expect(result.price).toBe(140000);
        expect(result.toppings).toHaveLength(3);
    });

    test('should apply discount when set', () => {
        calculator.setDiscountRate(0.1); // 10% discount

        const items = [
            {
                pizzaData: { name: 'Test', base_price: 100000 },
                size: 'M',
                sizeFactor: 1.0,
                quantity: 1,
                toppings: []
            }
        ];

        const result = calculator.calculateOrderTotal(items, 'standard');

        expect(result.subtotal).toBe(100000);
        expect(result.discount).toBe(10000); // 10% of 100000
        expect(result.total).toBe(110000); // 100000 - 10000 + 20000 (shipping)
    });

    test('should throw error for invalid discount rate', () => {
        expect(() => calculator.setDiscountRate(-0.1)).toThrow();
        expect(() => calculator.setDiscountRate(1.5)).toThrow();
    });

    test('should calculate shipping correctly for small orders', () => {
        const items = [
            {
                pizzaData: { name: 'Small Pizza', base_price: 50000 },
                size: 'S',
                sizeFactor: 1.0,
                quantity: 1,
                toppings: []
            }
        ];

        const result = calculator.calculateOrderTotal(items, 'standard');

        expect(result.subtotal).toBe(50000);
        expect(result.shippingFee).toBe(20000); // Standard shipping for orders < 200k
        expect(result.total).toBe(70000);
    });

    test('should calculate correctly with no toppings', () => {
        const pizzaData = {
            id: 1,
            name: 'Plain Pizza',
            base_price: 80000
        };

        const result = calculator.calculateItemPrice(pizzaData, 'L', 1.6, []);

        expect(result.price).toBe(128000); // 80000 * 1.6
        expect(result.toppings).toHaveLength(0);
    });
});





