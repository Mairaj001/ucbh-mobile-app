import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/services/supabase';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export interface Career {
  id: number;
  title_en: string;
  title_fr: string;
  description_en: string;
  description_fr: string;
  teer: number;
  responsibilities: string[];
  education_requirements: string[];
  job_outlook: 'poor' | 'fair' | 'good' | 'very_good' | 'excellent' | null;
  is_active: boolean;
}

export interface DiscoverFilters {
  search: string;
  teerLevels: number[];
  outlookLevels: string[];
  sortBy: 'relevance' | 'teer' | 'title';
  sortOrder: 'asc' | 'desc';
}

export interface UseDiscoverCareersReturn {
  careers: Career[];
  loading: boolean;
  error: string | null;
  filters: DiscoverFilters;
  setFilters: (filters: Partial<DiscoverFilters>) => void;
  hasMore: boolean;
  loadMore: () => void;
  refresh: () => void;
}

const ITEMS_PER_PAGE = 20;

export function useDiscoverCareers(): UseDiscoverCareersReturn {
  const { language } = useLanguage();
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  
  const [filters, setFiltersState] = useState<DiscoverFilters>({
    search: '',
    teerLevels: [],
    outlookLevels: [],
    sortBy: 'relevance',
    sortOrder: 'desc',
  });

  const setFilters = useCallback((newFilters: Partial<DiscoverFilters>) => {
    setFiltersState(prev => ({ ...prev, ...newFilters }));
    setCurrentPage(0); // Reset pagination when filters change
  }, []);

  const fetchCareers = useCallback(async (page: number = 0, append: boolean = false) => {
    try {
      setLoading(true);
      setError(null);

      let query = supabase
        .from('careers')
        .select('*')
        .eq('is_active', true);

      // Apply search filter
      if (filters.search.trim()) {
        const searchTerm = filters.search.trim();
        query = query.or(`title_en.ilike.%${searchTerm}%,title_fr.ilike.%${searchTerm}%,description_en.ilike.%${searchTerm}%,description_fr.ilike.%${searchTerm}%`);
      }

      // Apply TEER level filters
      if (filters.teerLevels.length > 0) {
        query = query.in('teer', filters.teerLevels);
      }

      // Apply outlook filters
      if (filters.outlookLevels.length > 0) {
        query = query.in('job_outlook', filters.outlookLevels);
      }

      // Apply sorting
      switch (filters.sortBy) {
        case 'teer':
          query = query.order('teer', { ascending: filters.sortOrder === 'asc' });
          break;
        case 'title':
          const titleField = language === 'fr' ? 'title_fr' : 'title_en';
          query = query.order(titleField, { ascending: filters.sortOrder === 'asc' });
          break;
        case 'relevance':
        default:
          // Default sorting by ID (most recent first)
          query = query.order('id', { ascending: false });
          break;
      }

      // Apply pagination
      const from = page * ITEMS_PER_PAGE;
      const to = from + ITEMS_PER_PAGE - 1;
      query = query.range(from, to);

      const { data, error: fetchError } = await query;

      if (fetchError) {
        throw fetchError;
      }

      if (data) {
        if (append) {
          setCareers(prev => [...prev, ...data]);
        } else {
          setCareers(data);
        }
        
        setHasMore(data.length === ITEMS_PER_PAGE);
        setCurrentPage(page);
      }
    } catch (err) {
      console.error('Error fetching careers:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch careers');
    } finally {
      setLoading(false);
    }
  }, [filters, language]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      fetchCareers(currentPage + 1, true);
    }
  }, [loading, hasMore, currentPage, fetchCareers]);

  const refresh = useCallback(() => {
    setCurrentPage(0);
    fetchCareers(0, false);
  }, [fetchCareers]);

  // Fetch careers when filters change
  useEffect(() => {
    fetchCareers(0, false);
  }, [fetchCareers]);

  return {
    careers,
    loading,
    error,
    filters,
    setFilters,
    hasMore,
    loadMore,
    refresh,
  };
}
