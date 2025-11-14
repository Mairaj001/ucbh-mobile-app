import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { supabase } from '@/services/supabase';
import { useCallback, useEffect, useState } from 'react';
import { useRealtimeTable } from './useRealtimeManager';

interface Career {
  id: number;
  title_en: string;
  title_fr: string;
  description_en: string;
  description_fr: string;
  teer: number;
  responsibilities: any[];
  education_requirements: any[];
  job_outlook: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

interface CareerFilters {
  teerLevel?: number;
  isActive?: boolean;
  searchTerm?: string;
}

export const useCareerData = (filters: CareerFilters = {}) => {
  const { language } = useLanguage();
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch careers with filters
  const fetchCareers = useCallback(async (): Promise<Career[]> => {
    try {
      let query = supabase
        .from('careers')
        .select('*')
        .eq('is_active', filters.isActive ?? true)
        .order('title_en', { ascending: true });

      if (filters.teerLevel !== undefined) {
        query = query.eq('teer', filters.teerLevel);
      }

      if (filters.searchTerm) {
        const searchPattern = `%${filters.searchTerm}%`;
        query = query.or(
          `title_en.ilike.${searchPattern},title_fr.ilike.${searchPattern},description_en.ilike.${searchPattern},description_fr.ilike.${searchPattern}`
        );
      }

      const { data, error } = await query;

      if (error) throw error;
      return data as Career[];
    } catch (err: any) {
      console.error('Error fetching careers:', err);
      throw err;
    }
  }, [filters.teerLevel, filters.isActive, filters.searchTerm]);

  // Load career data
  const loadCareers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const careerData = await fetchCareers();
      setCareers(careerData);
    } catch (err: any) {
      setError(err.message || 'Failed to load careers');
    } finally {
      setLoading(false);
    }
  }, [fetchCareers]);

  // Get localized career title
  const getCareerTitle = useCallback((career: Career): string => {
    return language === 'FR' ? career.title_fr : career.title_en;
  }, [language]);

  // Get localized career description
  const getCareerDescription = useCallback((career: Career): string => {
    return language === 'FR' ? career.description_fr : career.description_en;
  }, [language]);

  // Get careers by TEER level
  const getCareersByTeer = useCallback(() => {
    const grouped: Record<number, Career[]> = {};
    careers.forEach(career => {
      if (!grouped[career.teer]) {
        grouped[career.teer] = [];
      }
      grouped[career.teer].push(career);
    });
    return grouped;
  }, [careers]);

  // Load data on mount and when filters change
  useEffect(() => {
    loadCareers();
  }, [loadCareers]);

  // 🔥 REALTIME: Live career updates (content management)
  useRealtimeTable('careers', useCallback(async (payload) => {
    // console.log('🔥 Realtime careers update:', payload);
    
    const { eventType, new: newRecord, old: oldRecord } = payload;
    
    if (eventType === 'INSERT' && newRecord) {
      const newCareer = newRecord as Career;
      // Add new career if it matches current filters
      if ((filters.isActive === undefined || newCareer.is_active === filters.isActive) &&
          (filters.teerLevel === undefined || newCareer.teer === filters.teerLevel)) {
        setCareers(prev => [...prev, newCareer].sort((a, b) => a.title_en.localeCompare(b.title_en)));
        // console.log('✅ New career added via realtime');
      }
    } else if (eventType === 'UPDATE' && newRecord) {
      const updatedCareer = newRecord as Career;
      setCareers(prev => 
        prev.map(career => 
          career.id === updatedCareer.id ? updatedCareer : career
        ).sort((a, b) => a.title_en.localeCompare(b.title_en))
      );
      // console.log('✅ Career updated via realtime');
    } else if (eventType === 'DELETE' && oldRecord) {
      const deletedCareer = oldRecord as Career;
      setCareers(prev => prev.filter(career => career.id !== deletedCareer.id));
      // console.log('✅ Career deleted via realtime');
    }
  }, [filters.isActive, filters.teerLevel]), {
    enabled: true, // Always listen for career updates
  });

  return {
    careers,
    loading,
    error,
    getCareerTitle,
    getCareerDescription,
    getCareersByTeer,
    refresh: loadCareers,
  };
};
