import { Layout } from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Briefcase, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useQuery } from "@tanstack/react-query";
import { fetchJobs } from "@/lib/api";
import { useState } from "react";

export default function Jobs() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: jobs = [], isLoading } = useQuery({
    queryKey: ["jobs"],
    queryFn: fetchJobs,
  });

  const filteredJobs = jobs.filter((job: any) =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layout>
      <div className="p-6 sticky top-0 bg-background/95 backdrop-blur z-10 border-b border-border/50">
        <h1 className="text-2xl font-bold font-heading mb-4">Local Gigs</h1>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search gigs..." 
              className="pl-9 bg-card border-border" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search-jobs"
            />
          </div>
          <Button variant="outline" size="icon" className="shrink-0 bg-card border-border" data-testid="button-filter">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">Loading gigs...</div>
        ) : filteredJobs.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">No gigs found</div>
        ) : (
          <>
            {filteredJobs.map((job: any) => (
              <Card key={job.id} className="bg-card border-border/50 hover:border-primary/50 transition-colors cursor-pointer" data-testid={`card-job-${job.id}`}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-none">
                      {job.type}
                    </Badge>
                    <span className="text-xs font-bold text-muted-foreground bg-muted px-2 py-1 rounded-full">
                      {job.isUrgent ? 'Urgent' : 'Open'}
                    </span>
                  </div>
                  <h3 className="font-bold text-base mb-1">{job.title}</h3>
                  <div className="flex items-center text-xs text-muted-foreground mb-3">
                    <MapPin className="w-3 h-3 mr-1" /> {job.location}
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-border/30">
                     <div className="flex items-center text-xs text-muted-foreground">
                       <Clock className="w-3 h-3 mr-1" /> Posted {Math.floor(Math.random() * 5) + 1}h ago
                     </div>
                     <span className="font-bold text-lg text-foreground">{job.priceDisplay}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </>
        )}
      </div>
    </Layout>
  );
}
