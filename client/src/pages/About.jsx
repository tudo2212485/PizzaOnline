function About() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <h1 className="text-4xl font-bold mb-6">Giới Thiệu Pizza Online</h1>

            <div className="space-y-6">
                <section className="card">
                    <h2 className="text-2xl font-bold mb-3">Câu Chuyện Của Chúng Tôi</h2>
                    <p className="text-gray-700 leading-relaxed">
                        Pizza Online ra đời từ niềm đam mê mang đến những chiếc pizza Ý chính thống,
                        được làm thủ công với nguyên liệu tươi ngon nhất đến tận tay khách hàng.
                        Chúng tôi tin rằng mỗi chiếc pizza không chỉ là món ăn, mà còn là nghệ thuật ẩm thực
                        kết hợp hoàn hảo giữa hương vị truyền thống và sự sáng tạo hiện đại.
                    </p>
                </section>

                <section className="card">
                    <h2 className="text-2xl font-bold mb-4">Giá Trị Cốt Lõi</h2>

                    <div className="space-y-4">
                        <div className="border-l-4 border-primary pl-4">
                            <h3 className="font-bold text-lg mb-2">🍕 Chất Lượng Hàng Đầu</h3>
                            <p className="text-gray-700">
                                Chúng tôi chỉ sử dụng nguyên liệu cao cấp được nhập khẩu trực tiếp từ Ý và các nguồn
                                uy tín. Bột pizza được ủ tự nhiên 24 giờ, sốt cà chua được nấu từ cà chua tươi San Marzano,
                                và phô mai mozzarella chính gốc từ vùng Campania.
                            </p>
                        </div>

                        <div className="border-l-4 border-secondary pl-4">
                            <h3 className="font-bold text-lg mb-2">👨‍🍳 Đầu Bếp Chuyên Nghiệp</h3>
                            <p className="text-gray-700">
                                Đội ngũ pizzaiolo của chúng tôi được đào tạo bài bản tại các trường dạy nghề danh tiếng
                                tại Napoli - thủ phủ pizza của thế giới. Mỗi chiếc pizza được làm thủ công với kỹ thuật
                                truyền thống và tâm huyết.
                            </p>
                        </div>

                        <div className="border-l-4 border-green-500 pl-4">
                            <h3 className="font-bold text-lg mb-2">🚀 Giao Hàng Nhanh Chóng</h3>
                            <p className="text-gray-700">
                                Cam kết giao pizza nóng hổi trong vòng 30-60 phút. Hệ thống giao hàng được tối ưu hóa
                                để đảm bảo pizza của bạn luôn giữ được nhiệt độ và độ giòn hoàn hảo khi đến tay.
                            </p>
                        </div>

                        <div className="border-l-4 border-blue-500 pl-4">
                            <h3 className="font-bold text-lg mb-2">💚 Thân Thiện Môi Trường</h3>
                            <p className="text-gray-700">
                                Chúng tôi sử dụng bao bì thân thiện với môi trường, có thể tái chế 100%.
                                Cam kết giảm thiểu rác thải nhựa và đóng góp vào một tương lai xanh hơn.
                            </p>
                        </div>

                        <div className="border-l-4 border-purple-500 pl-4">
                            <h3 className="font-bold text-lg mb-2">🎯 Tùy Chỉnh Theo Ý Bạn</h3>
                            <p className="text-gray-700">
                                Với hơn 10 loại topping cao cấp và 3 kích cỡ khác nhau, bạn có thể tự do sáng tạo
                                chiếc pizza độc đáo của riêng mình. Mọi khẩu vị đều được chúng tôi tôn trọng và phục vụ.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="card">
                    <h2 className="text-2xl font-bold mb-3">Menu Đặc Biệt</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <h3 className="font-semibold mb-2">🔥 Pizza Truyền Thống</h3>
                            <ul className="list-disc list-inside text-gray-700 space-y-1">
                                <li>Pizza Margherita - Biểu tượng của Napoli</li>
                                <li>Pizza Pepperoni - Phong cách Mỹ</li>
                                <li>Pizza Hawaii - Kết hợp độc đáo</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2">⭐ Pizza Đặc Sản</h3>
                            <ul className="list-disc list-inside text-gray-700 space-y-1">
                                <li>Pizza Gà BBQ - Hương vị đậm đà</li>
                                <li>Pizza Hải Sản - Tươi ngon từ biển</li>
                                <li>Pizza Chay - Cho người ăn chay</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="card">
                    <h2 className="text-2xl font-bold mb-3">Cam Kết Của Chúng Tôi</h2>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                        <li>🏆 Đảm bảo 100% chất lượng hoặc hoàn tiền</li>
                        <li>⏰ Giao hàng đúng giờ, trễ 15 phút = giảm 20%</li>
                        <li>🧼 Vệ sinh an toàn thực phẩm 5 sao</li>
                        <li>🌡️ Pizza nóng trên 60°C khi giao đến</li>
                        <li>👨‍🍳 Được làm mới 100%, không bao giờ hâm nóng</li>
                        <li>📞 Hỗ trợ khách hàng 24/7</li>
                        <li>💝 Tích điểm đổi quà cho khách hàng thân thiết</li>
                        <li>🎂 Ưu đãi đặc biệt vào ngày sinh nhật</li>
                    </ul>
                </section>

                <section className="card bg-gray-50">
                    <h2 className="text-2xl font-bold mb-3">Liên Hệ Với Chúng Tôi</h2>
                    <div className="space-y-3 text-gray-700">
                        <p><strong>📍 Địa chỉ:</strong> 123 Đường Lê Lợi, Quận 1, TP. Hồ Chí Minh</p>
                        <p><strong>📞 Hotline:</strong> 1900 1234 (miễn phí)</p>
                        <p><strong>📧 Email:</strong> support@pizzaonline.vn</p>
                        <p><strong>⏰ Giờ mở cửa:</strong> 9:00 - 23:00 (tất cả các ngày)</p>
                        <p><strong>🌐 Website:</strong> www.pizzaonline.vn</p>
                        <p><strong>📱 Facebook:</strong> facebook.com/pizzaonlinevn</p>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default About

