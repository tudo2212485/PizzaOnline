// Strategy Pattern for Payment
export class PaymentStrategy {
    processPayment(amount, customerInfo) {
        throw new Error('processPayment() must be implemented');
    }

    getPaymentInfo() {
        throw new Error('getPaymentInfo() must be implemented');
    }
}

export class CashOnDelivery extends PaymentStrategy {
    processPayment(amount, customerInfo) {
        // For COD, just validate amount
        if (amount <= 0) {
            throw new Error('Invalid payment amount');
        }

        return {
            success: true,
            method: 'COD',
            message: `Payment of ${amount}đ will be collected on delivery`,
            transactionId: `COD-${Date.now()}`
        };
    }

    getPaymentInfo() {
        return {
            method: 'Cash on Delivery',
            description: 'Pay when you receive your order'
        };
    }
}

export class MockMomo extends PaymentStrategy {
    processPayment(amount, customerInfo) {
        // Mock MoMo payment
        if (amount <= 0) {
            throw new Error('Invalid payment amount');
        }

        // Simulate payment processing
        const success = Math.random() > 0.1; // 90% success rate for demo

        return {
            success,
            method: 'MoMo',
            message: success
                ? `Payment of ${amount}đ processed successfully via MoMo`
                : 'MoMo payment failed. Please try again.',
            transactionId: success ? `MOMO-${Date.now()}` : null
        };
    }

    getPaymentInfo() {
        return {
            method: 'MoMo E-Wallet',
            description: 'Pay instantly with MoMo app'
        };
    }
}

export class PaymentStrategyFactory {
    static getStrategy(method) {
        switch (method?.toLowerCase()) {
            case 'cod':
            case 'cash':
                return new CashOnDelivery();
            case 'momo':
                return new MockMomo();
            default:
                return new CashOnDelivery();
        }
    }
}





