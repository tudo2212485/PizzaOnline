import { Link } from 'react-router-dom'

function Home() {
    return (
        <div>
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-primary to-red-700 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-4">🍕 Chào Mừng Đến Pizza Online</h1>
                    <p className="text-xl mb-8">
                        Pizza nóng hổi, tươi ngon giao tận nơi trong vài phút!
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link to="/pizzas" className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                            Xem Thực Đơn
                        </Link>
                        <Link to="/order" className="bg-secondary text-gray-800 px-8 py-3 rounded-lg font-bold hover:bg-yellow-500 transition-colors">
                            Đặt Ngay
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Tại Sao Chọn Chúng Tôi?</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="text-5xl mb-4">🚀</div>
                            <h3 className="text-xl font-bold mb-2">Giao Hàng Nhanh</h3>
                            <p className="text-gray-600">Nhận pizza trong 30 phút hoặc ít hơn với dịch vụ giao hàng nhanh</p>
                        </div>
                        <div className="text-center">
                            <div className="text-5xl mb-4">🎨</div>
                            <h3 className="text-xl font-bold mb-2">Tùy Chỉnh Tự Do</h3>
                            <p className="text-gray-600">Chọn size và thêm không giới hạn topping để tạo pizza hoàn hảo của bạn</p>
                        </div>
                        <div className="text-center">
                            <div className="text-5xl mb-4">💳</div>
                            <h3 className="text-xl font-bold mb-2">Thanh Toán Dễ Dàng</h3>
                            <p className="text-gray-600">Thanh toán khi nhận hàng hoặc qua ví MoMo</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gray-100 py-16">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-4">Sẵn Sàng Đặt Hàng?</h2>
                    <p className="text-xl text-gray-600 mb-8">
                        Khám phá bộ sưu tập pizza ngon tuyệt và đặt hàng ngay bây giờ!
                    </p>
                    <Link to="/pizzas" className="btn-primary inline-block text-lg">
                        Xem Tất Cả Pizza →
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default Home

