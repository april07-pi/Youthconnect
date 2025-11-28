import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, TrendingDown, Minus, Activity, Wifi, WifiOff, Sparkles, MapPin, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useWebSocketContext } from "@/context/WebSocketContext";

export function RealtimeStatus() {
  const { isConnected } = useWebSocketContext();
  
  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
      <span className="text-xs text-muted-foreground">
        {isConnected ? 'Live' : 'Offline'}
      </span>
      {isConnected ? (
        <Wifi className="w-3 h-3 text-green-500" />
      ) : (
        <WifiOff className="w-3 h-3 text-red-500" />
      )}
    </div>
  );
}

export function MarketPulse() {
  const { marketData, isConnected } = useWebSocketContext();
  
  if (!marketData) {
    return (
      <Card className="bg-card/50 border-border/50 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Activity className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-sm font-medium">Market Pulse</span>
          <span className="text-xs text-muted-foreground ml-auto">Loading...</span>
        </div>
        <div className="h-16 flex items-center justify-center text-muted-foreground text-sm">
          Connecting to live data...
        </div>
      </Card>
    );
  }
  
  return (
    <Card className="bg-card/50 border-border/50 overflow-hidden">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-4 h-4 text-primary" />
          <span className="text-sm font-bold">Market Pulse</span>
          <RealtimeStatus />
          <span className="text-[10px] text-muted-foreground ml-auto">
            Updated {new Date(marketData.lastUpdated).toLocaleTimeString()}
          </span>
        </div>
        
        <div className="space-y-3">
          {marketData.hotSkills.map((skill, i) => (
            <motion.div
              key={skill.skill}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium truncate">{skill.skill}</span>
                  <div className="flex items-center gap-1">
                    {skill.trend === "up" ? (
                      <TrendingUp className="w-3 h-3 text-green-500" />
                    ) : skill.trend === "down" ? (
                      <TrendingDown className="w-3 h-3 text-red-500" />
                    ) : (
                      <Minus className="w-3 h-3 text-yellow-500" />
                    )}
                    <span className="text-xs font-bold">{skill.demand}%</span>
                  </div>
                </div>
                <Progress 
                  value={skill.demand} 
                  className="h-1.5 bg-muted [&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-secondary"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function LocalDemandMap() {
  const { marketData } = useWebSocketContext();
  
  if (!marketData?.localDemand) return null;
  
  return (
    <Card className="bg-card/50 border-border/50">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-4 h-4 text-secondary" />
          <span className="text-sm font-bold">Local Hotspots</span>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          {marketData.localDemand.slice(0, 4).map((loc, i) => (
            <motion.div
              key={loc.location}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="bg-muted/50 rounded-lg p-2"
            >
              <div className="text-xs font-medium truncate">{loc.location}</div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-[10px] text-muted-foreground">{loc.activeJobs} jobs</span>
                <Badge variant="outline" className="text-[9px] h-4 px-1 border-primary/30 text-primary">
                  {loc.avgPrice}
                </Badge>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function AIInsightsLive() {
  const { aiInsights } = useWebSocketContext();
  
  if (aiInsights.length === 0) return null;
  
  return (
    <div className="space-y-2">
      <AnimatePresence mode="popLayout">
        {aiInsights.slice(0, 2).map((insight, i) => (
          <motion.div
            key={insight.timestamp}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <Card className="bg-gradient-to-r from-purple-900/80 to-indigo-900/80 border-none">
              <CardContent className="p-3 flex items-start gap-3">
                <div className="p-1.5 bg-white/10 rounded-full">
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{insight.title}</span>
                    <Zap className="w-3 h-3 text-yellow-400 animate-pulse" />
                  </div>
                  <p className="text-[11px] text-indigo-100 leading-relaxed mt-1">
                    {insight.message}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function LiveJobsFeed() {
  const { newJobs } = useWebSocketContext();
  
  if (newJobs.length === 0) return null;
  
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        <span className="text-xs font-bold">Just Posted</span>
      </div>
      
      <AnimatePresence mode="popLayout">
        {newJobs.slice(0, 3).map((job) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="bg-card/50 border border-border/50 rounded-lg p-3"
          >
            <div className="flex items-center justify-between">
              <div>
                <Badge variant="outline" className="text-[9px] mb-1">{job.type}</Badge>
                <h4 className="text-sm font-medium">{job.title}</h4>
                <div className="flex items-center text-[10px] text-muted-foreground mt-1">
                  <MapPin className="w-3 h-3 mr-1" />
                  {job.location}
                </div>
              </div>
              <span className="text-sm font-bold text-primary">{job.priceDisplay}</span>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
