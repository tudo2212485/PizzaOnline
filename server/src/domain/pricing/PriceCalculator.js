import { PizzaFactory } from '../factory/PizzaFactory.js';
import { GenericToppingDecorator } from '../decorator/ToppingDecorator.js';
import { ShippingStrategyFactory } from '../strategy/ShippingStrategy.js';

export class PriceCalculator {
    constructor() {
        this.discountRate = 0; // Can be configured
    }

    // Calculate price for a single pizza item with toppings
    calculateItemPrice(pizzaData, size, sizeFactor, toppings = []) {
        let pizza = PizzaFactory.createPizza(pizzaData, size, sizeFactor);

        // Apply topping decorators
        for (const topping of toppings) {
            pizza = new GenericToppingDecorator(pizza, topping);
        }

        return {
            price: pizza.getPrice(),
            description: pizza.getDescription(),
            toppings: pizza.getToppings()
        };
    }

    // Calculate total order breakdown
    calculateOrderTotal(items, shippingMethod = 'standard') {
        // Calculate subtotal
        let subtotal = 0;
        const itemBreakdowns = [];

        for (const item of items) {
            const itemPrice = this.calculateItemPrice(
                item.pizzaData,
                item.size,
                item.sizeFactor,
                item.toppings || []
            );

            const itemTotal = itemPrice.price * item.quantity;
            subtotal += itemTotal;

            itemBreakdowns.push({
                ...item,
                unitPrice: itemPrice.price,
                itemTotal,
                description: itemPrice.description
            });
        }

        // Calculate discount
        const discount = subtotal * this.discountRate;

        // Calculate shipping fee using Strategy pattern
        const shippingStrategy = ShippingStrategyFactory.getStrategy(shippingMethod);
        const shippingFee = shippingStrategy.calculateFee(subtotal);
        const estimatedTime = shippingStrategy.getEstimatedTime();

        // Calculate total
        const total = subtotal - discount + shippingFee;

        return {
            items: itemBreakdowns,
            subtotal,
            discount,
            shippingFee,
            shippingMethod,
            estimatedTime,
            total
        };
    }

    setDiscountRate(rate) {
        if (rate < 0 || rate > 1) {
            throw new Error('Discount rate must be between 0 and 1');
        }
        this.discountRate = rate;
    }
}





