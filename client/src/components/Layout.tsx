import { BottomNav } from "./BottomNav";
import { Mic } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground pb-24 font-sans selection:bg-primary selection:text-primary-foreground">
      <main className="max-w-md mx-auto min-h-screen relative overflow-hidden shadow-2xl shadow-black/50 pb-20">
        {children}
      </main>
      
      {/* Voice AI Button - Floating Action Button style */}
      <div className="fixed bottom-20 right-4 z-50 max-w-md mx-auto left-0 right-0 pointer-events-none flex justify-end px-4">
        <Button 
          size="icon" 
          className="h-14 w-14 rounded-full bg-gradient-to-r from-primary to-yellow-400 text-black shadow-lg hover:shadow-xl hover:scale-105 transition-all pointer-events-auto border-4 border-background/50"
        >
          <Mic className="w-6 h-6" />
        </Button>
      </div>

      <div className="max-w-md mx-auto relative">
        <BottomNav />
      </div>
    </div>
  );
}
