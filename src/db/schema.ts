import { integer, pgTable, varchar, uuid, timestamp } from "drizzle-orm/pg-core";
export const usersTable = pgTable("users", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 100 }).notNull(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    passHash: varchar("pass_hash", { length: 255 }).notNull(),
    createdAt: timestamp("created_at").defaultNow(),

});

//predmeti
export const subjects = pgTable("subjects", {
    id: uuid().primaryKey().defaultRandom(),
    name: varchar().notNull(),
    createdAt: timestamp("created_at").defaultNow()
})

//spilovi
export const decks = pgTable("decks", {
    id: uuid().primaryKey().defaultRandom(),
    name: varchar().notNull(),
    createdAt: timestamp("created_at").defaultNow(),
    subjectId: uuid("subject_id").references(() => subjects.id).notNull(),
})