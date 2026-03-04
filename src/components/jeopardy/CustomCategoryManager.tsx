"use client";

import { useState } from "react";
import { Category, Question } from "@/types/game";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Download, Upload, Trash2, Save, X } from "lucide-react";
import { downloadJson } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface CustomCategoryManagerProps {
  onUpdate: (categories: Category[]) => void;
  existingCategories: Category[];
}

export function CustomCategoryManager({ onUpdate, existingCategories }: CustomCategoryManagerProps) {
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [newCategoryTitle, setNewCategoryTitle] = useState("");
  const [questions, setQuestions] = useState<Partial<Question>[]>([
    { value: 200, question: "", answer: "" },
    { value: 400, question: "", answer: "" },
    { value: 600, question: "", answer: "" },
    { value: 800, question: "", answer: "" },
    { value: 1000, question: "", answer: "" },
  ]);

  const handleSave = () => {
    if (!newCategoryTitle.trim()) {
      toast({ variant: "destructive", title: "Missing Title", description: "Please enter a category title." });
      return;
    }

    const isComplete = questions.every(q => q.question?.trim() && q.answer?.trim());
    if (!isComplete) {
      toast({ variant: "destructive", title: "Incomplete Questions", description: "All 5 questions and answers must be filled out." });
      return;
    }

    const newId = `custom_${Date.now()}`;
    const newCategory: Category = {
      id: newId,
      title: newCategoryTitle.toUpperCase(),
      questions: questions.map((q, idx) => ({
        ...q,
        id: `${newId}_q${idx}`,
        isAnswered: false,
      })) as Question[],
    };

    const updated = [...existingCategories, newCategory];
    onUpdate(updated);
    setIsAdding(false);
    setNewCategoryTitle("");
    setQuestions([
      { value: 200, question: "", answer: "" },
      { value: 400, question: "", answer: "" },
      { value: 600, question: "", answer: "" },
      { value: 800, question: "", answer: "" },
      { value: 1000, question: "", answer: "" },
    ]);
    toast({ title: "Category Saved", description: "Your custom category has been added to the board." });
  };

  const handleExport = () => {
    downloadJson(existingCategories, "my-jeopardy-categories.json");
    toast({ title: "Exported", description: "Categories downloaded as JSON." });
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (Array.isArray(imported)) {
          onUpdate(imported);
          toast({ title: "Imported Successfully", description: `${imported.length} categories loaded.` });
        }
      } catch (err) {
        toast({ variant: "destructive", title: "Import Failed", description: "Invalid JSON file format." });
      }
    };
    reader.readAsText(file);
  };

  const handleDelete = (id: string) => {
    const updated = existingCategories.filter(c => c.id !== id);
    onUpdate(updated);
    toast({ title: "Category Removed" });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-6 bg-card rounded-3xl border-2 border-primary/20 shadow-2xl">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <h2 className="text-2xl font-black text-accent uppercase tracking-tighter">Vault Management</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setIsAdding(!isAdding)} className="rounded-xl border-accent/30 text-accent hover:bg-accent/10">
            {isAdding ? <X className="w-4 h-4 mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
            {isAdding ? "Cancel" : "Create Category"}
          </Button>
          <Button variant="outline" size="sm" onClick={handleExport} className="rounded-xl border-primary/30">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <div className="relative">
            <input type="file" accept=".json" onChange={handleImport} className="absolute inset-0 opacity-0 cursor-pointer" />
            <Button variant="outline" size="sm" className="rounded-xl border-primary/30">
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
          </div>
        </div>
      </div>

      {isAdding && (
        <Card className="border-accent/40 bg-accent/5">
          <CardHeader>
            <CardTitle className="text-lg">New Custom Category</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Category Title</Label>
              <Input 
                placeholder="e.g., 90S CARTOONS" 
                value={newCategoryTitle}
                onChange={(e) => setNewCategoryTitle(e.target.value)}
                className="bg-background/50 uppercase font-bold"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {questions.map((q, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-background/40 border border-primary/10 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-primary">${q.value} CLUE</span>
                  </div>
                  <div className="space-y-2">
                    <Input 
                      placeholder="The Clue..." 
                      value={q.question}
                      onChange={(e) => {
                        const newQs = [...questions];
                        newQs[idx].question = e.target.value;
                        setQuestions(newQs);
                      }}
                    />
                    <Input 
                      placeholder="The Answer..." 
                      value={q.answer}
                      onChange={(e) => {
                        const newQs = [...questions];
                        newQs[idx].answer = e.target.value;
                        setQuestions(newQs);
                      }}
                      className="border-accent/20"
                    />
                  </div>
                </div>
              ))}
            </div>

            <Button onClick={handleSave} className="w-full h-12 rounded-xl bg-accent text-accent-foreground font-bold hover:bg-accent/90">
              <Save className="w-4 h-4 mr-2" />
              SAVE CATEGORY TO VAULT
            </Button>
          </CardContent>
        </Card>
      )}

      {existingCategories.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Saved Custom Categories</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {existingCategories.map((cat) => (
              <div key={cat.id} className="flex items-center justify-between p-3 rounded-xl bg-secondary/20 border border-border/50 group">
                <span className="font-bold text-sm truncate pr-2 uppercase">{cat.title}</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => handleDelete(cat.id)}
                  className="h-8 w-8 text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
