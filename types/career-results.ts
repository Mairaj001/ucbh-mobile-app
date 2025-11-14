// Career Results & Recommendation Types

export interface CareerScore {
  career_id: number;
  total_score: number;
  teer: number;
  title_en: string;
  title_fr: string;
}

export interface CareerRecommendation {
  id: number;
  title_en: string;
  title_fr: string;
  description_en: string;
  description_fr: string;
  teer: number;
  responsibilities: string[];
  education_requirements: string[];
  job_outlook: string | null;
  score: number;
  rank: number;
  match_percentage: number;
  is_saved?: boolean;
  image_url?: string;
}

export interface EducationPathway {
  id: number;
  career_id: number;
  program_name: string;
  institution_name: string;
  location?: string;
  duration?: string;
  link?: string;
}

export interface CareerDetail extends CareerRecommendation {
  education_pathways: EducationPathway[];
  similar_careers: CareerRecommendation[];
}

export interface QuestionnaireResults {
  user_id: string;
  total_questions: number;
  answered_questions: number;
  completion_percentage: number;
  top_recommendations: CareerRecommendation[];
  all_matches: CareerRecommendation[];
  strongest_categories: CategoryScore[];
  generated_at: Date;
}

export interface CategoryScore {
  category: string;
  score: number;
  percentage: number;
  questions_answered: number;
  total_questions: number;
}

export interface ResultsStats {
  total_careers_matched: number;
  top_score: number;
  average_score: number;
  teer_distribution: Record<number, number>;
}

// TEER Level Information
export interface TeerInfo {
  level: number;
  title_en: string;
  title_fr: string;
  description_en: string;
  description_fr: string;
  education_typical: string;
  examples: string[];
}

export const TEER_LEVELS: Record<number, TeerInfo> = {
  0: {
    level: 0,
    title_en: "Management",
    title_fr: "Gestion",
    description_en: "Management occupations",
    description_fr: "Professions de la gestion",
    education_typical: "University degree",
    examples: ["Senior managers", "Government managers", "Corporate managers"]
  },
  1: {
    level: 1,
    title_en: "Professional",
    title_fr: "Professionnel",
    description_en: "Professional occupations requiring university education",
    description_fr: "Professions exigeant une formation universitaire",
    education_typical: "University degree",
    examples: ["Engineers", "Doctors", "Lawyers", "Teachers"]
  },
  2: {
    level: 2,
    title_en: "Technical",
    title_fr: "Technique",
    description_en: "Technical occupations requiring college or apprenticeship",
    description_fr: "Professions techniques exigeant des études collégiales ou un apprentissage",
    education_typical: "College diploma or apprenticeship",
    examples: ["Technicians", "Skilled trades", "Community workers"]
  },
  3: {
    level: 3,
    title_en: "Intermediate",
    title_fr: "Intermédiaire",
    description_en: "Intermediate occupations requiring high school and job-specific training",
    description_fr: "Professions intermédiaires exigeant des études secondaires et une formation spécialisée",
    education_typical: "High school + training",
    examples: ["Administrative assistants", "Retail supervisors", "Emergency responders"]
  },
  4: {
    level: 4,
    title_en: "Assistive",
    title_fr: "Assistanat",
    description_en: "Assistive occupations requiring high school or short-term training",
    description_fr: "Professions d'assistance exigeant des études secondaires ou une formation de courte durée",
    education_typical: "High school or short training",
    examples: ["Clerical workers", "Retail workers", "Service workers"]
  },
  5: {
    level: 5,
    title_en: "Laborer",
    title_fr: "Manoeuvre",
    description_en: "Laborer occupations requiring short work demonstration or on-the-job training",
    description_fr: "Professions de manoeuvre exigeant une courte démonstration de travail ou une formation en cours d'emploi",
    education_typical: "On-the-job training",
    examples: ["Laborers", "Food service workers", "Cleaners"]
  }
};
