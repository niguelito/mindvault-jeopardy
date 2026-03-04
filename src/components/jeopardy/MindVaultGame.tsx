"use client";

import { useState, useEffect, useMemo } from "react";
import { JEOPARDY_DATA } from "@/lib/game-data";
import { Category, Question } from "@/types/game";
import { GameBoard } from "./GameBoard";
import { ScoreBoard } from "./ScoreBoard";
import { QuestionModal } from "./QuestionModal";
import { CustomCategoryManager } from "./CustomCategoryManager";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Play, RotateCcw, BrainCircuit, Settings2, Sparkles } from "lucide-react";

const STORAGE_KEY = "mindvault_custom_categories";
const SETTINGS_KEY = "mindvault_prioritize_custom";

// Helper to shuffle an array using Fisher-Yates
function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export function MindVaultGame() {
  const [gameStarted, setGameStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<string>>(new Set());
  const [activeQuestion, setActiveQuestion] = useState<{ category: Category; question: Question } | null>(null);
  const [showManager, setShowManager] = useState(false);
  const [customCategories, setCustomCategories] = useState<Category[]>([]);
  const [prioritizeCustom, setPrioritizeCustom] = useState(true);
  const [activeData, setActiveData] = useState<Category[]>([]);

  // Load state from local storage
  useEffect(() => {
    const savedCats = localStorage.getItem(STORAGE_KEY);
    if (savedCats) {
      try {
        setCustomCategories(JSON.parse(savedCats));
      } catch (e) {
        console.error("Failed to load custom categories", e);
      }
    }

    const savedSettings = localStorage.getItem(SETTINGS_KEY);
    if (savedSettings !== null) {
      setPrioritizeCustom(savedSettings === "true");
    }
  }, []);

  const handleUpdateCustomCategories = (newCategories: Category[]) => {
    setCustomCategories(newCategories);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newCategories));
  };

  const handleTogglePrioritize = (checked: boolean) => {
    setPrioritizeCustom(checked);
    localStorage.setItem(SETTINGS_KEY, String(checked));
  };

  const handleStartGame = () => {
    // Determine active categories for this session
    let selected: Category[] = [];
    
    const shuffledCustom = shuffleArray(customCategories);
    const shuffledDefault = shuffleArray(JEOPARDY_DATA);

    if (prioritizeCustom) {
      // Take as many custom as possible (up to 5)
      const customSlice = shuffledCustom.slice(0, 5);
      const remainingNeeded = 5 - customSlice.length;
      const defaultSlice = shuffledDefault.slice(0, remainingNeeded);
      
      // Merge and shuffle the final set so custom ones aren't always in the first columns
      selected = shuffleArray([...customSlice, ...defaultSlice]);
    } else {
      // Mix and match randomly from the entire pool
      const allPool = shuffleArray([...customCategories, ...JEOPARDY_DATA]);
      selected = allPool.slice(0, 5);
    }

    setActiveData(selected);
    setGameStarted(true);
    setShowManager(false);
  };

  const handleResetGame = () => {
    setScore(0);
    setAnsweredQuestions(new Set());
    setGameStarted(false);
    setActiveData([]);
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
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-8 animate-in fade-in duration-700 max-w-4xl mx-auto">
        <div className="space-y-4">
          <div className="inline-flex p-4 rounded-3xl bg-primary/10 border border-primary/20 mb-4">
            <BrainCircuit className="w-16 h-16 text-accent animate-pulse-accent" />
          </div>
          <h1 className="text-6xl font-black tracking-tight text-foreground sm:text-7xl">
            MindVault <span className="text-primary">Jeopardy</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-lg mx-auto">
            Test your knowledge with randomized categories or create your own custom challenge vault.
          </p>
        </div>

        {!showManager ? (
          <div className="flex flex-col items-center gap-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={handleStartGame} 
                className="h-16 px-12 rounded-2xl text-xl font-bold bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all hover:scale-105"
              >
                <Play className="w-6 h-6 mr-2 fill-current" />
                START GAME
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => setShowManager(true)} 
                className="h-16 px-8 rounded-2xl text-xl font-bold border-accent/20 text-accent hover:bg-accent/10 transition-all"
              >
                <Settings2 className="w-6 h-6 mr-2" />
                MANAGE VAULT
              </Button>
            </div>

            <div className="flex items-center space-x-3 bg-secondary/20 p-4 rounded-2xl border border-primary/10">
              <Sparkles className="w-5 h-5 text-accent" />
              <div className="flex items-center space-x-2">
                <Switch 
                  id="prioritize-mode" 
                  checked={prioritizeCustom} 
                  onCheckedChange={handleTogglePrioritize}
                />
                <Label htmlFor="prioritize-mode" className="text-sm font-bold uppercase tracking-wider cursor-pointer">
                  Prioritize Custom Vaults
                </Label>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full space-y-6">
            <CustomCategoryManager 
              existingCategories={customCategories} 
              onUpdate={handleUpdateCustomCategories} 
            />
            <Button variant="ghost" onClick={() => setShowManager(false)} className="text-muted-foreground">
              Return to Menu
            </Button>
          </div>
        )}
      </div>
    );
  }

  const isGameOver = answeredQuestions.size === activeData.length * 5;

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
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleResetGame} className="rounded-xl border-primary/20 hover:bg-primary/10">
            <RotateCcw className="w-4 h-4 mr-2" />
            Quit Game
          </Button>
        </div>
      </div>

      <GameBoard 
        data={activeData} 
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
