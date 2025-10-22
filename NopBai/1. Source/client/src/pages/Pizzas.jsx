import { useState, useEffect } from 'react'
import { pizzaAPI, toppingAPI } from '../services/api'
import PizzaCard from '../components/PizzaCard'

function Pizzas() {
    const [pizzas, setPizzas] = useState([])
    const [toppings, setToppings] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        loadData()
    }, [])

    const loadData = async () => {
        try {
            setLoading(true)
            const [pizzasRes, toppingsRes] = await Promise.all([
                pizzaAPI.getAll(),
                toppingAPI.getAll()
            ])

            setPizzas(pizzasRes.data)
            setToppings(toppingsRes.data)
        } catch (err) {
            console.error('Error loading data:', err)
            setError('Failed to load pizzas. Please try again later.')
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="text-center py-12">
                    <div className="text-4xl mb-4">🍕</div>
                    <p className="text-gray-600">Đang tải pizza ngon...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="card text-center">
                    <p className="text-red-600 mb-4">{error}</p>
                    <button onClick={loadData} className="btn-primary">
                        Thử Lại
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold mb-2">Menu Pizza Của Chúng Tôi</h1>
                <p className="text-gray-600">Chọn loại pizza yêu thích và tùy chỉnh theo ý bạn!</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pizzas.map(pizza => (
                    <PizzaCard
                        key={pizza.id}
                        pizza={pizza}
                        toppings={toppings}
                    />
                ))}
            </div>

            {pizzas.length === 0 && (
                <div className="text-center py-12 text-gray-600">
                    Hiện tại chưa có pizza nào.
                </div>
            )}
        </div>
    )
}

export default Pizzas

