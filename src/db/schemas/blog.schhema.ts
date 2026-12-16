import { index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { user } from "./auth.schema";

export const blogSchema = pgTable("blogs", {
  id: uuid("blog_id").defaultRandom().primaryKey(),
  title: text("blog_title").notNull(),
  description: text("blog_description").notNull(),
  content: text("blog_content").notNull(),
  authorId: uuid("author_id").notNull().references(() => user.id, {
      onDelete: "cascade",
    }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().$onUpdate(()=>new Date()).notNull(),
}, (table)=>[index("blog_owner").on(table.authorId)]);
