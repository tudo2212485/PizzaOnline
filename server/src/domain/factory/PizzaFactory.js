import { ConcretePizza } from '../decorator/Pizza.js';
import { GenericToppingDecorator } from '../decorator/ToppingDecorator.js';

// Factory Method Pattern for creating Pizza objects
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

        // Apply decorator pattern for each topping
        for (const topping of toppings) {
            pizza = this.applyTopping(pizza, topping);
        }

        return pizza;
    }

    static applyTopping(pizza, toppingData) {
        return new GenericToppingDecorator(pizza, toppingData);
    }
}

// Alternative: Abstract Factory Pattern
export class PizzaSizeFactory {
    static getFactory(size) {
        switch (size) {
            case 'S':
                return new SmallPizzaFactory();
            case 'M':
                return new MediumPizzaFactory();
            case 'L':
                return new LargePizzaFactory();
            default:
                throw new Error(`Invalid size: ${size}`);
        }
    }
}

class SmallPizzaFactory {
    createPizza(pizzaData) {
        return PizzaFactory.createPizza(pizzaData, 'S', 1.0);
    }
}

class MediumPizzaFactory {
    createPizza(pizzaData) {
        return PizzaFactory.createPizza(pizzaData, 'M', 1.3);
    }
}

class LargePizzaFactory {
    createPizza(pizzaData) {
        return PizzaFactory.createPizza(pizzaData, 'L', 1.6);
    }
}

