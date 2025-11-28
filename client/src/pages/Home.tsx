import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Bell, Search, TrendingUp, MapPin, ArrowRight, Star, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroImage from "@assets/generated_images/afro-futurist_young_entrepreneur_with_smartphone.png";

export default function Home() {
  return (
    <Layout>
      {/* Header */}
      <header className="p-6 flex justify-between items-center bg-gradient-to-b from-card to-background sticky top-0 z-10">
        <div>
          <p className="text-muted-foreground text-sm font-medium">Sawubona, Thabo! 👋</p>
          <h1 className="text-2xl font-bold text-foreground font-heading">Let's Get to Work</h1>
        </div>
        <div className="relative">
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full border-2 border-card"></div>
          <Button variant="ghost" size="icon" className="rounded-full bg-card hover:bg-muted">
            <Bell className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <div className="px-6 space-y-8">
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
              <Button size="sm" className="w-fit bg-white text-black hover:bg-gray-100 border-none font-semibold">
                View Details <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-secondary/20 text-secondary">
                <TrendingUp className="w-5 h-5" />
              </div>
              <span className="text-xs text-muted-foreground font-medium">Earnings</span>
            </div>
            <p className="text-2xl font-bold font-heading">R1,250</p>
            <p className="text-xs text-secondary">+12% this week</p>
          </Card>
          <Card className="bg-card/50 border-border/50 backdrop-blur-sm p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-accent/20 text-accent">
                <Star className="w-5 h-5" />
              </div>
              <span className="text-xs text-muted-foreground font-medium">Skill Score</span>
            </div>
            <p className="text-2xl font-bold font-heading">Level 4</p>
            <p className="text-xs text-accent">Tech Repair Master</p>
          </Card>
        </div>

        {/* Local Demand Section */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-lg font-bold font-heading">Nearby Demand</h3>
            <Button variant="link" className="text-primary p-0 h-auto text-xs">View Map</Button>
          </div>
          
          <div className="space-y-3">
            {[
              { title: "School Uniform Alterations", loc: "Soweto (2km)", price: "R80/item", type: "Fashion", urgent: true },
              { title: "Android Screen Replacement", loc: "Orlando West (0.5km)", price: "R350", type: "Tech", urgent: false },
              { title: "Math Tutoring (Grade 10)", loc: "Remote / WhatsApp", price: "R150/hr", type: "Education", urgent: true },
            ].map((job, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="bg-card border-border/50 hover:bg-card/80 transition-colors cursor-pointer">
                  <CardContent className="p-4 flex justify-between items-center">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-[10px] py-0 h-5 border-primary/30 text-primary">
                          {job.type}
                        </Badge>
                        {job.urgent && (
                          <span className="text-[10px] font-bold text-destructive flex items-center animate-pulse">
                            <Zap className="w-3 h-3 mr-1" /> Urgent
                          </span>
                        )}
                      </div>
                      <h4 className="font-semibold text-sm mb-1">{job.title}</h4>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3 mr-1" /> {job.loc}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">{job.price}</p>
                      <Button size="icon" variant="ghost" className="h-8 w-8 mt-1 -mr-2">
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* AI Insight */}
        <Card className="bg-gradient-to-br from-indigo-900 to-purple-900 border-none text-white">
          <CardContent className="p-4 flex gap-4 items-start">
            <div className="p-2 bg-white/10 rounded-full backdrop-blur-md">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-ping absolute top-2 right-2"></div>
              <img src="https://api.dicebear.com/7.x/bottts/svg?seed=YouthFlow" alt="AI" className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold text-sm mb-1">AI Trend Alert 📈</h4>
              <p className="text-xs text-indigo-100 leading-relaxed">
                "Exam season starts next week! Demand for <strong>Math Tutoring</strong> is predicted to spike by 300% in your area. Want to create a tutoring package?"
              </p>
              <Button size="sm" className="mt-3 bg-white text-indigo-900 hover:bg-indigo-50 border-none h-8 text-xs font-bold">
                Create Package
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
