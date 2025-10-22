import { useState, useEffect } from 'react'
import { eventBus, Events } from '../services/eventBus'
import { cartService } from '../services/cartService'

function CartPanel({ onUpdateTotal }) {
    const [items, setItems] = useState([])

    useEffect(() => {
        const updateCart = () => {
            setItems(cartService.getItems())
            if (onUpdateTotal) {
                onUpdateTotal(cartService.getTotal())
            }
        }

        updateCart()
        const unsubscribe = eventBus.subscribe(Events.CART_UPDATED, updateCart)

        return () => unsubscribe()
    }, [onUpdateTotal])

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price)
    }

    const handleRemove = (itemId) => {
        if (confirm('Xóa món này khỏi giỏ hàng?')) {
            cartService.removeItem(itemId)
        }
    }

    const handleUndo = () => {
        const success = cartService.undo()
        if (!success) {
            alert('Không có gì để hoàn tác')
        }
    }

    const handleUpdateQuantity = (itemId, newQuantity) => {
        if (newQuantity > 0) {
            cartService.updateQuantity(itemId, newQuantity)
        }
    }

    if (items.length === 0) {
        return (
            <div className="card text-center py-8">
                <p className="text-gray-500 mb-4">Giỏ hàng trống</p>
                <a href="/pizzas" className="btn-primary inline-block">
                    Xem Menu Pizza
                </a>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Giỏ Hàng ({items.length} món)</h2>
                <button onClick={handleUndo} className="btn-secondary text-sm">
                    ↶ Hoàn Tác
                </button>
            </div>

            {items.map(item => {
                const itemPrice = cartService.calculateItemPrice(item)
                const itemTotal = itemPrice * item.quantity

                return (
                    <div key={item.id} className="card">
                        <div className="flex justify-between items-start">
                            <div className="flex-grow">
                                <h3 className="font-bold text-lg">{item.pizzaName}</h3>
                                <p className="text-sm text-gray-600">Kích thước: {item.size}</p>
                                {item.toppings.length > 0 && (
                                    <div className="text-sm text-gray-600 mt-1">
                                        <span className="font-semibold">Topping: </span>
                                        {item.toppings.map(t => t.name).join(', ')}
                                    </div>
                                )}

                                <div className="flex items-center gap-2 mt-3">
                                    <button
                                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                                    >
                                        −
                                    </button>
                                    <span className="px-3">{item.quantity}</span>
                                    <button
                                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                                    >
                                        +
                                    </button>
                                    <span className="ml-4 text-sm text-gray-600">
                                        {formatPrice(itemPrice)} × {item.quantity}
                                    </span>
                                </div>
                            </div>

                            <div className="text-right ml-4">
                                <div className="font-bold text-primary text-lg mb-2">
                                    {formatPrice(itemTotal)}
                                </div>
                                <button
                                    onClick={() => handleRemove(item.id)}
                                    className="text-red-600 hover:text-red-700 text-sm"
                                >
                                    Xóa
                                </button>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default CartPanel

