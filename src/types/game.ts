export interface Question {
  id: string;
  value: number;
  question: string;
  answer: string;
  isAnswered: boolean;
}

export interface Category {
  id: string;
  title: string;
  questions: Question[];
}

export interface GameState {
  score: number;
  activeQuestion: { categoryId: string; questionId: string } | null;
  answeredQuestions: Set<string>; // question.id
}