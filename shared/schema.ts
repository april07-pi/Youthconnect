import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, serial, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users Table - Extended for YouthFlow
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull().default("User"),
  location: text("location").notNull().default("South Africa"),
  skillLevel: integer("skill_level").notNull().default(1),
  skillType: text("skill_type").notNull().default("General"),
  totalEarnings: integer("total_earnings").notNull().default(0),
  points: integer("points").notNull().default(0),
  avatarSeed: text("avatar_seed").notNull().default(sql`gen_random_uuid()::text`),
  rating: integer("rating").notNull().default(5),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true, avatarSeed: true });
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Jobs/Gigs Table
export const jobs = pgTable("jobs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  location: text("location").notNull(),
  price: integer("price").notNull(),
  priceDisplay: text("price_display").notNull(),
  type: text("type").notNull(),
  isUrgent: boolean("is_urgent").notNull().default(false),
  postedAt: timestamp("posted_at").notNull().defaultNow(),
  status: text("status").notNull().default("open"),
});

export const insertJobSchema = createInsertSchema(jobs).omit({ id: true, postedAt: true });
export type InsertJob = z.infer<typeof insertJobSchema>;
export type Job = typeof jobs.$inferSelect;

// Skills/Courses Table
export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(),
  level: text("level").notNull(),
  modules: integer("modules").notNull(),
  iconUrl: text("icon_url"),
  isLocked: boolean("is_locked").notNull().default(false),
  requiredLevel: integer("required_level").notNull().default(1),
});

export const insertCourseSchema = createInsertSchema(courses).omit({ id: true });
export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type Course = typeof courses.$inferSelect;

// User Progress Table
export const userProgress = pgTable("user_progress", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  courseId: integer("course_id").notNull(),
  progress: integer("progress").notNull().default(0),
  currentModule: integer("current_module").notNull().default(1),
  completedAt: timestamp("completed_at"),
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({ id: true, completedAt: true });
export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
export type UserProgress = typeof userProgress.$inferSelect;

// Business Kits Table
export const businessKits = pgTable("business_kits", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  businessName: text("business_name").notNull(),
  type: text("type").notNull(),
  logo: jsonb("logo"),
  pricingModel: jsonb("pricing_model"),
  marketingCopy: jsonb("marketing_copy"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertBusinessKitSchema = createInsertSchema(businessKits).omit({ id: true, createdAt: true });
export type InsertBusinessKit = z.infer<typeof insertBusinessKitSchema>;
export type BusinessKit = typeof businessKits.$inferSelect;
