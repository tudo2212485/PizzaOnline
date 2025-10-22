import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import CartPanel from '../components/CartPanel'
import { cartService } from '../services/cartService'
import { orderAPI } from '../services/api'

function Order() {
    const navigate = useNavigate()
    const [cartTotal, setCartTotal] = useState(0)
    const [shippingMethod, setShippingMethod] = useState('standard')
    const [paymentMethod, setPaymentMethod] = useState('cod')
    const [customer, setCustomer] = useState({
        name: '',
        phone: '',
        email: '',
        address: ''
    })
    const [submitting, setSubmitting] = useState(false)

    const shippingFees = {
        standard: cartTotal >= 200000 ? 0 : 20000,
        express: 40000
    }

    const shippingTimes = {
        standard: '45-60 minutes',
        express: '20-30 minutes'
    }

    const calculateTotal = () => {
        return cartTotal + shippingFees[shippingMethod]
    }

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const items = cartService.getItems()
        if (items.length === 0) {
            alert('Giỏ hàng trống!')
            return
        }

        // Validate customer info
        if (!customer.name || !customer.phone || !customer.address) {
            alert('Vui lòng điền đầy đủ thông tin bắt buộc')
            return
        }

        try {
            setSubmitting(true)

            // Prepare order data
            const orderData = {
                customer,
                items: items.map(item => ({
                    pizzaId: item.pizzaId,
                    size: item.size,
                    quantity: item.quantity,
                    toppingIds: item.toppings.map(t => t.id)
                })),
                shippingMethod,
                paymentMethod
            }

            const response = await orderAPI.create(orderData)

            // Clear cart
            cartService.clear()

            // Redirect to success page
            navigate(`/order-success/${response.data.orderId}`)

        } catch (error) {
            console.error('Error creating order:', error)
            alert(error.response?.data?.error || 'Đặt hàng thất bại. Vui lòng thử lại.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-8">Hoàn Tất Đơn Hàng</h1>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2">
                    <CartPanel onUpdateTotal={setCartTotal} />
                </div>

                {/* Order Form */}
                <div className="lg:col-span-1">
                    <form onSubmit={handleSubmit} className="card sticky top-4">
                        <h2 className="text-xl font-bold mb-4">Thông Tin Đơn Hàng</h2>

                        {/* Customer Information */}
                        <div className="space-y-3 mb-6">
                            <div>
                                <label className="block text-sm font-semibold mb-1">Họ tên *</label>
                                <input
                                    type="text"
                                    required
                                    className="input-field"
                                    placeholder="Nguyễn Văn A"
                                    value={customer.name}
                                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-1">Số điện thoại *</label>
                                <input
                                    type="tel"
                                    required
                                    className="input-field"
                                    placeholder="0901234567"
                                    value={customer.phone}
                                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-1">Email</label>
                                <input
                                    type="email"
                                    className="input-field"
                                    placeholder="email@example.com"
                                    value={customer.email}
                                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-1">Địa chỉ giao hàng *</label>
                                <textarea
                                    required
                                    rows="3"
                                    className="input-field"
                                    placeholder="123 Đường ABC, Quận 1, TP.HCM"
                                    value={customer.address}
                                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Shipping Method */}
                        <div className="mb-6">
                            <label className="block text-sm font-semibold mb-2">Phương thức vận chuyển</label>
                            <div className="space-y-2">
                                <label className={`flex items-center p-3 border-2 rounded-lg cursor-pointer ${shippingMethod === 'standard' ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-300'
                                    }`}>
                                    <input
                                        type="radio"
                                        name="shipping"
                                        value="standard"
                                        checked={shippingMethod === 'standard'}
                                        onChange={(e) => setShippingMethod(e.target.value)}
                                        className="mr-2"
                                    />
                                    <div className="flex-grow">
                                        <div className="font-semibold">Tiêu chuẩn</div>
                                        <div className="text-xs text-gray-600">45-60 phút</div>
                                    </div>
                                    <div className="font-bold">{formatPrice(shippingFees.standard)}</div>
                                </label>

                                <label className={`flex items-center p-3 border-2 rounded-lg cursor-pointer ${shippingMethod === 'express' ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-300'
                                    }`}>
                                    <input
                                        type="radio"
                                        name="shipping"
                                        value="express"
                                        checked={shippingMethod === 'express'}
                                        onChange={(e) => setShippingMethod(e.target.value)}
                                        className="mr-2"
                                    />
                                    <div className="flex-grow">
                                        <div className="font-semibold">Nhanh</div>
                                        <div className="text-xs text-gray-600">20-30 phút</div>
                                    </div>
                                    <div className="font-bold">{formatPrice(shippingFees.express)}</div>
                                </label>
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="mb-6">
                            <label className="block text-sm font-semibold mb-2">Phương thức thanh toán</label>
                            <div className="space-y-2">
                                <label className={`flex items-center p-3 border-2 rounded-lg cursor-pointer ${paymentMethod === 'cod' ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-300'
                                    }`}>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="cod"
                                        checked={paymentMethod === 'cod'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="mr-2"
                                    />
                                    <div className="flex-grow">
                                        <div className="font-semibold">Tiền mặt</div>
                                        <div className="text-xs text-gray-600">Thanh toán khi nhận hàng</div>
                                    </div>
                                </label>

                                <label className={`flex items-center p-3 border-2 rounded-lg cursor-pointer ${paymentMethod === 'momo' ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-300'
                                    }`}>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="momo"
                                        checked={paymentMethod === 'momo'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="mr-2"
                                    />
                                    <div className="flex-grow">
                                        <div className="font-semibold">Ví MoMo</div>
                                        <div className="text-xs text-gray-600">Thanh toán ngay</div>
                                    </div>
                                </label>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="border-t pt-4 space-y-2 mb-6">
                            <div className="flex justify-between text-sm">
                                <span>Tạm tính:</span>
                                <span>{formatPrice(cartTotal)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span>Phí vận chuyển:</span>
                                <span>{formatPrice(shippingFees[shippingMethod])}</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold border-t pt-2">
                                <span>Tổng cộng:</span>
                                <span className="text-primary">{formatPrice(calculateTotal())}</span>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={submitting}
                            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {submitting ? 'Đang xử lý...' : 'Đặt Hàng'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Order

