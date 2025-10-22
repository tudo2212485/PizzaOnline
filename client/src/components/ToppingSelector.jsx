function ToppingSelector({ toppings, selectedToppings, onToppingsChange }) {
    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price)
    }

    const handleToggle = (topping) => {
        const isSelected = selectedToppings.some(t => t.id === topping.id)

        if (isSelected) {
            onToppingsChange(selectedToppings.filter(t => t.id !== topping.id))
        } else {
            onToppingsChange([...selectedToppings, topping])
        }
    }

    return (
        <div className="mt-3 p-3 bg-gray-50 rounded-lg max-h-64 overflow-y-auto">
            <div className="grid grid-cols-1 gap-2">
                {toppings.map(topping => {
                    const isSelected = selectedToppings.some(t => t.id === topping.id)

                    return (
                        <label
                            key={topping.id}
                            className={`flex items-center gap-2 p-2 rounded cursor-pointer transition-colors ${isSelected ? 'bg-primary bg-opacity-10' : 'hover:bg-gray-100'
                                }`}
                        >
                            <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => handleToggle(topping)}
                                className="w-4 h-4"
                            />
                            <span className="flex-grow">{topping.name}</span>
                            <span className="text-sm text-gray-600">
                                +{formatPrice(topping.price)}
                            </span>
                        </label>
                    )
                })}
            </div>
        </div>
    )
}

export default ToppingSelector





