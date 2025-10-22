export function up(knex) {
    return knex.schema.createTable('orders', (table) => {
        table.increments('id').primary();
        table.integer('customer_id').unsigned().notNullable()
            .references('id').inTable('customers').onDelete('CASCADE');
        table.string('status', 50).notNullable().defaultTo('pending');
        table.string('shipping_method', 50).notNullable();
        table.string('payment_method', 50).notNullable();
        table.decimal('subtotal', 10, 2).notNullable();
        table.decimal('discount', 10, 2).notNullable().defaultTo(0);
        table.decimal('shipping_fee', 10, 2).notNullable();
        table.decimal('total', 10, 2).notNullable();
        table.timestamp('created_at').defaultTo(knex.fn.now());
    });
}

export function down(knex) {
    return knex.schema.dropTableIfExists('orders');
}





