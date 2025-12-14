// User Progress Types
export interface UserProgress {
  user: {
    achievements: string[];
    totalQuizzes: number;
    totalCorrect: number;
    totalQuestions: number;
    accuracy: number;
  };
  progress: {
    completedQuizzes: number;
    totalCorrectAnswers: number;
    targetAccuracy: number;
  };
  quizHistory: QuizHistory[];
}

export interface QuizHistory {
  id: string;
  date: string;
  topic: string;
  score: number;
  total: number;
  timeSpent: number;
  percentage: number;
}

// Quiz Types
export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  category: string;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

// Timeline Types
export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'world' | 'vietnam';
  category: string;
  image?: string; // Optional: path to event image
}

// Flashcard Types
export interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: string;
}

// Achievement Types
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  dateUnlocked?: string;
}
