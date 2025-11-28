import { 
  users, 
  jobs, 
  courses, 
  userProgress, 
  businessKits,
  type User, 
  type InsertUser,
  type Job,
  type InsertJob,
  type Course,
  type InsertCourse,
  type UserProgress,
  type InsertUserProgress,
  type BusinessKit,
  type InsertBusinessKit
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  
  // Jobs
  getJobs(limit?: number): Promise<Job[]>;
  getAllJobs(): Promise<Job[]>;
  getJob(id: number): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  
  // Courses
  getCourses(): Promise<Course[]>;
  getCourse(id: number): Promise<Course | undefined>;
  createCourse(course: InsertCourse): Promise<Course>;
  
  // User Progress
  getUserProgress(userId: string, courseId: number): Promise<UserProgress | undefined>;
  getUserAllProgress(userId: string): Promise<UserProgress[]>;
  createOrUpdateProgress(progress: InsertUserProgress): Promise<UserProgress>;
  
  // Business Kits
  getUserBusinessKits(userId: string): Promise<BusinessKit[]>;
  createBusinessKit(kit: InsertBusinessKit): Promise<BusinessKit>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  // Jobs
  async getJobs(limit: number = 50): Promise<Job[]> {
    return await db
      .select()
      .from(jobs)
      .where(eq(jobs.status, "open"))
      .orderBy(desc(jobs.postedAt))
      .limit(limit);
  }

  async getAllJobs(): Promise<Job[]> {
    return await db.select().from(jobs).orderBy(desc(jobs.postedAt));
  }

  async getJob(id: number): Promise<Job | undefined> {
    const [job] = await db.select().from(jobs).where(eq(jobs.id, id));
    return job || undefined;
  }

  async createJob(insertJob: InsertJob): Promise<Job> {
    const [job] = await db.insert(jobs).values(insertJob).returning();
    return job;
  }

  // Courses
  async getCourses(): Promise<Course[]> {
    return await db.select().from(courses);
  }

  async getCourse(id: number): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    return course || undefined;
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const [course] = await db.insert(courses).values(insertCourse).returning();
    return course;
  }

  // User Progress
  async getUserProgress(userId: string, courseId: number): Promise<UserProgress | undefined> {
    const [progress] = await db
      .select()
      .from(userProgress)
      .where(and(eq(userProgress.userId, userId), eq(userProgress.courseId, courseId)));
    return progress || undefined;
  }

  async getUserAllProgress(userId: string): Promise<UserProgress[]> {
    return await db
      .select()
      .from(userProgress)
      .where(eq(userProgress.userId, userId));
  }

  async createOrUpdateProgress(insertProgress: InsertUserProgress): Promise<UserProgress> {
    const existing = await this.getUserProgress(insertProgress.userId, insertProgress.courseId);
    
    if (existing) {
      const [updated] = await db
        .update(userProgress)
        .set(insertProgress)
        .where(eq(userProgress.id, existing.id))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(userProgress)
        .values(insertProgress)
        .returning();
      return created;
    }
  }

  // Business Kits
  async getUserBusinessKits(userId: string): Promise<BusinessKit[]> {
    return await db
      .select()
      .from(businessKits)
      .where(eq(businessKits.userId, userId))
      .orderBy(desc(businessKits.createdAt));
  }

  async createBusinessKit(insertKit: InsertBusinessKit): Promise<BusinessKit> {
    const [kit] = await db.insert(businessKits).values(insertKit).returning();
    return kit;
  }
}

export const storage = new DatabaseStorage();
