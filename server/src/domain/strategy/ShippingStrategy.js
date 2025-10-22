// Strategy Pattern for Shipping
export class ShippingStrategy {
    calculateFee(subtotal) {
        throw new Error('calculateFee() must be implemented');
    }

    getEstimatedTime() {
        throw new Error('getEstimatedTime() must be implemented');
    }
}

export class StandardShipping extends ShippingStrategy {
    calculateFee(subtotal) {
        if (subtotal >= 200000) {
            return 0; // Free shipping for orders over 200k
        }
        return 20000;
    }

    getEstimatedTime() {
        return '45-60 minutes';
    }
}

export class ExpressShipping extends ShippingStrategy {
    calculateFee(subtotal) {
        return 40000; // Fixed express fee
    }

    getEstimatedTime() {
        return '20-30 minutes';
    }
}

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





