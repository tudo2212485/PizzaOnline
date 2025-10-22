export function up(knex) {
    return knex.schema.createTable('toppings', (table) => {
        table.increments('id').primary();
        table.string('name', 100).notNullable();
        table.decimal('price', 10, 2).notNullable();
        table.timestamps(true, true);
    });
}

export function down(knex) {
    return knex.schema.dropTableIfExists('toppings');
}





