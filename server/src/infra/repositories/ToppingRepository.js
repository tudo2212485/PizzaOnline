import db from '../database.js';

export class ToppingRepository {
    async findAll() {
        return await db('toppings').select('*');
    }

    async findById(id) {
        return await db('toppings').where('id', id).first();
    }

    async findByIds(ids) {
        if (!ids || ids.length === 0) {
            return [];
        }
        return await db('toppings').whereIn('id', ids).select('*');
    }
}





