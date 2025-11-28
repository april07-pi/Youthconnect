import { createContext, useContext, ReactNode } from "react";
import { useWebSocket } from "@/hooks/useWebSocket";

interface WSMessage {
  type: "new_job" | "job_taken" | "notification" | "ai_insight" | "market_update" | "user_activity";
  payload: any;
  timestamp: number;
}

interface MarketData {
  hotSkills: Array<{ skill: string; demand: number; trend: string }>;
  localDemand: Array<{ location: string; activeJobs: number; avgPrice: string }>;
  trendingTypes: Array<{ type: string; percentage: number }>;
  lastUpdated: string;
}

interface WebSocketContextType {
  isConnected: boolean;
  marketData: MarketData | null;
  notifications: WSMessage[];
  newJobs: any[];
  aiInsights: Array<{ title: string; message: string; actionType: string; timestamp: number }>;
  clearNotifications: () => void;
}

const WebSocketContext = createContext<WebSocketContextType | null>(null);

export function WebSocketProvider({ children }: { children: ReactNode }) {
  const ws = useWebSocket();
  
  return (
    <WebSocketContext.Provider value={ws}>
      {children}
    </WebSocketContext.Provider>
  );
}

export function useWebSocketContext() {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error("useWebSocketContext must be used within a WebSocketProvider");
  }
  return context;
}
