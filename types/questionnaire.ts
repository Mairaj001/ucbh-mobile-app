// Types for the questionnaire system

export type QuestionCategory = 
  | 'social'
  | 'technical' 
  | 'creative'
  | 'organizational'
  | 'outdoor'
  | 'health'
  | 'admin'
  | 'it_network'
  | 'cybersecurity'
  | 'trades';

export interface Question {
  id: number;
  question_text_en: string;
  question_text_fr: string;
  category: QuestionCategory;
  is_active: boolean;
  sort_order: number;
  image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface QuestionnaireResponse {
  id: string;
  user_id: string;
  question_id: number;
  answer: boolean;
  created_at: string;
  updated_at: string;
}

export interface QuestionnaireSession {
  userId: string;
  currentQuestionIndex: number;
  totalQuestions: number;
  answers: Map<number, boolean>;
  startedAt: Date;
  lastAnsweredAt: Date | null;
  isCompleted: boolean;
  categoryProgress: Record<QuestionCategory, {
    answered: number;
    total: number;
  }>;
}

export interface QuestionnaireProgress {
  currentQuestion: number;
  totalQuestions: number;
  percentage: number;
  currentCategory: QuestionCategory;
  questionsInCategory: number;
  categoryProgress: number;
  estimatedTimeRemaining: number; // in minutes
}

export interface QuestionWithAnswer extends Question {
  userAnswer?: boolean;
  hasBeenAnswered: boolean;
}

export interface CategoryInfo {
  key: QuestionCategory;
  nameKey: string;
  description: string;
  icon: string;
  color: string;
  questionCount: number;
}

// Navigation and flow control
export interface QuestionnaireNavigation {
  canGoBack: boolean;
  canGoForward: boolean;
  canSkip: boolean;
  isFirstQuestion: boolean;
  isLastQuestion: boolean;
  nextQuestionId: number | null;
  previousQuestionId: number | null;
}

// Results and completion
export interface QuestionnaireCompletion {
  completedAt: Date;
  totalTimeSpent: number; // in minutes
  answeredQuestions: number;
  skippedQuestions: number;
  categoryBreakdown: Record<QuestionCategory, {
    answered: number;
    total: number;
    percentage: number;
  }>;
  readyForMatching: boolean;
}

// API response types
export interface QuestionsResponse {
  questions: Question[];
  totalCount: number;
  categories: CategoryInfo[];
}

export interface SaveResponsePayload {
  questionId: number;
  answer: boolean;
  userId: string;
}

export interface QuestionnaireState {
  // Data
  questions: Question[];
  responses: Map<number, boolean>;
  currentQuestionIndex: number;
  
  // UI State
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  
  // Session
  session: QuestionnaireSession | null;
  progress: QuestionnaireProgress | null;
  navigation: QuestionnaireNavigation;
  
  // Computed
  currentQuestion: QuestionWithAnswer | null;
  isCompleted: boolean;
  canProceed: boolean;
}
