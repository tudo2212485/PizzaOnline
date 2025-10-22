import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { eventBus, Events } from '../services/eventBus'
import { cartService } from '../services/cartService'

function Layout({ children }) {
    const [cartCount, setCartCount] = useState(0)
    const [cartTotal, setCartTotal] = useState(0)

    useEffect(() => {
        // Subscribe to cart updates (Observer pattern)
        const updateCart = () => {
            setCartCount(cartService.getItemCount())
            setCartTotal(cartService.getTotal())
        }

        updateCart() // Initial update

        const unsubscribe = eventBus.subscribe(Events.CART_UPDATED, updateCart)

        return () => unsubscribe()
    }, [])

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price)
    }

    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="bg-primary text-white shadow-lg">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex justify-between items-center">
                        <Link to="/" className="text-2xl font-bold flex items-center gap-2">
                            🍕 Pizza Online
                        </Link>

                        <nav className="hidden md:flex gap-6">
                            <Link to="/" className="hover:text-secondary transition-colors">Trang chủ</Link>
                            <Link to="/pizzas" className="hover:text-secondary transition-colors">Menu Pizza</Link>
                            <Link to="/order" className="hover:text-secondary transition-colors">Đặt hàng</Link>
                            <Link to="/about" className="hover:text-secondary transition-colors">Giới thiệu</Link>
                        </nav>

                        <Link to="/order" className="relative">
                            <div className="bg-white text-primary px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-2">
                                <span className="text-xl">🛒</span>
                                <div className="text-sm">
                                    <div className="font-semibold">{cartCount} món</div>
                                    <div className="text-xs">{formatPrice(cartTotal)}</div>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main content */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-8 mt-12">
                <div className="container mx-auto px-4 text-center">
                    <p className="mb-2">© 2025 Pizza Online - Dự Án Demo Design Patterns</p>
                    <p className="text-sm text-gray-400">
                        Áp dụng: Factory, Decorator, Strategy, Observer patterns
                    </p>
                </div>
            </footer>
        </div>
    )
}

export default Layout

