export function up(knex) {
    return knex.schema.table('pizzas', (table) => {
        table.string('image_url', 500);
    });
}

export function down(knex) {
    return knex.schema.table('pizzas', (table) => {
        table.dropColumn('image_url');
    });
}





