import { Layout } from "@/components/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Rocket, Download, Share2, FileText, Palette, Calculator, Loader2, Check, Copy, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { generateBusinessKit } from "@/lib/api";
import { toast } from "sonner";

interface BusinessKitData {
  logo: { seed: string; initials: string; colors: string[] };
  pricingModel: { items: Array<{ service: string; price: string }> };
  marketingCopy: { posts: Array<{ platform: string; text: string }> };
}

export default function Incubator() {
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("Tech Repair");
  const [generatedKit, setGeneratedKit] = useState<BusinessKitData | null>(null);
  const [copiedPost, setCopiedPost] = useState<number | null>(null);

  const businessTypes = ["Tech Repair", "Fashion", "Tutoring", "Food Business", "Creative Services", "Delivery", "Cleaning"];

  const generateMutation = useMutation({
    mutationFn: () => generateBusinessKit({ businessName, businessType }),
    onSuccess: (data) => {
      setGeneratedKit(data);
      toast.success("Business kit generated!", { description: "Your starter kit is ready" });
    },
    onError: () => {
      toast.error("Generation failed", { description: "Please try again" });
    },
  });

  const handleGenerate = () => {
    if (!businessName.trim()) {
      toast.error("Please enter a business name");
      return;
    }
    generateMutation.mutate();
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedPost(index);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedPost(null), 2000);
  };

  const shareToWhatsApp = (text: string) => {
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/?text=${encoded}`, "_blank");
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
               <h1 className="text-2xl font-bold font-heading">AI Incubator</h1>
               <p className="text-xs text-muted-foreground font-medium">From Idea to Income in 5 mins</p>
             </div>
           </div>

           <Card className="border-primary/20 bg-card/80 backdrop-blur-md shadow-xl">
             <CardContent className="p-4 space-y-4">
               <div className="space-y-2">
                 <Label htmlFor="biz-name" className="text-xs font-bold uppercase text-muted-foreground tracking-wider">Business Name</Label>
                 <Input 
                   id="biz-name" 
                   value={businessName} 
                   onChange={(e) => setBusinessName(e.target.value)}
                   placeholder="e.g., Thabo's Tech Fix"
                   className="bg-background border-border focus:ring-primary"
                   data-testid="input-business-name"
                 />
               </div>

               <div className="space-y-2">
                 <Label className="text-xs font-bold uppercase text-muted-foreground tracking-wider">Business Type</Label>
                 <div className="flex flex-wrap gap-2">
                   {businessTypes.map((type) => (
                     <Badge
                       key={type}
                       variant={businessType === type ? "default" : "outline"}
                       className={`cursor-pointer transition-all ${
                         businessType === type 
                           ? "bg-primary text-primary-foreground" 
                           : "hover:bg-primary/10"
                       }`}
                       onClick={() => setBusinessType(type)}
                       data-testid={`badge-type-${type.toLowerCase().replace(" ", "-")}`}
                     >
                       {type}
                     </Badge>
                   ))}
                 </div>
               </div>

               <Button 
                 className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 h-12 font-bold"
                 onClick={handleGenerate}
                 disabled={generateMutation.isPending}
                 data-testid="button-generate-kit"
               >
                 {generateMutation.isPending ? (
                   <>
                     <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                     AI is generating your kit...
                   </>
                 ) : (
                   <>
                     <Sparkles className="w-5 h-5 mr-2" />
                     Generate Business Starter Kit
                   </>
                 )}
               </Button>
             </CardContent>
           </Card>
         </div>
      </div>

      <div className="px-6 -mt-8 relative z-20 pb-6">
        <AnimatePresence mode="wait">
          {generatedKit ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Tabs defaultValue="kit" className="space-y-6">
                <TabsList className="grid w-full grid-cols-3 h-12 bg-card border border-border/50 p-1 shadow-lg rounded-xl">
                  <TabsTrigger value="kit" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" data-testid="tab-kit">
                    Starter Kit
                  </TabsTrigger>
                  <TabsTrigger value="pricing" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" data-testid="tab-pricing">
                    Pricing
                  </TabsTrigger>
                  <TabsTrigger value="market" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground" data-testid="tab-marketing">
                    Marketing
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="kit" className="space-y-4 animate-in slide-in-from-bottom-4 fade-in duration-500">
                  <div className="grid grid-cols-2 gap-4">
                     <Card className="bg-card border-border hover:border-primary transition-colors cursor-pointer group">
                       <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                         <motion.div 
                           className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform"
                           style={{ 
                             background: `linear-gradient(135deg, ${generatedKit.logo.colors[0] || '#FF6B00'}, ${generatedKit.logo.colors[1] || '#8B5CF6'})` 
                           }}
                           initial={{ scale: 0 }}
                           animate={{ scale: 1 }}
                           transition={{ type: "spring", stiffness: 300 }}
                         >
                           {generatedKit.logo.initials}
                         </motion.div>
                         <div>
                           <h4 className="font-bold text-sm">Your Logo</h4>
                           <p className="text-[10px] text-muted-foreground">AI Generated</p>
                         </div>
                         <Badge className="bg-green-500/20 text-green-500 border-none">
                           <Check className="w-3 h-3 mr-1" /> Ready
                         </Badge>
                       </CardContent>
                     </Card>
                     
                     <Card className="bg-card border-border hover:border-primary transition-colors cursor-pointer">
                       <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                         <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shadow-sm">
                           <FileText className="w-8 h-8" />
                         </div>
                         <div>
                           <h4 className="font-bold text-sm">Business Card</h4>
                           <p className="text-[10px] text-muted-foreground">Print Ready PDF</p>
                         </div>
                         <Button size="sm" variant="outline" className="text-xs">
                           <Download className="w-3 h-3 mr-1" /> Download
                         </Button>
                       </CardContent>
                     </Card>
                  </div>

                  <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-none text-white">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="w-4 h-4 text-yellow-400" />
                        <span className="font-bold text-sm">AI Generated for "{businessName}"</span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Your complete business starter kit is ready! Download all assets or share directly to WhatsApp and Facebook.
                      </p>
                    </CardContent>
                  </Card>

                  <Button className="w-full bg-foreground text-background hover:bg-foreground/90 h-12 rounded-xl font-bold text-base shadow-lg" data-testid="button-download-kit">
                    <Download className="w-4 h-4 mr-2" /> Download Full Kit (Zip)
                  </Button>
                </TabsContent>

                <TabsContent value="pricing" className="space-y-4 animate-in slide-in-from-bottom-4 fade-in duration-500">
                  <Card className="bg-card border-border">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Calculator className="w-5 h-5 text-primary" />
                        Suggested Pricing
                      </CardTitle>
                      <p className="text-xs text-muted-foreground">Based on local South African market rates</p>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {generatedKit.pricingModel.items.map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                        >
                          <span className="font-medium text-sm">{item.service}</span>
                          <span className="font-bold text-primary text-lg">{item.price}</span>
                        </motion.div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card className="bg-primary/5 border-primary/20">
                    <CardContent className="p-4">
                      <p className="text-xs text-muted-foreground">
                        💡 <strong>Tip:</strong> These prices are competitive for your area. Adjust based on your experience level and customer feedback.
                      </p>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="market" className="space-y-4 animate-in slide-in-from-bottom-4 fade-in duration-500">
                   <Card className="bg-card border-border">
                     <CardHeader className="pb-2">
                       <CardTitle className="text-lg">Ready-to-Post Content</CardTitle>
                       <p className="text-xs text-muted-foreground">Copy and share to your social media</p>
                     </CardHeader>
                     <CardContent className="space-y-4">
                       {generatedKit.marketingCopy.posts.map((post, i) => (
                         <motion.div
                           key={i}
                           initial={{ opacity: 0, y: 10 }}
                           animate={{ opacity: 1, y: 0 }}
                           transition={{ delay: i * 0.15 }}
                           className="bg-background rounded-lg p-4 border border-border"
                         >
                           <div className="flex items-center justify-between mb-3">
                             <div className="flex items-center gap-2">
                                <div 
                                  className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs"
                                  style={{ 
                                    background: `linear-gradient(135deg, ${generatedKit.logo.colors[0] || '#FF6B00'}, ${generatedKit.logo.colors[1] || '#8B5CF6'})` 
                                  }}
                                >
                                  {generatedKit.logo.initials}
                                </div>
                                <div>
                                  <span className="font-bold text-sm">{businessName}</span>
                                  <Badge variant="outline" className="ml-2 text-[9px]">{post.platform}</Badge>
                                </div>
                             </div>
                           </div>
                           <p className="text-sm mb-4 leading-relaxed">{post.text}</p>
                           <div className="flex gap-2">
                             <Button 
                               size="sm" 
                               variant="outline" 
                               className="flex-1"
                               onClick={() => copyToClipboard(post.text, i)}
                               data-testid={`button-copy-post-${i}`}
                             >
                               {copiedPost === i ? (
                                 <><Check className="w-3 h-3 mr-1" /> Copied</>
                               ) : (
                                 <><Copy className="w-3 h-3 mr-1" /> Copy</>
                               )}
                             </Button>
                             <Button 
                               size="sm" 
                               className="flex-1 bg-green-600 hover:bg-green-700"
                               onClick={() => shareToWhatsApp(post.text)}
                               data-testid={`button-share-whatsapp-${i}`}
                             >
                               <Share2 className="w-3 h-3 mr-1" /> WhatsApp
                             </Button>
                           </div>
                         </motion.div>
                       ))}
                     </CardContent>
                   </Card>
                </TabsContent>
              </Tabs>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center">
                <Rocket className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="font-bold text-lg mb-2">Ready to Launch?</h3>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                Enter your business name above and let AI create your complete starter kit in seconds.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
