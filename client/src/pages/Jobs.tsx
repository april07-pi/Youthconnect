import { Layout } from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Briefcase, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Jobs() {
  const jobs = [
    { title: "School Uniform Alterations", loc: "Soweto (2km)", price: "R80/item", type: "Fashion", time: "Urgent" },
    { title: "Android Screen Replacement", loc: "Orlando West (0.5km)", price: "R350", type: "Tech", time: "Today" },
    { title: "Math Tutoring (Grade 10)", loc: "Remote / WhatsApp", price: "R150/hr", type: "Education", time: "Flexible" },
    { title: "Flyer Distribution", loc: "Dobsonville", price: "R200/day", type: "Gig", time: "Weekend" },
    { title: "Logo Design for Bakery", loc: "Remote", price: "R450", type: "Creative", time: "3 Days" },
  ];

  return (
    <Layout>
      <div className="p-6 sticky top-0 bg-background/95 backdrop-blur z-10 border-b border-border/50">
        <h1 className="text-2xl font-bold font-heading mb-4">Local Gigs</h1>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search gigs..." className="pl-9 bg-card border-border" />
          </div>
          <Button variant="outline" size="icon" className="shrink-0 bg-card border-border">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {jobs.map((job, i) => (
          <Card key={i} className="bg-card border-border/50 hover:border-primary/50 transition-colors cursor-pointer">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-none">
                  {job.type}
                </Badge>
                <span className="text-xs font-bold text-muted-foreground bg-muted px-2 py-1 rounded-full">
                  {job.time}
                </span>
              </div>
              <h3 className="font-bold text-base mb-1">{job.title}</h3>
              <div className="flex items-center text-xs text-muted-foreground mb-3">
                <MapPin className="w-3 h-3 mr-1" /> {job.loc}
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-border/30">
                 <div className="flex items-center text-xs text-muted-foreground">
                   <Clock className="w-3 h-3 mr-1" /> Posted 2h ago
                 </div>
                 <span className="font-bold text-lg text-foreground">{job.price}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Layout>
  );
}
