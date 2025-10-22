import db from '../database.js';

export class PizzaRepository {
    async findAll() {
        const pizzas = await db('pizzas').select('*');

        // Get available sizes for each pizza
        for (const pizza of pizzas) {
            const sizes = await db('pizza_sizes')
                .where('pizza_id', pizza.id)
                .select('size', 'size_factor');

            pizza.available_sizes = sizes;
        }

        return pizzas;
    }

    async findById(id) {
        const pizza = await db('pizzas').where('id', id).first();

        if (pizza) {
            const sizes = await db('pizza_sizes')
                .where('pizza_id', id)
                .select('size', 'size_factor');

            pizza.available_sizes = sizes;
        }

        return pizza;
    }

    async findByIdWithSize(id, size) {
        const pizza = await this.findById(id);

        if (!pizza) {
            return null;
        }

        const sizeData = pizza.available_sizes.find(s => s.size === size);

        if (!sizeData) {
            throw new Error(`Size ${size} not available for this pizza`);
        }

        return {
            ...pizza,
            size: size,
            size_factor: sizeData.size_factor
        };
    }
}





