export function up(knex) {
    return knex.schema.createTable('order_item_toppings', (table) => {
        table.integer('order_item_id').unsigned().notNullable()
            .references('id').inTable('order_items').onDelete('CASCADE');
        table.integer('topping_id').unsigned().notNullable()
            .references('id').inTable('toppings');
        table.primary(['order_item_id', 'topping_id']);
    });
}

export function down(knex) {
    return knex.schema.dropTableIfExists('order_item_toppings');
}





