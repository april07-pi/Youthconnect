import { Layout } from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { User, Settings, Award, LogOut, Wallet, Star } from "lucide-react";

export default function Profile() {
  return (
    <Layout>
      <div className="bg-gradient-to-b from-card to-background p-6 border-b border-border/50">
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-2xl font-bold font-heading">My Profile</h1>
          <Button variant="ghost" size="icon">
            <Settings className="w-5 h-5 text-muted-foreground" />
          </Button>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary p-[2px]">
             <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Thabo" alt="Avatar" className="w-full h-full bg-card" />
             </div>
          </div>
          <div>
            <h2 className="text-xl font-bold">Thabo M.</h2>
            <p className="text-sm text-muted-foreground">Tech Repair Specialist</p>
            <div className="flex gap-1 mt-2">
              {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-primary text-primary" />)}
              <span className="text-xs ml-1 text-muted-foreground">(4.9)</span>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
           <Card className="flex-1 bg-primary/10 border-primary/20">
             <CardContent className="p-4 flex flex-col items-center justify-center text-center">
               <Wallet className="w-6 h-6 text-primary mb-2" />
               <span className="text-xs text-muted-foreground">Balance</span>
               <span className="font-bold text-lg text-primary">R1,250</span>
             </CardContent>
           </Card>
           <Card className="flex-1 bg-secondary/10 border-secondary/20">
             <CardContent className="p-4 flex flex-col items-center justify-center text-center">
               <Award className="w-6 h-6 text-secondary mb-2" />
               <span className="text-xs text-muted-foreground">Points</span>
               <span className="font-bold text-lg text-secondary">450</span>
             </CardContent>
           </Card>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <section>
          <h3 className="font-bold text-lg mb-4">Skills & Badges</h3>
          <div className="space-y-4">
            <div>
               <div className="flex justify-between text-sm mb-1">
                 <span>Phone Repair</span>
                 <span className="text-primary font-bold">Level 4</span>
               </div>
               <Progress value={80} className="h-2" />
            </div>
            <div>
               <div className="flex justify-between text-sm mb-1">
                 <span>Customer Service</span>
                 <span className="text-secondary font-bold">Level 2</span>
               </div>
               <Progress value={40} className="h-2 bg-muted [&>div]:bg-secondary" />
            </div>
            
            <div className="flex flex-wrap gap-2 mt-4">
               <Badge variant="outline" className="py-1 px-3 border-primary/30 text-primary bg-primary/5">Verified Technician</Badge>
               <Badge variant="outline" className="py-1 px-3 border-accent/30 text-accent bg-accent/5">Top Rated</Badge>
               <Badge variant="outline" className="py-1 px-3 border-border text-muted-foreground">Early Adopter</Badge>
            </div>
          </div>
        </section>

        <Button variant="outline" className="w-full text-destructive hover:text-destructive border-destructive/30 hover:bg-destructive/10">
          <LogOut className="w-4 h-4 mr-2" /> Sign Out
        </Button>
      </div>
    </Layout>
  );
}
