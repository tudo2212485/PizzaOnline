export function up(knex) {
    return knex.schema.createTable('pizza_sizes', (table) => {
        table.increments('id').primary();
        table.integer('pizza_id').unsigned().notNullable()
            .references('id').inTable('pizzas').onDelete('CASCADE');
        table.string('size', 1).notNullable().checkIn(['S', 'M', 'L']);
        table.decimal('size_factor', 3, 2).notNullable();
        table.unique(['pizza_id', 'size']);
    });
}

export function down(knex) {
    return knex.schema.dropTableIfExists('pizza_sizes');
}





