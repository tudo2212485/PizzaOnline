export function up(knex) {
    return knex.schema.createTable('order_items', (table) => {
        table.increments('id').primary();
        table.integer('order_id').unsigned().notNullable()
            .references('id').inTable('orders').onDelete('CASCADE');
        table.integer('pizza_id').unsigned().notNullable()
            .references('id').inTable('pizzas');
        table.string('size', 1).notNullable();
        table.integer('quantity').notNullable();
        table.decimal('unit_price', 10, 2).notNullable();
    });
}

export function down(knex) {
    return knex.schema.dropTableIfExists('order_items');
}





