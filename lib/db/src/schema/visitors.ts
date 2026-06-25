import { pgTable, serial, integer, date, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

export const visitorStats = pgTable("visitor_stats", {
  id: serial("id").primaryKey(),
  visitDate: date("visit_date").notNull().unique(),
  count: integer("count").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type VisitorStat = typeof visitorStats.$inferSelect;
