import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertJobSchema, insertCourseSchema, insertUserProgressSchema, insertBusinessKitSchema } from "@shared/schema";
import { generateBusinessKit, generateAIRecommendation, generateMarketAnalysis } from "./ai";
import { realtimeService } from "./websocket";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Initialize WebSocket server
  realtimeService.initialize(httpServer);
  // Jobs API
  app.get("/api/jobs", async (req, res) => {
    try {
      const jobs = await storage.getJobs();
      res.json(jobs);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      res.status(500).json({ error: "Failed to fetch jobs" });
    }
  });

  app.get("/api/jobs/:id", async (req, res) => {
    try {
      const job = await storage.getJob(parseInt(req.params.id));
      if (!job) {
        return res.status(404).json({ error: "Job not found" });
      }
      res.json(job);
    } catch (error) {
      console.error("Error fetching job:", error);
      res.status(500).json({ error: "Failed to fetch job" });
    }
  });

  app.post("/api/jobs", async (req, res) => {
    try {
      const validatedData = insertJobSchema.parse(req.body);
      const job = await storage.createJob(validatedData);
      res.status(201).json(job);
    } catch (error) {
      console.error("Error creating job:", error);
      res.status(400).json({ error: "Invalid job data" });
    }
  });

  // Courses API
  app.get("/api/courses", async (req, res) => {
    try {
      const courses = await storage.getCourses();
      res.json(courses);
    } catch (error) {
      console.error("Error fetching courses:", error);
      res.status(500).json({ error: "Failed to fetch courses" });
    }
  });

  app.get("/api/courses/:id", async (req, res) => {
    try {
      const course = await storage.getCourse(parseInt(req.params.id));
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }
      res.json(course);
    } catch (error) {
      console.error("Error fetching course:", error);
      res.status(500).json({ error: "Failed to fetch course" });
    }
  });

  // User Progress API
  app.get("/api/progress/:userId", async (req, res) => {
    try {
      const progress = await storage.getUserAllProgress(req.params.userId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching user progress:", error);
      res.status(500).json({ error: "Failed to fetch progress" });
    }
  });

  app.post("/api/progress", async (req, res) => {
    try {
      const validatedData = insertUserProgressSchema.parse(req.body);
      const progress = await storage.createOrUpdateProgress(validatedData);
      res.json(progress);
    } catch (error) {
      console.error("Error updating progress:", error);
      res.status(400).json({ error: "Invalid progress data" });
    }
  });

  // Business Kits API
  app.get("/api/business-kits/:userId", async (req, res) => {
    try {
      const kits = await storage.getUserBusinessKits(req.params.userId);
      res.json(kits);
    } catch (error) {
      console.error("Error fetching business kits:", error);
      res.status(500).json({ error: "Failed to fetch business kits" });
    }
  });

  app.post("/api/business-kits", async (req, res) => {
    try {
      const validatedData = insertBusinessKitSchema.parse(req.body);
      const kit = await storage.createBusinessKit(validatedData);
      res.status(201).json(kit);
    } catch (error) {
      console.error("Error creating business kit:", error);
      res.status(400).json({ error: "Invalid business kit data" });
    }
  });

  // User API - Get current user profile (mock for now, would be authenticated)
  app.get("/api/user/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      // Don't return password
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  app.patch("/api/user/:id", async (req, res) => {
    try {
      const user = await storage.updateUser(req.params.id, req.body);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Error updating user:", error);
      res.status(500).json({ error: "Failed to update user" });
    }
  });

  // AI-Powered Business Kit Generation
  app.post("/api/ai/generate-kit", async (req, res) => {
    try {
      const { businessName, businessType, userId } = req.body;
      
      if (!businessName || !businessType) {
        return res.status(400).json({ error: "Business name and type are required" });
      }

      const generated = await generateBusinessKit(businessName, businessType);
      
      // Save to database if userId provided
      if (userId) {
        const kit = await storage.createBusinessKit({
          userId,
          businessName,
          type: businessType,
          logo: generated.logo,
          pricingModel: generated.pricingModel,
          marketingCopy: generated.marketingCopy,
        });
        return res.json(kit);
      }
      
      res.json(generated);
    } catch (error) {
      console.error("Error generating business kit:", error);
      res.status(500).json({ error: "Failed to generate business kit" });
    }
  });

  // AI Recommendation
  app.post("/api/ai/recommendation", async (req, res) => {
    try {
      const { userSkillType, userLevel, localJobs } = req.body;
      const recommendation = await generateAIRecommendation(userSkillType, userLevel, localJobs || []);
      res.json({ recommendation });
    } catch (error) {
      console.error("Error generating recommendation:", error);
      res.status(500).json({ error: "Failed to generate recommendation" });
    }
  });

  // Real-time Market Analysis
  app.get("/api/ai/market-analysis", async (req, res) => {
    try {
      const jobs = await storage.getAllJobs();
      const analysis = await generateMarketAnalysis(jobs);
      res.json(analysis);
    } catch (error) {
      console.error("Error generating market analysis:", error);
      res.status(500).json({ error: "Failed to generate market analysis" });
    }
  });

  // Create new job with real-time notification
  app.post("/api/jobs", async (req, res) => {
    try {
      const validated = insertJobSchema.parse(req.body);
      const job = await storage.createJob(validated);
      
      // Broadcast to all connected clients
      realtimeService.notifyNewJob(job);
      
      res.status(201).json(job);
    } catch (error) {
      console.error("Error creating job:", error);
      res.status(500).json({ error: "Failed to create job" });
    }
  });

  // WebSocket status endpoint
  app.get("/api/ws/status", (req, res) => {
    res.json({
      connected: realtimeService.getClientCount(),
      status: "running",
    });
  });

  // Send notification
  app.post("/api/notifications/send", async (req, res) => {
    try {
      const { userId, title, message, type } = req.body;
      realtimeService.sendNotification(userId, { title, message, type });
      res.json({ success: true });
    } catch (error) {
      console.error("Error sending notification:", error);
      res.status(500).json({ error: "Failed to send notification" });
    }
  });

  return httpServer;
}
