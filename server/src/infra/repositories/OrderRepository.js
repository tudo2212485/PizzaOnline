import db from '../database.js';

export class OrderRepository {
    async create(orderData) {
        return await db.transaction(async (trx) => {
            // Create or find customer
            let customerId;
            const existingCustomer = await trx('customers')
                .where('phone', orderData.customer.phone)
                .first();

            if (existingCustomer) {
                customerId = existingCustomer.id;
                // Update customer info
                await trx('customers')
                    .where('id', customerId)
                    .update({
                        name: orderData.customer.name,
                        email: orderData.customer.email,
                        address: orderData.customer.address
                    });
            } else {
                const [id] = await trx('customers').insert({
                    name: orderData.customer.name,
                    phone: orderData.customer.phone,
                    email: orderData.customer.email,
                    address: orderData.customer.address
                });
                customerId = id;
            }

            // Create order
            const [orderId] = await trx('orders').insert({
                customer_id: customerId,
                status: 'pending',
                shipping_method: orderData.shippingMethod,
                payment_method: orderData.paymentMethod,
                subtotal: orderData.pricing.subtotal,
                discount: orderData.pricing.discount,
                shipping_fee: orderData.pricing.shippingFee,
                total: orderData.pricing.total
            });

            // Create order items
            for (const item of orderData.items) {
                const [orderItemId] = await trx('order_items').insert({
                    order_id: orderId,
                    pizza_id: item.pizzaId,
                    size: item.size,
                    quantity: item.quantity,
                    unit_price: item.unitPrice
                });

                // Create order item toppings
                if (item.toppingIds && item.toppingIds.length > 0) {
                    const toppingRecords = item.toppingIds.map(toppingId => ({
                        order_item_id: orderItemId,
                        topping_id: toppingId
                    }));

                    await trx('order_item_toppings').insert(toppingRecords);
                }
            }

            return orderId;
        });
    }

    async findById(id) {
        const order = await db('orders')
            .join('customers', 'orders.customer_id', 'customers.id')
            .where('orders.id', id)
            .select(
                'orders.*',
                'customers.name as customer_name',
                'customers.phone as customer_phone',
                'customers.email as customer_email',
                'customers.address as customer_address'
            )
            .first();

        if (!order) {
            return null;
        }

        // Get order items
        const items = await db('order_items')
            .join('pizzas', 'order_items.pizza_id', 'pizzas.id')
            .where('order_items.order_id', id)
            .select(
                'order_items.*',
                'pizzas.name as pizza_name',
                'pizzas.description as pizza_description'
            );

        // Get toppings for each item
        for (const item of items) {
            const toppings = await db('order_item_toppings')
                .join('toppings', 'order_item_toppings.topping_id', 'toppings.id')
                .where('order_item_toppings.order_item_id', item.id)
                .select('toppings.*');

            item.toppings = toppings;
        }

        order.items = items;

        return order;
    }

    async findAll(limit = 50, offset = 0) {
        return await db('orders')
            .join('customers', 'orders.customer_id', 'customers.id')
            .select(
                'orders.*',
                'customers.name as customer_name',
                'customers.phone as customer_phone'
            )
            .orderBy('orders.created_at', 'desc')
            .limit(limit)
            .offset(offset);
    }

    async updateStatus(orderId, status) {
        return await db('orders')
            .where('id', orderId)
            .update({ status });
    }
}





