import { Layout } from "@/components/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, TrendingUp, MapPin, ArrowRight, Star, Zap, Activity, Wifi } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { fetchJobs, fetchUser, fetchAIRecommendation, fetchMarketAnalysis } from "@/lib/api";
import { useWebSocketContext } from "@/context/WebSocketContext";
import { MarketPulse, AIInsightsLive, LocalDemandMap, RealtimeStatus } from "@/components/RealtimeDashboard";
import heroImage from "@assets/generated_images/afro-futurist_young_entrepreneur_with_smartphone.png";

const DEMO_USER_ID = "thabo";

export default function Home() {
  const { isConnected, notifications, newJobs } = useWebSocketContext();
  
  const { data: jobs = [], isLoading: jobsLoading, refetch: refetchJobs } = useQuery({
    queryKey: ["jobs"],
    queryFn: fetchJobs,
    refetchInterval: 30000,
  });

  const { data: user } = useQuery({
    queryKey: ["user", DEMO_USER_ID],
    queryFn: () => fetchUser(DEMO_USER_ID),
  });

  const { data: aiData } = useQuery({
    queryKey: ["ai-recommendation", user?.skillType, user?.skillLevel],
    queryFn: () => fetchAIRecommendation({
      userSkillType: user?.skillType || "Tech Repair",
      userLevel: user?.skillLevel || 1,
      localJobs: [
        { type: "Tech", count: 5 },
        { type: "Education", count: 3 },
      ],
    }),
    enabled: !!user,
  });

  const { data: marketAnalysis } = useQuery({
    queryKey: ["market-analysis"],
    queryFn: fetchMarketAnalysis,
    refetchInterval: 60000,
  });

  // Combine database jobs with real-time new jobs
  const allJobs = [...newJobs, ...jobs.filter((j: any) => !newJobs.some((nj: any) => nj.id === j.id))];

  return (
    <Layout>
      {/* Header with Live Status */}
      <header className="p-6 flex justify-between items-center bg-gradient-to-b from-card to-background sticky top-0 z-10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="text-muted-foreground text-sm font-medium">Sawubona, {user?.name || 'Friend'}!</p>
            <RealtimeStatus />
          </div>
          <h1 className="text-2xl font-bold text-foreground font-heading">Let's Get to Work</h1>
        </div>
        <div className="relative">
          {notifications.length > 0 && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-destructive rounded-full border-2 border-card flex items-center justify-center">
              <span className="text-[9px] font-bold text-white">{Math.min(notifications.length, 9)}</span>
            </div>
          )}
          <Button variant="ghost" size="icon" className="rounded-full bg-card hover:bg-muted" data-testid="button-notifications">
            <Bell className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <div className="px-6 space-y-6 pb-6">
        {/* Live AI Insights */}
        <AIInsightsLive />

        {/* Hero Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="overflow-hidden border-none bg-gradient-to-r from-primary/10 to-accent/10 relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent z-10" />
            <img 
              src={heroImage} 
              alt="Youth Entrepreneur" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            />
            <CardContent className="relative z-20 p-6 flex flex-col h-48 justify-end">
              <Badge className="w-fit mb-2 bg-primary text-primary-foreground hover:bg-primary/90 border-none">Daily Challenge</Badge>
              <h2 className="text-xl font-bold text-white mb-1 font-heading">Repair 3 Phones</h2>
              <p className="text-gray-200 text-sm mb-4">Earn R450 today based on local demand.</p>
              <Button size="sm" className="w-fit bg-white text-black hover:bg-gray-100 border-none font-semibold" data-testid="button-view-challenge">
                View Details <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Row with Live Data */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-secondary/20 text-secondary">
                <TrendingUp className="w-5 h-5" />
              </div>
              <span className="text-xs text-muted-foreground font-medium">Earnings</span>
            </div>
            <p className="text-2xl font-bold font-heading" data-testid="text-earnings">
              R{((user?.totalEarnings || 0) / 100).toLocaleString()}
            </p>
            <p className="text-xs text-secondary">+12% this week</p>
          </Card>
          <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-accent/20 text-accent">
                <Star className="w-5 h-5" />
              </div>
              <span className="text-xs text-muted-foreground font-medium">Skill Score</span>
            </div>
            <p className="text-2xl font-bold font-heading" data-testid="text-skill-level">
              Level {user?.skillLevel || 1}
            </p>
            <p className="text-xs text-accent">{user?.skillType || 'Beginner'}</p>
          </Card>
        </div>

        {/* Real-time Market Analysis */}
        <div className="grid grid-cols-1 gap-4">
          <MarketPulse />
          <LocalDemandMap />
        </div>

        {/* AI Market Summary */}
        {marketAnalysis?.summary && (
          <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-none">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-bold text-white">AI Market Summary</span>
                <Badge className="bg-cyan-500/20 text-cyan-300 border-none text-[10px]">Live</Badge>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed" data-testid="text-market-summary">
                {marketAnalysis.summary}
              </p>
              {marketAnalysis.predictions && (
                <div className="mt-3 space-y-2">
                  {marketAnalysis.predictions.map((pred: any, i: number) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      <span className="text-cyan-400 font-medium">{pred.timeframe}:</span>
                      <span className="text-slate-400">{pred.prediction}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Local Demand Section */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold font-heading">Live Opportunities</h3>
              {isConnected && (
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[10px] text-green-500">Live</span>
                </div>
              )}
            </div>
            <Button variant="link" className="text-primary p-0 h-auto text-xs" data-testid="button-view-map">View Map</Button>
          </div>
          
          {jobsLoading && allJobs.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">Loading opportunities...</div>
          ) : (
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {allJobs.slice(0, 6).map((job: any, i: number) => (
                  <motion.div 
                    key={job.id}
                    initial={{ opacity: 0, x: -20, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 20, scale: 0.95 }}
                    transition={{ delay: i * 0.05, type: "spring", stiffness: 300 }}
                    layout
                  >
                    <Card 
                      className={`bg-card border-border/50 hover:bg-card/80 transition-all cursor-pointer ${
                        newJobs.some((nj: any) => nj.id === job.id) ? 'border-l-4 border-l-green-500 shadow-lg shadow-green-500/10' : ''
                      }`} 
                      data-testid={`card-job-${job.id}`}
                    >
                      <CardContent className="p-4 flex justify-between items-center">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-[10px] py-0 h-5 border-primary/30 text-primary">
                              {job.type}
                            </Badge>
                            {job.isUrgent && (
                              <span className="text-[10px] font-bold text-destructive flex items-center animate-pulse">
                                <Zap className="w-3 h-3 mr-1" /> Urgent
                              </span>
                            )}
                            {newJobs.some((nj: any) => nj.id === job.id) && (
                              <Badge className="bg-green-500/20 text-green-400 border-none text-[9px] animate-pulse">
                                New!
                              </Badge>
                            )}
                          </div>
                          <h4 className="font-semibold text-sm mb-1">{job.title}</h4>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <MapPin className="w-3 h-3 mr-1" /> {job.location}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">{job.priceDisplay}</p>
                          <Button size="icon" variant="ghost" className="h-8 w-8 mt-1 -mr-2" data-testid={`button-view-job-${job.id}`}>
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </section>

        {/* AI Insight */}
        {aiData?.recommendation && (
          <Card className="bg-gradient-to-br from-indigo-900 to-purple-900 border-none text-white">
            <CardContent className="p-4 flex gap-4 items-start">
              <div className="p-2 bg-white/10 rounded-full backdrop-blur-md relative">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-ping absolute -top-1 -right-1"></div>
                <img src="https://api.dicebear.com/7.x/bottts/svg?seed=YouthFlow" alt="AI" className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-bold text-sm mb-1">AI Career Advisor 🤖</h4>
                <p className="text-xs text-indigo-100 leading-relaxed" data-testid="text-ai-recommendation">
                  {aiData.recommendation}
                </p>
                <Button size="sm" className="mt-3 bg-white text-indigo-900 hover:bg-indigo-50 border-none h-8 text-xs font-bold" data-testid="button-explore-opportunities">
                  Explore Opportunities
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Hot Skills Section */}
        {marketAnalysis?.hotSkills && (
          <section>
            <h3 className="text-lg font-bold font-heading mb-4">High-Demand Skills</h3>
            <div className="grid grid-cols-1 gap-3">
              {marketAnalysis.hotSkills.map((skill: any, i: number) => (
                <motion.div
                  key={skill.skill}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="bg-card/50 border-border/50 p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-sm">{skill.skill}</h4>
                        <p className="text-xs text-muted-foreground">{skill.insight}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1">
                          <TrendingUp className={`w-4 h-4 ${skill.trend === 'up' ? 'text-green-500' : 'text-yellow-500'}`} />
                          <span className="text-lg font-bold">{skill.demand}%</span>
                        </div>
                        <span className="text-[10px] text-muted-foreground">demand</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}
