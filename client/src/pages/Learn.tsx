import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Play, CheckCircle2, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import { fetchCourses, fetchUserProgress } from "@/lib/api";
import sewingIcon from "@assets/generated_images/3d_sewing_icon.png";
import repairIcon from "@assets/generated_images/3d_phone_repair_icon.png";
import tutorIcon from "@assets/generated_images/3d_tutoring_icon.png";

const DEMO_USER_ID = "thabo";

export default function Learn() {
  const { data: courses = [], isLoading } = useQuery({
    queryKey: ["courses"],
    queryFn: fetchCourses,
  });

  const { data: userProgress = [] } = useQuery({
    queryKey: ["user-progress", DEMO_USER_ID],
    queryFn: () => fetchUserProgress(DEMO_USER_ID),
  });

  // Get active course (first in progress course or first course)
  const activeCourseProgress = userProgress.find((p: any) => p.progress < 100 && p.progress > 0);
  const activeCourse = courses.find((c: any) => c.id === activeCourseProgress?.courseId) || courses[0];
  return (
    <Layout>
      <header className="p-6 bg-background sticky top-0 z-10 border-b border-border/50">
        <h1 className="text-2xl font-bold font-heading mb-1">Skill Hub</h1>
        <p className="text-sm text-muted-foreground">Master high-demand skills in minutes.</p>
      </header>

      <div className="p-6 space-y-8">
        {/* Active Course */}
        {activeCourse && (
          <section>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg font-heading">Continue Learning</h3>
              <span className="text-xs text-primary font-medium">
                {activeCourseProgress?.progress || 0}% Complete
              </span>
            </div>
            <Card className="overflow-hidden border-primary/20 bg-card" data-testid="card-active-course">
              <div className="relative h-32 bg-gray-800">
                <img src={repairIcon} alt="Repair" className="absolute right-4 top-4 w-24 h-24 object-contain opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent p-4 flex flex-col justify-end">
                  <Badge className="w-fit bg-accent mb-2">{activeCourse.type}</Badge>
                  <h2 className="text-white font-bold text-lg">{activeCourse.title}</h2>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-2 text-muted-foreground">
                    <span>Module {activeCourseProgress?.currentModule || 1} of {activeCourse.modules}</span>
                    <span>{Math.ceil(((activeCourse.modules - (activeCourseProgress?.currentModule || 1)) * 12))} mins left</span>
                  </div>
                  <Progress value={activeCourseProgress?.progress || 0} className="h-2 bg-muted [&>div]:bg-primary" />
                </div>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-resume-lesson">
                  <Play className="w-4 h-4 mr-2 fill-current" /> Resume Lesson
                </Button>
              </CardContent>
            </Card>
          </section>
        )}

        {/* Recommended Paths */}
        <section>
           <h3 className="font-bold text-lg font-heading mb-4">Recommended Paths</h3>
           {isLoading ? (
             <div className="text-center py-8 text-muted-foreground">Loading courses...</div>
           ) : (
             <div className="grid grid-cols-1 gap-4">
               {courses.filter((c: any) => c.id !== activeCourse?.id).slice(0, 3).map((course: any) => (
                 <Card 
                   key={course.id} 
                   className={`bg-card/50 border-border/50 p-4 flex items-center gap-4 cursor-pointer hover:bg-card transition-colors ${course.isLocked ? 'opacity-70' : ''}`}
                   data-testid={`card-course-${course.id}`}
                 >
                   <div className={`w-16 h-16 rounded-lg ${course.isLocked ? 'bg-indigo-500/10' : 'bg-secondary/10'} flex items-center justify-center shrink-0 relative`}>
                      <img 
                        src={course.type === 'Fashion' ? sewingIcon : course.type === 'Education' ? tutorIcon : repairIcon} 
                        alt={course.title} 
                        className={`w-12 h-12 object-contain ${course.isLocked ? 'grayscale' : ''}`} 
                      />
                      {course.isLocked && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-lg backdrop-blur-[1px]">
                          <Lock className="w-6 h-6 text-white" />
                        </div>
                      )}
                   </div>
                   <div className="flex-1">
                     <h4 className="font-bold text-base">{course.title}</h4>
                     <p className="text-xs text-muted-foreground mb-2">{course.description}</p>
                     <div className="flex items-center gap-2">
                       <Badge 
                         variant="outline" 
                         className={`text-[10px] ${course.isLocked ? 'border-border text-muted-foreground' : 'border-secondary/30 text-secondary'}`}
                       >
                         {course.isLocked ? 'Locked' : course.level}
                       </Badge>
                       <span className="text-[10px] text-muted-foreground">
                         {course.isLocked ? `Requires Level ${course.requiredLevel}` : `${course.modules} Modules`}
                       </span>
                     </div>
                   </div>
                 </Card>
               ))}
             </div>
           )}
        </section>

        {/* Quick Certifications */}
        <section>
           <h3 className="font-bold text-lg font-heading mb-4">Micro-Certifications</h3>
           <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
              {[
                { title: "WhatsApp Business", color: "bg-green-500" },
                { title: "Financial Literacy", color: "bg-blue-500" },
                { title: "Customer Service", color: "bg-orange-500" },
              ].map((cert, i) => (
                <div key={i} className="flex-none w-32 h-32 rounded-xl bg-card border border-border p-4 flex flex-col justify-between relative overflow-hidden group cursor-pointer">
                  <div className={`absolute top-0 right-0 w-16 h-16 ${cert.color} blur-2xl opacity-20 rounded-full -mr-8 -mt-8 transition-opacity group-hover:opacity-40`}></div>
                  <div className="p-2 bg-background/50 rounded-lg w-fit backdrop-blur-sm">
                    <CheckCircle2 className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="font-bold text-sm leading-tight">{cert.title}</p>
                </div>
              ))}
           </div>
        </section>
      </div>
    </Layout>
  );
}
