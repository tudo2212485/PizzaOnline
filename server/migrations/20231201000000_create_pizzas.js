export function up(knex) {
    return knex.schema.createTable('pizzas', (table) => {
        table.increments('id').primary();
        table.string('name', 100).notNullable();
        table.text('description');
        table.decimal('base_price', 10, 2).notNullable();
        table.timestamps(true, true);
    });
}

export function down(knex) {
    return knex.schema.dropTableIfExists('pizzas');
}





