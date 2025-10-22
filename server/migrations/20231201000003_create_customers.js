export function up(knex) {
    return knex.schema.createTable('customers', (table) => {
        table.increments('id').primary();
        table.string('name', 100).notNullable();
        table.string('phone', 20).notNullable();
        table.string('email', 100);
        table.text('address').notNullable();
        table.timestamps(true, true);
    });
}

export function down(knex) {
    return knex.schema.dropTableIfExists('customers');
}





