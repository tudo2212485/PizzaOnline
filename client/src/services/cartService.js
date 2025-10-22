import { eventBus, Events } from './eventBus'

// Cart Service using Observer pattern
class CartService {
    constructor() {
        this.items = this.loadFromStorage()
        this.history = [] // For undo/redo
    }

    loadFromStorage() {
        try {
            const saved = localStorage.getItem('cart')
            return saved ? JSON.parse(saved) : []
        } catch (error) {
            console.error('Error loading cart:', error)
            return []
        }
    }

    saveToStorage() {
        try {
            localStorage.setItem('cart', JSON.stringify(this.items))
        } catch (error) {
            console.error('Error saving cart:', error)
        }
    }

    addItem(pizza, size, toppings = [], quantity = 1) {
        // Create item with unique key
        const item = {
            id: Date.now() + Math.random(),
            pizzaId: pizza.id,
            pizzaName: pizza.name,
            pizzaDescription: pizza.description,
            basePrice: pizza.base_price,
            size,
            sizeFactor: pizza.available_sizes.find(s => s.size === size)?.size_factor || 1.0,
            toppings: toppings.map(t => ({
                id: t.id,
                name: t.name,
                price: t.price
            })),
            quantity
        }

        this.items.push(item)
        this.saveToStorage()

        // Notify observers
        eventBus.publish(Events.CART_ITEM_ADDED, item)
        eventBus.publish(Events.CART_UPDATED, this.items)

        return item
    }

    removeItem(itemId) {
        // Save to history for undo
        this.history.push([...this.items])
        if (this.history.length > 10) {
            this.history.shift() // Keep only last 10 states
        }

        const index = this.items.findIndex(item => item.id === itemId)
        if (index !== -1) {
            const removed = this.items.splice(index, 1)[0]
            this.saveToStorage()

            eventBus.publish(Events.CART_ITEM_REMOVED, removed)
            eventBus.publish(Events.CART_UPDATED, this.items)
        }
    }

    updateQuantity(itemId, quantity) {
        const item = this.items.find(item => item.id === itemId)
        if (item && quantity > 0) {
            item.quantity = quantity
            this.saveToStorage()
            eventBus.publish(Events.CART_UPDATED, this.items)
        }
    }

    undo() {
        if (this.history.length > 0) {
            this.items = this.history.pop()
            this.saveToStorage()
            eventBus.publish(Events.CART_UPDATED, this.items)
            return true
        }
        return false
    }

    clear() {
        this.items = []
        this.history = []
        this.saveToStorage()
        eventBus.publish(Events.CART_CLEARED)
        eventBus.publish(Events.CART_UPDATED, this.items)
    }

    getItems() {
        return [...this.items]
    }

    getItemCount() {
        return this.items.reduce((sum, item) => sum + item.quantity, 0)
    }

    calculateItemPrice(item) {
        let price = item.basePrice * item.sizeFactor
        item.toppings.forEach(topping => {
            price += topping.price
        })
        return price
    }

    getTotal() {
        return this.items.reduce((sum, item) => {
            return sum + (this.calculateItemPrice(item) * item.quantity)
        }, 0)
    }
}

// Singleton instance
export const cartService = new CartService()





