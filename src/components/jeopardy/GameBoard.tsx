"use client";

import { Category, Question } from "@/types/game";
import { cn } from "@/lib/utils";

interface GameBoardProps {
  data: Category[];
  answeredIds: Set<string>;
  onSelect: (category: Category, question: Question) => void;
}

export function GameBoard({ data, answeredIds, onSelect }: GameBoardProps) {
  return (
    <div className="jeopardy-grid w-full max-w-6xl mx-auto pb-12">
      {data.map((category) => (
        <div key={category.id} className="flex flex-col gap-4">
          <div className="h-20 flex items-center justify-center text-center p-2 bg-primary/20 border-2 border-primary/40 rounded-xl shadow-lg backdrop-blur-sm">
            <h3 className="text-sm md:text-base font-bold tracking-wider text-accent drop-shadow-sm uppercase leading-tight">
              {category.title}
            </h3>
          </div>
          
          {category.questions.map((question) => {
            const isAnswered = answeredIds.has(question.id);
            return (
              <button
                key={question.id}
                disabled={isAnswered}
                onClick={() => onSelect(category, question)}
                className={cn(
                  "h-24 flex items-center justify-center rounded-xl border-2 font-black text-2xl md:text-3xl transition-all duration-300 shadow-md transform hover:scale-[1.02] active:scale-95 group relative overflow-hidden",
                  isAnswered
                    ? "bg-secondary/20 border-border/20 text-muted-foreground/30 cursor-not-allowed"
                    : "bg-secondary/40 border-primary/30 text-accent hover:bg-primary/30 hover:border-accent hover:shadow-accent/20 cursor-pointer"
                )}
              >
                {!isAnswered ? (
                  <>
                    <span className="relative z-10">${question.value}</span>
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </>
                ) : (
                  <div className="w-8 h-1 bg-muted-foreground/20 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}