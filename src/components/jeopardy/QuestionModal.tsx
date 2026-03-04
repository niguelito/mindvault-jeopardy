"use client";

import { useState, useEffect, useCallback } from "react";
import { Category, Question } from "@/types/game";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Clock, Eye, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuestionModalProps {
  category: Category;
  question: Question;
  onResult: (isCorrect: boolean, value: number) => void;
  onClose: () => void;
}

export function QuestionModal({ category, question, onResult, onClose }: QuestionModalProps) {
  const [isRevealed, setIsRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isDone, setIsDone] = useState(false);

  const handleTimeout = useCallback(() => {
    if (isDone) return;
    setIsRevealed(true);
    setIsDone(true);
    // Auto-fail on timeout after a brief delay so they see the answer
    setTimeout(() => onResult(false, question.value), 2000);
  }, [isDone, question.value, onResult]);

  useEffect(() => {
    if (isRevealed || isDone) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRevealed, isDone, handleTimeout]);

  const handleJudge = (isCorrect: boolean) => {
    if (isDone) return;
    setIsDone(true);
    onResult(isCorrect, question.value);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md animate-in fade-in zoom-in duration-300">
      <div className="w-full max-w-2xl bg-card border-2 border-primary/30 rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-primary px-8 py-4 flex justify-between items-center">
          <span className="font-bold tracking-widest text-primary-foreground uppercase">{category.title}</span>
          <span className="bg-background/20 px-3 py-1 rounded-full text-sm font-bold text-accent">${question.value}</span>
        </div>

        <div className="p-10 flex flex-col items-center text-center space-y-8">
          {/* Timer */}
          <div className="w-full space-y-2">
            <div className="flex justify-between items-center text-xs font-medium text-muted-foreground uppercase tracking-widest mb-1">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3"/> {isRevealed ? "Judge your answer" : "Time to think"}
              </span>
              <span>{timeLeft}s</span>
            </div>
            <Progress 
              value={(timeLeft / 15) * 100} 
              className={cn(
                "h-1.5 bg-secondary transition-all",
                timeLeft < 5 && !isRevealed ? "bg-destructive/20 [&>div]:bg-destructive" : ""
              )} 
            />
          </div>

          {/* Question Text */}
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground font-bold uppercase tracking-[0.2em]">The Clue</p>
            <h2 className="text-3xl font-headline font-semibold leading-tight text-foreground">
              {question.question}
            </h2>
          </div>

          {!isRevealed ? (
            <div className="w-full pt-4">
              <Button 
                onClick={() => setIsRevealed(true)}
                size="lg" 
                className="w-full h-20 rounded-2xl font-black text-xl bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95"
              >
                <Eye className="w-6 h-6 mr-3" />
                REVEAL ANSWER
              </Button>
              <p className="mt-4 text-xs text-muted-foreground animate-pulse">
                Click reveal once you have your answer ready
              </p>
            </div>
          ) : (
            <div className="w-full space-y-8 animate-in slide-in-from-bottom-4 duration-500">
              {/* Answer Reveal Section */}
              <div className="p-8 rounded-2xl bg-accent/5 border-2 border-accent/20 space-y-2">
                <p className="text-xs text-accent font-bold uppercase tracking-widest">Correct Answer</p>
                <p className="text-2xl font-bold text-foreground italic">"{question.answer}"</p>
              </div>

              {/* Self Judging Buttons */}
              {!isDone ? (
                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    variant="outline"
                    onClick={() => handleJudge(true)}
                    className="h-20 rounded-2xl border-green-500/30 bg-green-500/5 hover:bg-green-500/20 text-green-400 font-bold text-lg group transition-all"
                  >
                    <CheckCircle2 className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" />
                    I GOT IT!
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => handleJudge(false)}
                    className="h-20 rounded-2xl border-destructive/30 bg-destructive/5 hover:bg-destructive/20 text-destructive font-bold text-lg group transition-all"
                  >
                    <XCircle className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" />
                    I MISSED IT
                  </Button>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2 text-muted-foreground animate-pulse">
                  <AlertCircle className="w-4 h-4" />
                  <span>Recording result...</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
