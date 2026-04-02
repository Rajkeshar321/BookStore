const {pgTable, uuid, varchar}=require('drizzle-orm/pg-core');

const authorsTable=pgTable('authors', {
    id: uuid().primaryKey().defaultRandom(),
    name: varchar({length:200}).notNull(),
    email: varchar({length:200}).notNull().unique(),
})

module.exports={authorsTable}
