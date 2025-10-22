import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { orderAPI } from '../services/api'

function OrderSuccess() {
    const { orderId } = useParams()
    const [order, setOrder] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadOrder()
    }, [orderId])

    const loadOrder = async () => {
        try {
            const response = await orderAPI.getById(orderId)
            setOrder(response.data)
        } catch (error) {
            console.error('Error loading order:', error)
        } finally {
            setLoading(false)
        }
    }

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price)
    }

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="text-center py-12">
                    <p className="text-gray-600">Loading order details...</p>
                </div>
            </div>
        )
    }

    if (!order) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="card text-center">
                    <p className="text-red-600 mb-4">Order not found</p>
                    <Link to="/" className="btn-primary">
                        Go Home
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-3xl">
            <div className="card text-center mb-8">
                <div className="text-6xl mb-4">✅</div>
                <h1 className="text-3xl font-bold text-green-600 mb-2">Order Placed Successfully!</h1>
                <p className="text-gray-600">Thank you for your order</p>
            </div>

            <div className="card mb-6">
                <h2 className="text-xl font-bold mb-4">Order Details</h2>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <p className="text-gray-600">Order ID:</p>
                        <p className="font-semibold">#{order.id}</p>
                    </div>
                    <div>
                        <p className="text-gray-600">Status:</p>
                        <p className="font-semibold capitalize">{order.status}</p>
                    </div>
                    <div>
                        <p className="text-gray-600">Shipping Method:</p>
                        <p className="font-semibold capitalize">{order.shipping_method}</p>
                    </div>
                    <div>
                        <p className="text-gray-600">Payment Method:</p>
                        <p className="font-semibold uppercase">{order.payment_method}</p>
                    </div>
                </div>
            </div>

            <div className="card mb-6">
                <h2 className="text-xl font-bold mb-4">Delivery Information</h2>
                <div className="space-y-2 text-sm">
                    <p><span className="font-semibold">Name:</span> {order.customer_name}</p>
                    <p><span className="font-semibold">Phone:</span> {order.customer_phone}</p>
                    {order.customer_email && (
                        <p><span className="font-semibold">Email:</span> {order.customer_email}</p>
                    )}
                    <p><span className="font-semibold">Address:</span> {order.customer_address}</p>
                </div>
            </div>

            <div className="card mb-6">
                <h2 className="text-xl font-bold mb-4">Order Items</h2>
                <div className="space-y-3">
                    {order.items.map((item, index) => (
                        <div key={index} className="border-b pb-3 last:border-b-0">
                            <div className="flex justify-between">
                                <div>
                                    <p className="font-semibold">{item.pizza_name}</p>
                                    <p className="text-sm text-gray-600">Size: {item.size} × {item.quantity}</p>
                                    {item.toppings && item.toppings.length > 0 && (
                                        <p className="text-sm text-gray-600">
                                            Toppings: {item.toppings.map(t => t.name).join(', ')}
                                        </p>
                                    )}
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold">{formatPrice(item.unit_price * item.quantity)}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="card">
                <h2 className="text-xl font-bold mb-4">Payment Summary</h2>
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>{formatPrice(order.subtotal)}</span>
                    </div>
                    {order.discount > 0 && (
                        <div className="flex justify-between text-green-600">
                            <span>Discount:</span>
                            <span>-{formatPrice(order.discount)}</span>
                        </div>
                    )}
                    <div className="flex justify-between">
                        <span>Shipping Fee:</span>
                        <span>{formatPrice(order.shipping_fee)}</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold border-t pt-2">
                        <span>Total:</span>
                        <span className="text-primary">{formatPrice(order.total)}</span>
                    </div>
                </div>
            </div>

            <div className="text-center mt-8 space-x-4">
                <Link to="/pizzas" className="btn-primary">
                    Order More
                </Link>
                <Link to="/" className="btn-secondary">
                    Back to Home
                </Link>
            </div>
        </div>
    )
}

export default OrderSuccess





