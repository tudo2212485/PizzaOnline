import express from 'express';
import { ToppingRepository } from '../../infra/repositories/ToppingRepository.js';

const router = express.Router();
const toppingRepository = new ToppingRepository();

// GET /api/toppings - Get all toppings
router.get('/', async (req, res) => {
    try {
        const toppings = await toppingRepository.findAll();
        res.json(toppings);
    } catch (error) {
        console.error('Error fetching toppings:', error);
        res.status(500).json({ error: 'Failed to fetch toppings' });
    }
});

export default router;





