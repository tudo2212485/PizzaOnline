import express from 'express';
import { PizzaRepository } from '../../infra/repositories/PizzaRepository.js';
import { ToppingRepository } from '../../infra/repositories/ToppingRepository.js';
import { PriceCalculator } from '../../domain/pricing/PriceCalculator.js';

const router = express.Router();
const pizzaRepository = new PizzaRepository();
const toppingRepository = new ToppingRepository();
const priceCalculator = new PriceCalculator();

// POST /api/price/quote - Calculate price for items
router.post('/quote', async (req, res) => {
    try {
        const { items, shippingMethod } = req.body;

        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ error: 'Items array is required' });
        }

        // Validate and fetch data for each item
        const itemsWithData = [];

        for (const item of items) {
            // Validate item
            if (!item.pizzaId || !item.size || !item.quantity || item.quantity <= 0) {
                return res.status(400).json({
                    error: 'Each item must have pizzaId, size, and quantity > 0'
                });
            }

            // Fetch pizza data
            const pizzaData = await pizzaRepository.findByIdWithSize(item.pizzaId, item.size);

            if (!pizzaData) {
                return res.status(404).json({
                    error: `Pizza ${item.pizzaId} not found or size ${item.size} not available`
                });
            }

            // Fetch topping data
            const toppingIds = item.toppingIds || [];
            const toppings = await toppingRepository.findByIds(toppingIds);

            itemsWithData.push({
                pizzaData,
                size: item.size,
                sizeFactor: pizzaData.size_factor,
                quantity: item.quantity,
                toppings
            });
        }

        // Calculate price
        const breakdown = priceCalculator.calculateOrderTotal(
            itemsWithData,
            shippingMethod || 'standard'
        );

        res.json(breakdown);
    } catch (error) {
        console.error('Error calculating price:', error);
        res.status(500).json({ error: error.message || 'Failed to calculate price' });
    }
});

export default router;





