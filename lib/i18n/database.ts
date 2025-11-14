import { Database } from '@/types/supabase';
import { SupportedLanguage } from './index';

// Type definitions for bilingual database content
export type BilingualText = {
  text_en: string;
  text_fr: string;
};

export type BilingualQuestion = {
  id: number;
  question_text_en: string;
  question_text_fr: string;
  category: string;
  sort_order: number;
  is_active: boolean;
};

export type BilingualCareer = {
  id: number;
  title_en: string;
  title_fr: string;
  description_en: string;
  description_fr: string;
  teer: number;
  responsibilities: any;
  education_requirements: any;
  job_outlook: string;
  is_active: boolean;
};

export type LocalizedQuestion = {
  id: number;
  text: string;
  category: string;
  sort_order: number;
};

export type LocalizedCareer = {
  id: number;
  title: string;
  description: string;
  teer: number;
  responsibilities: string[];
  education_requirements: string[];
  job_outlook: string;
  is_active: boolean;
};

// Database localization utilities
export class DatabaseLocalization {
  /**
   * Get localized text from bilingual content
   */
  static getLocalizedText(
    content: BilingualText | null | undefined,
    language: SupportedLanguage
  ): string {
    if (!content) return '';
    
    return language === 'FR' ? content.text_fr : content.text_en;
  }

  /**
   * Localize a single question
   */
  static localizeQuestion(
    question: BilingualQuestion,
    language: SupportedLanguage
  ): LocalizedQuestion {
    return {
      id: question.id,
      text: language === 'FR' ? question.question_text_fr : question.question_text_en,
      category: question.category,
      sort_order: question.sort_order,
    };
  }

  /**
   * Localize multiple questions
   */
  static localizeQuestions(
    questions: BilingualQuestion[],
    language: SupportedLanguage
  ): LocalizedQuestion[] {
    return questions.map(question => this.localizeQuestion(question, language));
  }

  /**
   * Localize a single career
   */
  static localizeCareer(
    career: BilingualCareer,
    language: SupportedLanguage
  ): LocalizedCareer {
    // Handle JSON fields safely
    const responsibilities = Array.isArray(career.responsibilities) 
      ? career.responsibilities 
      : [];
    
    const education_requirements = Array.isArray(career.education_requirements)
      ? career.education_requirements
      : [];

    return {
      id: career.id,
      title: language === 'FR' ? career.title_fr : career.title_en,
      description: language === 'FR' ? career.description_fr : career.description_en,
      teer: career.teer,
      responsibilities,
      education_requirements,
      job_outlook: career.job_outlook,
      is_active: career.is_active,
    };
  }

  /**
   * Localize multiple careers
   */
  static localizeCareers(
    careers: BilingualCareer[],
    language: SupportedLanguage
  ): LocalizedCareer[] {
    return careers.map(career => this.localizeCareer(career, language));
  }

  /**
   * Get localized job outlook text
   */
  static getLocalizedOutlook(
    outlook: string,
    language: SupportedLanguage
  ): string {
    const outlookMap = {
      EN: {
        poor: 'Limited',
        fair: 'Fair',
        good: 'Good',
        very_good: 'Very Good',
        excellent: 'Excellent',
      },
      FR: {
        poor: 'Limitées',
        fair: 'Acceptables',
        good: 'Bonnes',
        very_good: 'Très bonnes',
        excellent: 'Excellentes',
      },
    };

    return outlookMap[language][outlook as keyof typeof outlookMap.EN] || outlook;
  }

  /**
   * Get localized TEER level description
   */
  static getLocalizedTeerLevel(
    teerLevel: number,
    language: SupportedLanguage
  ): string {
    const teerMap = {
      EN: {
        0: 'TEER 0 - Management occupations',
        1: 'TEER 1 - University degree level',
        2: 'TEER 2 - College diploma/apprenticeship (2-3 years)',
        3: 'TEER 3 - College diploma/apprenticeship (less than 2 years)',
        4: 'TEER 4 - High school diploma',
        5: 'TEER 5 - Short-term training',
      },
      FR: {
        0: 'PEER 0 - Professions de gestion',
        1: 'PEER 1 - Niveau diplôme universitaire',
        2: 'PEER 2 - Diplôme collégial/apprentissage (2-3 ans)',
        3: 'PEER 3 - Diplôme collégial/apprentissage (moins de 2 ans)',
        4: 'PEER 4 - Diplôme d\'études secondaires',
        5: 'PEER 5 - Formation de courte durée',
      },
    };

    return teerMap[language][teerLevel as keyof typeof teerMap.EN] || `TEER/PEER ${teerLevel}`;
  }

  /**
   * Get localized category name
   */
  static getLocalizedCategory(
    category: string,
    language: SupportedLanguage
  ): string {
    const categoryMap = {
      EN: {
        social: 'Social Interests',
        technical: 'Technical Skills',
        creative: 'Creative Pursuits',
        organizational: 'Organizational Abilities',
        outdoor: 'Outdoor Activities',
        health: 'Health & Care',
        admin: 'Administrative Tasks',
        it_network: 'IT & Networking',
        cybersecurity: 'Cybersecurity',
        trades: 'Trades & Crafts',
      },
      FR: {
        social: 'Intérêts sociaux',
        technical: 'Compétences techniques',
        creative: 'Poursuites créatives',
        organizational: 'Capacités organisationnelles',
        outdoor: 'Activités de plein air',
        health: 'Santé et soins',
        admin: 'Tâches administratives',
        it_network: 'TI et réseautage',
        cybersecurity: 'Cybersécurité',
        trades: 'Métiers et artisanat',
      },
    };

    return categoryMap[language][category as keyof typeof categoryMap.EN] || category;
  }
}

// Export type guards
export const isBilingualQuestion = (obj: any): obj is BilingualQuestion => {
  return obj && 
    typeof obj.id === 'number' &&
    typeof obj.question_text_en === 'string' &&
    typeof obj.question_text_fr === 'string';
};

export const isBilingualCareer = (obj: any): obj is BilingualCareer => {
  return obj &&
    typeof obj.id === 'number' &&
    typeof obj.title_en === 'string' &&
    typeof obj.title_fr === 'string' &&
    typeof obj.description_en === 'string' &&
    typeof obj.description_fr === 'string';
};
