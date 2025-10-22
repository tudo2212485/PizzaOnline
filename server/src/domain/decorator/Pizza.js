// Abstract Pizza Interface
export class Pizza {
    getDescription() {
        throw new Error('getDescription() must be implemented');
    }

    getPrice() {
        throw new Error('getPrice() must be implemented');
    }

    getToppings() {
        return [];
    }
}

// Concrete Pizza implementation
export class ConcretePizza extends Pizza {
    constructor(name, description, basePrice, size, sizeFactor) {
        super();
        this.name = name;
        this.description = description;
        this.basePrice = basePrice;
        this.size = size;
        this.sizeFactor = sizeFactor;
    }

    getDescription() {
        return `${this.name} (${this.size}) - ${this.description}`;
    }

    getPrice() {
        return this.basePrice * this.sizeFactor;
    }

    getToppings() {
        return [];
    }
}





