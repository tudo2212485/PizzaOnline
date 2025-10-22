export async function seed(knex) {
    // Xóa dữ liệu cũ
    await knex('order_item_toppings').del();
    await knex('order_items').del();
    await knex('orders').del();
    await knex('customers').del();
    await knex('pizza_sizes').del();
    await knex('toppings').del();
    await knex('pizzas').del();

    // Thêm pizzas với tên tiếng Việt và hình ảnh (giá tròn đẹp)
    await knex('pizzas').insert([
        {
            id: 1,
            name: 'Pizza Margherita',
            description: 'Sốt cà chua truyền thống, phô mai mozzarella, lá húng quế tươi',
            base_price: 60000,
            image_url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop'
        },
        {
            id: 2,
            name: 'Pizza Pepperoni',
            description: 'Sốt cà chua, phô mai mozzarella, xúc xích pepperoni Ý',
            base_price: 90000,
            image_url: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop'
        },
        {
            id: 3,
            name: 'Pizza Hawaii',
            description: 'Sốt cà chua, phô mai mozzarella, jambon, dứa tươi',
            base_price: 80000,
            image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop'
        },
        {
            id: 4,
            name: 'Pizza Gà BBQ',
            description: 'Sốt BBQ đặc biệt, gà nướng, hành tây, rau mùi',
            base_price: 100000,
            image_url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop'
        },
        {
            id: 5,
            name: 'Pizza Chay',
            description: 'Sốt cà chua, nấm tươi, ớt chuông, ô liu, hành tây',
            base_price: 50000,
            image_url: 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=400&h=300&fit=crop'
        },
        {
            id: 6,
            name: 'Pizza Hải Sản Đặc Biệt',
            description: 'Sốt cà chua, tôm tươi, mực, nghêu, cá hồi',
            base_price: 150000,
            image_url: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400&h=300&fit=crop'
        }
    ]);

    // Thêm pizza sizes (S=1.0, M=1.3, L=1.6)
    const sizes = [];
    for (let pizzaId = 1; pizzaId <= 6; pizzaId++) {
        sizes.push(
            { pizza_id: pizzaId, size: 'S', size_factor: 1.0 },
            { pizza_id: pizzaId, size: 'M', size_factor: 1.3 },
            { pizza_id: pizzaId, size: 'L', size_factor: 1.6 }
        );
    }
    await knex('pizza_sizes').insert(sizes);

    // Thêm toppings (tiếng Việt, giá tròn)
    await knex('toppings').insert([
        { name: 'Phô Mai Thêm', price: 20000 },
        { name: 'Nấm Tươi', price: 15000 },
        { name: 'Xúc Xích Pepperoni', price: 25000 },
        { name: 'Xúc Xích', price: 25000 },
        { name: 'Hành Tây', price: 10000 },
        { name: 'Ô Liu Đen', price: 15000 },
        { name: 'Ớt Chuông Xanh', price: 15000 },
        { name: 'Dứa', price: 15000 },
        { name: 'Thịt Xông Khói', price: 30000 },
        { name: 'Húng Quế Tươi', price: 10000 }
    ]);
}

