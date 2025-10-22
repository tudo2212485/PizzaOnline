import { useState } from 'react'
import ToppingSelector from './ToppingSelector'
import { cartService } from '../services/cartService'

function PizzaCard({ pizza, toppings }) {
    const [selectedSize, setSelectedSize] = useState('M')
    const [selectedToppings, setSelectedToppings] = useState([])
    const [quantity, setQuantity] = useState(1)
    const [showToppings, setShowToppings] = useState(false)

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price)
    }

    const calculatePrice = () => {
        const sizeData = pizza.available_sizes.find(s => s.size === selectedSize)
        const sizeFactor = sizeData?.size_factor || 1.0
        let price = pizza.base_price * sizeFactor

        selectedToppings.forEach(topping => {
            price += topping.price
        })

        return price
    }

    const handleAddToCart = () => {
        cartService.addItem(pizza, selectedSize, selectedToppings, quantity)
        alert(`Đã thêm ${quantity}x ${pizza.name} (${selectedSize}) vào giỏ hàng!`)
        setSelectedToppings([])
        setQuantity(1)
        setShowToppings(false)
    }

    return (
        <div className="card hover:shadow-xl transition-shadow overflow-hidden">
            {/* Pizza Image */}
            {pizza.image_url && (
                <div className="w-full h-48 overflow-hidden -mx-6 -mt-6 mb-4">
                    <img
                        src={pizza.image_url}
                        alt={pizza.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect width="400" height="300" fill="%23ddd"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23999"%3E🍕%3C/text%3E%3C/svg%3E';
                        }}
                    />
                </div>
            )}

            <div className="mb-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{pizza.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{pizza.description}</p>
                <p className="text-primary font-bold text-lg">
                    Từ {formatPrice(pizza.base_price)}
                </p>
            </div>

            <div className="space-y-4">
                {/* Size selection */}
                <div>
                    <label className="block text-sm font-semibold mb-2">Kích thước:</label>
                    <div className="flex gap-2">
                        {pizza.available_sizes.map(sizeOption => (
                            <button
                                key={sizeOption.size}
                                onClick={() => setSelectedSize(sizeOption.size)}
                                className={`px-4 py-2 rounded-lg border-2 transition-colors ${selectedSize === sizeOption.size
                                    ? 'border-primary bg-primary text-white'
                                    : 'border-gray-300 hover:border-primary'
                                    }`}
                            >
                                {sizeOption.size}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Toppings */}
                <div>
                    <button
                        onClick={() => setShowToppings(!showToppings)}
                        className="text-sm text-primary hover:underline"
                    >
                        {showToppings ? '− Ẩn Topping' : '+ Thêm Topping'} ({selectedToppings.length} đã chọn)
                    </button>

                    {showToppings && (
                        <ToppingSelector
                            toppings={toppings}
                            selectedToppings={selectedToppings}
                            onToppingsChange={setSelectedToppings}
                        />
                    )}
                </div>

                {/* Quantity */}
                <div>
                    <label className="block text-sm font-semibold mb-2">Số lượng:</label>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        >
                            −
                        </button>
                        <span className="px-4 py-1 border rounded">{quantity}</span>
                        <button
                            onClick={() => setQuantity(quantity + 1)}
                            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        >
                            +
                        </button>
                    </div>
                </div>

                {/* Price and Add to Cart */}
                <div className="border-t pt-4 mt-4">
                    <div className="flex justify-between items-center mb-3">
                        <span className="font-semibold">Tổng cộng:</span>
                        <span className="text-xl font-bold text-primary">
                            {formatPrice(calculatePrice() * quantity)}
                        </span>
                    </div>
                    <button
                        onClick={handleAddToCart}
                        className="btn-primary w-full"
                    >
                        Thêm Vào Giỏ
                    </button>
                </div>
            </div>
        </div>
    )
}

export default PizzaCard

