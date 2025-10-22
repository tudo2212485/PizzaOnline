import { Pizza } from './Pizza.js';

// Base Topping Decorator
export class ToppingDecorator extends Pizza {
    constructor(pizza) {
        super();
        this.pizza = pizza;
    }

    getDescription() {
        return this.pizza.getDescription();
    }

    getPrice() {
        return this.pizza.getPrice();
    }

    getToppings() {
        return this.pizza.getToppings();
    }
}

// Concrete Topping Decorators
export class CheeseDecorator extends ToppingDecorator {
    constructor(pizza, toppingData) {
        super(pizza);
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

export class MushroomDecorator extends ToppingDecorator {
    constructor(pizza, toppingData) {
        super(pizza);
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

export class PepperoniDecorator extends ToppingDecorator {
    constructor(pizza, toppingData) {
        super(pizza);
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

export class SeafoodDecorator extends ToppingDecorator {
    constructor(pizza, toppingData) {
        super(pizza);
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

// Generic topping decorator (works for any topping)
export class GenericToppingDecorator extends ToppingDecorator {
    constructor(pizza, toppingData) {
        super(pizza);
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





