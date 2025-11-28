import { useEffect, useState, useRef, useCallback } from "react";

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

interface UseWebSocketReturn {
  isConnected: boolean;
  marketData: MarketData | null;
  notifications: WSMessage[];
  newJobs: any[];
  aiInsights: Array<{ title: string; message: string; actionType: string; timestamp: number }>;
  clearNotifications: () => void;
}

export function useWebSocket(): UseWebSocketReturn {
  const [isConnected, setIsConnected] = useState(false);
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [notifications, setNotifications] = useState<WSMessage[]>([]);
  const [newJobs, setNewJobs] = useState<any[]>([]);
  const [aiInsights, setAiInsights] = useState<Array<{ title: string; message: string; actionType: string; timestamp: number }>>([]);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const connect = useCallback(() => {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;

    try {
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        console.log("🔌 WebSocket connected");
        setIsConnected(true);
      };

      ws.onmessage = (event) => {
        try {
          const message: WSMessage = JSON.parse(event.data);
          
          switch (message.type) {
            case "market_update":
              setMarketData(message.payload);
              break;
            case "new_job":
              setNewJobs(prev => [message.payload, ...prev.slice(0, 9)]);
              setNotifications(prev => [message, ...prev.slice(0, 19)]);
              break;
            case "notification":
              setNotifications(prev => [message, ...prev.slice(0, 19)]);
              break;
            case "ai_insight":
              setAiInsights(prev => [
                { ...message.payload, timestamp: message.timestamp },
                ...prev.slice(0, 4)
              ]);
              break;
            case "job_taken":
              setNotifications(prev => [message, ...prev.slice(0, 19)]);
              break;
          }
        } catch (err) {
          console.error("Failed to parse WebSocket message:", err);
        }
      };

      ws.onclose = () => {
        console.log("🔌 WebSocket disconnected, reconnecting...");
        setIsConnected(false);
        if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
        reconnectTimeoutRef.current = setTimeout(connect, 3000);
      };

      ws.onerror = (error) => {
        console.error("WebSocket error:", error);
        ws.close();
      };
    } catch (err) {
      console.error("Failed to connect WebSocket:", err);
      if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = setTimeout(connect, 3000);
    }
  }, []);

  useEffect(() => {
    connect();

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [connect]);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  return {
    isConnected,
    marketData,
    notifications,
    newJobs,
    aiInsights,
    clearNotifications,
  };
}
