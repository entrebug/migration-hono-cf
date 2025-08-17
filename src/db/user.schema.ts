import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const userSchema = sqliteTable('user', {
    userId: int().primaryKey({ autoIncrement: true }),
    name: text().notNull(),
    age: int().notNull(),
    cellphone: text()
})