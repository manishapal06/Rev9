// Strategy Interface
class PaymentStrategy {
    pay(amount) {
        throw new Error("pay() must be implemented");
    }
}

// Card Payment Strategy
class CardPayment extends PaymentStrategy {
    pay(amount) {
        console.log(`Processing card payment of ₹${amount}`);
    }
}

// UPI Payment Strategy
class UpiPayment extends PaymentStrategy {
    pay(amount) {
        console.log(`Processing UPI payment of ₹${amount}`);
    }
}

// Bitcoin Payment Strategy
class BitcoinPayment extends PaymentStrategy {
    pay(amount) {
        console.log(`Processing Bitcoin payment of ₹${amount}`);
    }
}

// Context Class
class Payment {
    constructor(strategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy) {
        this.strategy = strategy;
    }

    process(amount) {
        this.strategy.pay(amount);
    }
}

// Usage Example
const payment = new Payment(new CardPayment());
payment.process(1000); // Card payment

payment.setStrategy(new BitcoinPayment());
payment.process(2000); // Bitcoin payment
