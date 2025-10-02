import { sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = sqliteTable("users", {
  id: text("id").primaryKey().default(sql`lower(hex(randomblob(16)))`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  displayName: text("display_name"),
  avatar: text("avatar_url"),
  status: text("status").default("user"),
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`CURRENT_TIMESTAMP`),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`CURRENT_TIMESTAMP`),
});

export const posts = sqliteTable("posts", {
  id: text("id").primaryKey().default(sql`lower(hex(randomblob(16)))`),
  userId: text("user_id").references(() => users.id).notNull(),
  image: text("image_url").notNull(),
  caption: text("caption"),
  rankingBoost: integer("ranking_boost").default(0),
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`CURRENT_TIMESTAMP`),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`CURRENT_TIMESTAMP`),
});

export const tags = sqliteTable("tags", {
  id: text("id").primaryKey().default(sql`lower(hex(randomblob(16)))`),
  name: text("name").notNull().unique(),
});

export const postTags = sqliteTable("post_tags", {
  postId: text("post_id").references(() => posts.id).notNull(),
  tagId: text("tag_id").references(() => tags.id).notNull(),
  id: text("id").primaryKey().default(sql`lower(hex(randomblob(16)))`),
});

// Schemas
export const insertUserSchema = createInsertSchema(users, {
  displayName: z.string().optional(),
  avatar: z.string().optional(),
  status: z.string().optional(),
});

export const insertPostSchema = createInsertSchema(posts, {
  caption: z.string().optional(),
  rankingBoost: z.number().optional(),
});

export const insertTagSchema = createInsertSchema(tags);

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertPost = z.infer<typeof insertPostSchema>;
export type InsertTag = z.infer<typeof insertTagSchema>;

export type User = typeof users.$inferSelect;
export type Post = typeof posts.$inferSelect;
export type Tag = typeof tags.$inferSelect;
export type PostTag = typeof postTags.$inferSelect;
