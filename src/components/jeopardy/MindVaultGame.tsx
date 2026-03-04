"use client";

import { useState } from "react";
import { JEOPARDY_DATA } from "@/lib/game-data";
import { Category, Question } from "@/types/game";
import { GameBoard } from "./GameBoard";
import { ScoreBoard } from "./ScoreBoard";
import { QuestionModal } from "./QuestionModal";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw, BrainCircuit } from "lucide-react";

export function MindVaultGame() {
  const [gameStarted, setGameStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<string>>(new Set());
  const [activeQuestion, setActiveQuestion] = useState<{ category: Category; question: Question } | null>(null);

  const handleStartGame = () => {
    setGameStarted(true);
  };

  const handleResetGame = () => {
    setScore(0);
    setAnsweredQuestions(new Set());
    setGameStarted(false);
  };

  const handleSelectQuestion = (category: Category, question: Question) => {
    setActiveQuestion({ category, question });
  };

  const handleQuestionResult = (isCorrect: boolean, value: number) => {
    if (activeQuestion) {
      setAnsweredQuestions((prev) => new Set(prev).add(activeQuestion.question.id));
      setScore((prev) => (isCorrect ? prev + value : prev - value));
      setActiveQuestion(null);
    }
  };

  if (!gameStarted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-8 animate-in fade-in duration-700">
        <div className="space-y-4">
          <div className="inline-flex p-4 rounded-3xl bg-primary/10 border border-primary/20 mb-4">
            <BrainCircuit className="w-16 h-16 text-accent animate-pulse-accent" />
          </div>
          <h1 className="text-6xl font-black tracking-tight text-foreground sm:text-7xl">
            MindVault <span className="text-primary">Jeopardy</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-lg mx-auto">
            Test your knowledge across diverse categories. 
            AI-powered judging recognizes synonyms and phrasing variations.
          </p>
        </div>
        <Button 
          size="lg" 
          onClick={handleStartGame} 
          className="h-16 px-12 rounded-2xl text-xl font-bold bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all hover:scale-105"
        >
          <Play className="w-6 h-6 mr-2 fill-current" />
          START GAME
        </Button>
      </div>
    );
  }

  const isGameOver = answeredQuestions.size === JEOPARDY_DATA.length * 5;

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 px-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary rounded-xl">
            <BrainCircuit className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">MindVault</h2>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-widest">Knowledge Arena</p>
          </div>
        </div>
        
        <ScoreBoard score={score} />
        
        <Button variant="outline" size="sm" onClick={handleResetGame} className="rounded-xl border-primary/20 hover:bg-primary/10">
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset Game
        </Button>
      </div>

      <GameBoard 
        data={JEOPARDY_DATA} 
        answeredIds={answeredQuestions} 
        onSelect={handleSelectQuestion} 
      />

      {activeQuestion && (
        <QuestionModal 
          category={activeQuestion.category} 
          question={activeQuestion.question} 
          onResult={handleQuestionResult}
          onClose={() => setActiveQuestion(null)}
        />
      )}

      {isGameOver && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-xl animate-in zoom-in duration-500">
          <div className="text-center space-y-8 p-12 rounded-3xl border-2 border-primary/30 shadow-2xl bg-card max-w-lg">
            <h2 className="text-5xl font-black text-accent">FINISH LINE!</h2>
            <div className="space-y-2">
              <p className="text-lg text-muted-foreground uppercase tracking-widest font-bold">Your Final Score</p>
              <div className="text-7xl font-black text-foreground">${score.toLocaleString()}</div>
            </div>
            <Button size="lg" onClick={handleResetGame} className="h-16 px-12 rounded-2xl text-xl font-bold w-full bg-primary">
              PLAY AGAIN
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}