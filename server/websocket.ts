import { WebSocketServer, WebSocket } from "ws";
import type { Server } from "http";

interface WSMessage {
  type: "new_job" | "job_taken" | "notification" | "ai_insight" | "market_update" | "user_activity";
  payload: any;
  timestamp: number;
}

class RealtimeService {
  private wss: WebSocketServer | null = null;
  private clients: Set<WebSocket> = new Set();
  private marketInsights: any[] = [];

  initialize(server: Server) {
    this.wss = new WebSocketServer({ server, path: "/ws" });

    this.wss.on("connection", (ws) => {
      console.log("🔌 New WebSocket connection");
      this.clients.add(ws);

      ws.on("close", () => {
        this.clients.delete(ws);
        console.log("🔌 WebSocket disconnected");
      });

      ws.on("error", console.error);

      // Send initial market insights
      this.sendToClient(ws, {
        type: "market_update",
        payload: this.getMarketInsights(),
        timestamp: Date.now(),
      });
    });

    // Start periodic market updates
    this.startMarketUpdates();
    
    console.log("🚀 WebSocket server initialized");
  }

  private sendToClient(ws: WebSocket, message: WSMessage) {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(message));
    }
  }

  broadcast(message: WSMessage) {
    const data = JSON.stringify(message);
    this.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  }

  notifyNewJob(job: any) {
    this.broadcast({
      type: "new_job",
      payload: job,
      timestamp: Date.now(),
    });
  }

  notifyJobTaken(jobId: number, takenBy: string) {
    this.broadcast({
      type: "job_taken",
      payload: { jobId, takenBy },
      timestamp: Date.now(),
    });
  }

  sendNotification(userId: string, notification: { title: string; message: string; type: string }) {
    this.broadcast({
      type: "notification",
      payload: { userId, ...notification },
      timestamp: Date.now(),
    });
  }

  sendAIInsight(insight: { title: string; message: string; actionType: string }) {
    this.broadcast({
      type: "ai_insight",
      payload: insight,
      timestamp: Date.now(),
    });
  }

  private getMarketInsights() {
    const demandTypes = ["Tech Repair", "Fashion", "Education", "Gig Work", "Creative"];
    const locations = ["Soweto", "Orlando West", "Dobsonville", "Diepkloof", "Meadowlands"];
    
    return {
      hotSkills: [
        { skill: "Phone Repair", demand: Math.floor(Math.random() * 30) + 70, trend: "up" },
        { skill: "Math Tutoring", demand: Math.floor(Math.random() * 20) + 80, trend: "up" },
        { skill: "Fashion Design", demand: Math.floor(Math.random() * 25) + 55, trend: "stable" },
      ],
      localDemand: locations.map((loc) => ({
        location: loc,
        activeJobs: Math.floor(Math.random() * 15) + 5,
        avgPrice: `R${Math.floor(Math.random() * 200) + 150}`,
      })),
      trendingTypes: demandTypes.map((type) => ({
        type,
        percentage: Math.floor(Math.random() * 40) + 10,
      })),
      lastUpdated: new Date().toISOString(),
    };
  }

  private startMarketUpdates() {
    // Update market insights every 30 seconds
    setInterval(() => {
      const insights = this.getMarketInsights();
      this.broadcast({
        type: "market_update",
        payload: insights,
        timestamp: Date.now(),
      });
    }, 30000);

    // Simulate new job notifications every 45 seconds
    setInterval(() => {
      const jobTypes = ["Tech", "Fashion", "Education", "Gig", "Creative"];
      const locations = ["Soweto", "Orlando West", "Dobsonville", "Remote"];
      const type = jobTypes[Math.floor(Math.random() * jobTypes.length)];
      const location = locations[Math.floor(Math.random() * locations.length)];
      
      this.sendAIInsight({
        title: "Market Opportunity",
        message: `High demand for ${type} services in ${location}. Consider expanding your offerings!`,
        actionType: "opportunity",
      });
    }, 45000);
  }

  getClientCount() {
    return this.clients.size;
  }
}

export const realtimeService = new RealtimeService();
