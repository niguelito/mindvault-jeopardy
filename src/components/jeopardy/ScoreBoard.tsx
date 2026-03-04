"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Trophy } from "lucide-react";

export function ScoreBoard({ score }: { score: number }) {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    setPulse(true);
    const timer = setTimeout(() => setPulse(false), 500);
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-secondary/30 rounded-2xl border border-primary/20 shadow-xl backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-1">
        <Trophy className="w-4 h-4 text-accent" />
        <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">Current Score</span>
      </div>
      <div 
        className={cn(
          "text-5xl font-bold transition-all duration-300",
          score >= 0 ? "text-accent" : "text-destructive",
          pulse && "scale-110 animate-bounce-light"
        )}
      >
        ${score.toLocaleString()}
      </div>
    </div>
  );
}