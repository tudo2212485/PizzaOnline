// Observer Pattern - Event Bus for Cart updates
class EventBus {
    constructor() {
        this.subscribers = {}
    }

    subscribe(eventName, callback) {
        if (!this.subscribers[eventName]) {
            this.subscribers[eventName] = []
        }

        this.subscribers[eventName].push(callback)

        // Return unsubscribe function
        return () => {
            this.subscribers[eventName] = this.subscribers[eventName].filter(
                cb => cb !== callback
            )
        }
    }

    publish(eventName, data) {
        if (!this.subscribers[eventName]) {
            return
        }

        this.subscribers[eventName].forEach(callback => {
            try {
                callback(data)
            } catch (error) {
                console.error(`Error in subscriber for ${eventName}:`, error)
            }
        })
    }
}

// Singleton instance
export const eventBus = new EventBus()

// Event names
export const Events = {
    CART_UPDATED: 'cart:updated',
    CART_ITEM_ADDED: 'cart:item:added',
    CART_ITEM_REMOVED: 'cart:item:removed',
    CART_CLEARED: 'cart:cleared'
}





