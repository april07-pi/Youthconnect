import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { Sparkles, Rocket, Download, Share2, FileText, Palette, Calculator } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

export default function Incubator() {
  const [businessName, setBusinessName] = useState("Thabo's Tech Fix");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <Layout>
      <div className="relative bg-primary/10 pb-10 pt-6 px-6 rounded-b-[3rem]">
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-b-[3rem]">
             <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
             <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
         </div>
         
         <div className="relative z-10">
           <div className="flex items-center gap-3 mb-4">
             <div className="p-3 bg-primary rounded-xl text-primary-foreground shadow-lg shadow-primary/20">
               <Rocket className="w-6 h-6" />
             </div>
             <div>
               <h1 className="text-2xl font-bold font-heading">Incubator</h1>
               <p className="text-xs text-muted-foreground font-medium">From Idea to Income in 5 mins</p>
             </div>
           </div>

           <Card className="border-primary/20 bg-card/80 backdrop-blur-md shadow-xl">
             <CardContent className="p-4 space-y-4">
               <div className="space-y-2">
                 <Label htmlFor="biz-name" className="text-xs font-bold uppercase text-muted-foreground tracking-wider">Business Name</Label>
                 <div className="flex gap-2">
                    <Input 
                      id="biz-name" 
                      value={businessName} 
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="bg-background border-border focus:ring-primary"
                    />
                    <Button 
                      size="icon" 
                      className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={handleGenerate}
                    >
                      <Sparkles className={`w-5 h-5 ${isGenerating ? 'animate-spin' : ''}`} />
                    </Button>
                 </div>
               </div>
             </CardContent>
           </Card>
         </div>
      </div>

      <div className="px-6 -mt-8 relative z-20">
        <Tabs defaultValue="kit" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 h-12 bg-card border border-border/50 p-1 shadow-lg rounded-xl">
            <TabsTrigger value="kit" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Starter Kit</TabsTrigger>
            <TabsTrigger value="plan" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Plan</TabsTrigger>
            <TabsTrigger value="market" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Marketing</TabsTrigger>
          </TabsList>

          <TabsContent value="kit" className="space-y-4 animate-in slide-in-from-bottom-4 fade-in duration-500">
            <div className="grid grid-cols-2 gap-4">
               <Card className="bg-card border-border hover:border-primary transition-colors cursor-pointer group">
                 <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                   <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform">
                     TT
                   </div>
                   <div>
                     <h4 className="font-bold text-sm">Logo</h4>
                     <p className="text-[10px] text-muted-foreground">AI Generated</p>
                   </div>
                 </CardContent>
               </Card>
               
               <Card className="bg-card border-border hover:border-primary transition-colors cursor-pointer">
                 <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                   <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shadow-sm">
                     <FileText className="w-6 h-6" />
                   </div>
                   <div>
                     <h4 className="font-bold text-sm">Business Card</h4>
                     <p className="text-[10px] text-muted-foreground">Print Ready PDF</p>
                   </div>
                 </CardContent>
               </Card>

               <Card className="bg-card border-border hover:border-primary transition-colors cursor-pointer col-span-2">
                 <CardContent className="p-4 flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent shadow-sm shrink-0">
                     <Calculator className="w-6 h-6" />
                   </div>
                   <div className="flex-1">
                     <h4 className="font-bold text-sm">Pricing Model</h4>
                     <p className="text-[10px] text-muted-foreground">Based on local competitor rates</p>
                   </div>
                   <Button variant="outline" size="sm">View</Button>
                 </CardContent>
               </Card>
            </div>

            <Button className="w-full bg-foreground text-background hover:bg-foreground/90 h-12 rounded-xl font-bold text-base shadow-lg">
              <Download className="w-4 h-4 mr-2" /> Download Full Kit (Zip)
            </Button>
          </TabsContent>
          
          <TabsContent value="market" className="space-y-4">
             <Card className="bg-card border-border">
               <CardHeader>
                 <CardTitle className="text-lg">Social Media Posts</CardTitle>
               </CardHeader>
               <CardContent className="space-y-4">
                 <div className="bg-background rounded-lg p-4 border border-border">
                   <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full"></div>
                      <span className="font-bold text-sm">{businessName}</span>
                   </div>
                   <p className="text-sm mb-3">
                     📱 Cracked screen? Don't stress! {businessName} comes to YOU. 
                     Fixed in 30 mins or it's free. DM for prices! 🛠️✨ #SowetoTech #FixIt
                   </p>
                   <div className="h-32 bg-muted rounded-md flex items-center justify-center text-muted-foreground text-xs">
                     [AI Generated Image of Happy Customer]
                   </div>
                   <div className="flex gap-2 mt-3">
                     <Button size="sm" variant="outline" className="flex-1"><Share2 className="w-3 h-3 mr-1" /> WhatsApp</Button>
                     <Button size="sm" variant="outline" className="flex-1"><Share2 className="w-3 h-3 mr-1" /> Facebook</Button>
                   </div>
                 </div>
               </CardContent>
             </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
