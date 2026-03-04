"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Category, Question } from "@/types/game";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { evaluatePlayerAnswer } from "@/ai/flows/evaluate-player-answer";
import { Loader2, Send, CheckCircle2, XCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface QuestionModalProps {
  category: Category;
  question: Question;
  onResult: (isCorrect: boolean, value: number) => void;
  onClose: () => void;
}

export function QuestionModal({ category, question, onResult, onClose }: QuestionModalProps) {
  const [answer, setAnswer] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [result, setResult] = useState<{ isCorrect: boolean; reasoning: string } | null>(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  
  // Use a ref to keep track of the current answer to avoid stale closures in the timer
  const answerRef = useRef(answer);
  useEffect(() => {
    answerRef.current = answer;
  }, [answer]);

  const handleSubmit = useCallback(async (isTimeout = false) => {
    if (isEvaluating || result) return;
    
    setIsEvaluating(true);
    const submittedAnswer = isTimeout ? "" : answerRef.current;
    
    try {
      if (isTimeout || !submittedAnswer.trim()) {
        const timeoutResult = { 
          isCorrect: false, 
          reasoning: isTimeout ? "Time ran out!" : "No answer provided." 
        };
        setResult(timeoutResult);
        setTimeout(() => onResult(false, question.value), 3000);
      } else {
        const evaluation = await evaluatePlayerAnswer({
          playerAnswer: submittedAnswer,
          correctAnswer: question.answer,
        });
        setResult(evaluation);
        setTimeout(() => onResult(evaluation.isCorrect, question.value), 3500);
      }
    } catch (error) {
      console.error("Evaluation failed", error);
      toast({
        variant: "destructive",
        title: "Evaluation Error",
        description: "Something went wrong while checking your answer. Please try again.",
      });
      setIsEvaluating(false);
    }
  }, [isEvaluating, result, question.value, question.answer, onResult, toast]);

  useEffect(() => {
    inputRef.current?.focus();
    
    if (result) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit(true); // Auto-fail on timeout
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [result, handleSubmit]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md animate-in fade-in zoom-in duration-300">
      <div className="w-full max-w-2xl bg-card border-2 border-primary/30 rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-primary px-8 py-4 flex justify-between items-center">
          <span className="font-bold tracking-widest text-primary-foreground uppercase">{category.title}</span>
          <span className="bg-background/20 px-3 py-1 rounded-full text-sm font-bold text-accent">${question.value}</span>
        </div>

        <div className="p-10 flex flex-col items-center text-center space-y-8">
          <div className="w-full space-y-2">
            <div className="flex justify-between items-center text-xs font-medium text-muted-foreground uppercase tracking-widest mb-1">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3"/> Timer</span>
              <span>{timeLeft}s</span>
            </div>
            <Progress value={(timeLeft / 15) * 100} className="h-1.5 bg-secondary" />
          </div>

          <h2 className="text-3xl font-headline font-semibold leading-tight text-foreground">
            {question.question}
          </h2>

          {!result ? (
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
              className="w-full space-y-4"
            >
              <div className="relative">
                <Input
                  ref={inputRef}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Type your answer..."
                  className="h-16 text-xl px-6 rounded-2xl bg-secondary/50 border-primary/20 focus:border-accent focus:ring-accent/20 transition-all text-center"
                  disabled={isEvaluating}
                />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                className="w-full h-14 rounded-2xl font-bold text-lg bg-primary hover:bg-primary/90 transition-all"
                disabled={isEvaluating}
              >
                {isEvaluating ? (
                  <Loader2 className="w-6 h-6 animate-spin mr-2" />
                ) : (
                  <Send className="w-5 h-5 mr-2" />
                )}
                SUBMIT ANSWER
              </Button>
            </form>
          ) : (
            <div className={cn(
              "w-full p-6 rounded-2xl border-2 flex flex-col items-center animate-in slide-in-from-bottom-4 duration-500",
              result.isCorrect ? "bg-green-500/10 border-green-500/30 text-green-400" : "bg-destructive/10 border-destructive/30 text-destructive"
            )}>
              {result.isCorrect ? (
                <CheckCircle2 className="w-12 h-12 mb-4 animate-bounce-light" />
              ) : (
                <XCircle className="w-12 h-12 mb-4" />
              )}
              <h3 className="text-2xl font-bold mb-2">
                {result.isCorrect ? "CORRECT!" : "INCORRECT"}
              </h3>
              <p className="text-foreground/80 mb-4">{result.reasoning}</p>
              <div className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
                Correct Answer: <span className="text-accent">{question.answer}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
