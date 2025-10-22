import express from 'express';
import { PizzaRepository } from '../../infra/repositories/PizzaRepository.js';

const router = express.Router();
const pizzaRepository = new PizzaRepository();

// GET /api/pizzas - Get all pizzas
router.get('/', async (req, res) => {
    try {
        const pizzas = await pizzaRepository.findAll();
        res.json(pizzas);
    } catch (error) {
        console.error('Error fetching pizzas:', error);
        res.status(500).json({ error: 'Failed to fetch pizzas' });
    }
});

// GET /api/pizzas/:id - Get single pizza
router.get('/:id', async (req, res) => {
    try {
        const pizza = await pizzaRepository.findById(req.params.id);

        if (!pizza) {
            return res.status(404).json({ error: 'Pizza not found' });
        }

        res.json(pizza);
    } catch (error) {
        console.error('Error fetching pizza:', error);
        res.status(500).json({ error: 'Failed to fetch pizza' });
    }
});

export default router;





