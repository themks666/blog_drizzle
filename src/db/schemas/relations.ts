import { relations } from "drizzle-orm";
import { account, session, user } from "./auth.schema";
import { blogSchema } from "./blog.schema";

export const userRelations = relations(user, ({ many }) => ({
  sessions: many(session),
  accounts: many(account),
  blogs: many(blogSchema)
}));

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}));

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
}));

export const blogRelations = relations(blogSchema, ({ one }) => ({
  author: one(user, {
    fields: [blogSchema.authorId],
    references: [user.id],
  }),
}));

export const userBlogRelations = relations(user, ({ many }) => ({
  blogs: many(blogSchema),
}));