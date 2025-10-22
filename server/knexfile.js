export default {
    development: {
        client: 'better-sqlite3',
        connection: {
            filename: './pizza.db'
        },
        useNullAsDefault: true,
        migrations: {
            directory: './migrations'
        },
        seeds: {
            directory: './seeds'
        }
    },
    test: {
        client: 'better-sqlite3',
        connection: ':memory:',
        useNullAsDefault: true,
        migrations: {
            directory: './migrations'
        },
        seeds: {
            directory: './seeds'
        }
    }
};





