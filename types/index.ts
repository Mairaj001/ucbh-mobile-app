export type QuestionCategory = 
  | 'social' 
  | 'technical' 
  | 'outdoor' 
  | 'creative' 
  | 'cybersecurity' 
  | 'it_network' 
  | 'health' 
  | 'organizational' 
  | 'admin' 
  | 'trades';

export type JobOutlook = 'good' | 'fair' | 'poor';

export interface User {
  id: string;
  email: string;
  username: string;
  avatar_url?: string;
}


export interface AuthState {
  user: User | null;
  session: any | null;
  loading: boolean;
  error: string | null;
}

// Update the Question interface
export interface Question {
  id: number;
  question_text_en: string;
  question_text_fr: string;
  category: QuestionCategory;
  is_active: boolean;
  sort_order: number;
  image_url?: string; // Add this field
  created_at: string;
  updated_at: string;
  userAnswer?: boolean;
  hasBeenAnswered?: boolean;
}

// Update the Career interface
export interface Career {
  id: number;
  title_en: string;
  title_fr: string;
  description_en: string;
  description_fr: string;
  teer: number;
  responsibilities: string[];
  education_requirements: string[];
  job_outlook: JobOutlook;
  is_active: boolean;
  image_url?: string; // Add this field
  created_at: string;
  updated_at: string;
}