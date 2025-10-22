import express from 'express';
import { OrderRepository } from '../../infra/repositories/OrderRepository.js';
import { PizzaRepository } from '../../infra/repositories/PizzaRepository.js';
import { ToppingRepository } from '../../infra/repositories/ToppingRepository.js';
import { PriceCalculator } from '../../domain/pricing/PriceCalculator.js';
import { PaymentStrategyFactory } from '../../domain/strategy/PaymentStrategy.js';

const router = express.Router();
const orderRepository = new OrderRepository();
const pizzaRepository = new PizzaRepository();
const toppingRepository = new ToppingRepository();
const priceCalculator = new PriceCalculator();

// POST /api/orders - Create new order
router.post('/', async (req, res) => {
    try {
        const { customer, items, shippingMethod, paymentMethod } = req.body;

        // Validate customer
        if (!customer || !customer.name || !customer.phone || !customer.address) {
            return res.status(400).json({
                error: 'Customer information (name, phone, address) is required'
            });
        }

        // Validate items
        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ error: 'Items array is required' });
        }

        // Fetch and validate all items (don't trust client pricing)
        const validatedItems = [];
        const itemsForPricing = [];

        for (const item of items) {
            if (!item.pizzaId || !item.size || !item.quantity || item.quantity <= 0) {
                return res.status(400).json({
                    error: 'Each item must have pizzaId, size, and quantity > 0'
                });
            }

            const pizzaData = await pizzaRepository.findByIdWithSize(item.pizzaId, item.size);

            if (!pizzaData) {
                return res.status(404).json({
                    error: `Pizza ${item.pizzaId} not found or size ${item.size} not available`
                });
            }

            const toppingIds = item.toppingIds || [];
            const toppings = await toppingRepository.findByIds(toppingIds);

            if (toppingIds.length !== toppings.length) {
                return res.status(404).json({ error: 'One or more toppings not found' });
            }

            itemsForPricing.push({
                pizzaData,
                size: item.size,
                sizeFactor: pizzaData.size_factor,
                quantity: item.quantity,
                toppings
            });

            validatedItems.push({
                pizzaId: item.pizzaId,
                size: item.size,
                quantity: item.quantity,
                toppingIds
            });
        }

        // Calculate server-side price (never trust client)
        const pricing = priceCalculator.calculateOrderTotal(
            itemsForPricing,
            shippingMethod || 'standard'
        );

        // Add unit prices to validated items
        validatedItems.forEach((item, index) => {
            item.unitPrice = pricing.items[index].unitPrice;
        });

        // Process payment
        const paymentStrategy = PaymentStrategyFactory.getStrategy(paymentMethod);
        const paymentResult = paymentStrategy.processPayment(pricing.total, customer);

        if (!paymentResult.success) {
            return res.status(400).json({
                error: 'Payment failed',
                details: paymentResult.message
            });
        }

        // Create order
        const orderId = await orderRepository.create({
            customer,
            items: validatedItems,
            shippingMethod: shippingMethod || 'standard',
            paymentMethod: paymentMethod || 'cod',
            pricing: {
                subtotal: pricing.subtotal,
                discount: pricing.discount,
                shippingFee: pricing.shippingFee,
                total: pricing.total
            }
        });

        res.status(201).json({
            orderId,
            message: 'Order created successfully',
            payment: paymentResult,
            total: pricing.total
        });
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ error: error.message || 'Failed to create order' });
    }
});

// GET /api/orders/:id - Get order details
router.get('/:id', async (req, res) => {
    try {
        const order = await orderRepository.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        res.json(order);
    } catch (error) {
        console.error('Error fetching order:', error);
        res.status(500).json({ error: 'Failed to fetch order' });
    }
});

// GET /api/orders - Get all orders
router.get('/', async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 50;
        const offset = parseInt(req.query.offset) || 0;

        const orders = await orderRepository.findAll(limit, offset);
        res.json(orders);
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
});

export default router;





