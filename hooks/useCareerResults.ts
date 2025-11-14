// Hook for managing career results and recommendations

import useAuthStore from '@/features/auth/auth';
import {
    calculateCareerRecommendations,
    getCachedCareerRecommendations,
    getCareerDetail
} from '@/lib/career-matching';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { supabase } from '@/services/supabase';
import type {
    CareerDetail,
    CareerRecommendation,
    QuestionnaireResults
} from '@/types/career-results';
import { useCallback, useEffect, useState } from 'react';

export const useCareerResults = () => {
  const { user } = useAuthStore();
  const { language } = useLanguage();
  const [results, setResults] = useState<QuestionnaireResults | null>(null);
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [calculating, setCalculating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load cached recommendations on mount
  const loadCachedResults = useCallback(async () => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      console.log('📋 Loading cached career results...');
      const cached = await getCachedCareerRecommendations(
        user.id, 
        language === 'FR' ? 'FR' : 'EN'
      );

      if (cached && cached.length > 0) {
        // Apply 30% threshold to cached results
        const filtered = cached.filter((rec) => (rec.match_percentage || 0) >= 30);
        setRecommendations(filtered);
        console.log('✅ Loaded', cached.length, 'cached recommendations');
      } else {
        console.log('📝 No cached results found');
      }
    } catch (err: any) {
      console.error('❌ Error loading cached results:', err);
      setError(err.message || 'Failed to load results');
    } finally {
      setLoading(false);
    }
  }, [user?.id, language]);

  // Calculate fresh recommendations
  const calculateResults = useCallback(async (forceRecalculate = false) => {
    if (!user?.id) return null;

    try {
      setCalculating(true);
      setError(null);

      console.log('🎯 Calculating career recommendations...');
      const freshResults = await calculateCareerRecommendations(
        user.id,
        language === 'FR' ? 'FR' : 'EN'
      );

      setResults(freshResults);
      // Apply 30% threshold to fresh results
      const filtered = freshResults.all_matches.filter((rec) => (rec.match_percentage || 0) >= 30);
      setRecommendations(filtered);
      
      console.log('✅ Career recommendations calculated:', {
        totalMatches: freshResults.all_matches.length,
        topMatches: freshResults.top_recommendations.length,
        completion: freshResults.completion_percentage
      });

      return freshResults;
    } catch (err: any) {
      console.error('❌ Error calculating results:', err);
      setError(err.message || 'Failed to calculate recommendations');
      return null;
    } finally {
      setCalculating(false);
    }
  }, [user?.id, language]);

  // Check if user has completed enough questions for meaningful results
  const hasMinimumResponses = useCallback(async (): Promise<boolean> => {
    if (!user?.id) return false;

    try {
      const { data: responses } = await supabase
        .from('responses')
        .select('id')
        .eq('user_id', user.id);

      const { count: totalQuestions } = await supabase
        .from('questionnaire')
        .select('*', { count: 'exact', head: true })
        .eq('is_active', true);

      const answeredCount = responses?.length || 0;
      const total = totalQuestions || 0;
      const completionRate = total > 0 ? (answeredCount / total) : 0;

      // Require at least 30% completion for meaningful results
      return completionRate >= 0.3 && answeredCount >= 5;
    } catch (error) {
      console.error('Error checking response count:', error);
      return false;
    }
  }, [user?.id]);

  // Load data on mount and when dependencies change
  useEffect(() => {
    loadCachedResults();
  }, [loadCachedResults]);

  // Auto-calculate if user has enough responses but no cached results
  useEffect(() => {
    const autoCalculateIfNeeded = async () => {
      if (loading || calculating || recommendations.length > 0) return;

      const hasEnoughResponses = await hasMinimumResponses();
      if (hasEnoughResponses) {
        console.log('🔄 Auto-calculating results for completed questionnaire');
        await calculateResults();
      }
    };

    autoCalculateIfNeeded();
  }, [loading, calculating, recommendations.length, hasMinimumResponses, calculateResults]);

  return {
    // Data
    results,
    recommendations,
    topRecommendations: recommendations.slice(0, 5),
    
    // States
    loading,
    calculating,
    error,
    
    // Computed
    hasResults: recommendations.length > 0,
    isEmpty: !loading && recommendations.length === 0,
    
    // Actions
    calculateResults,
    refresh: loadCachedResults,
    hasMinimumResponses,
  };
};

// Hook for individual career details
export const useCareerDetail = (careerId: number | null) => {
  const { language } = useLanguage();
  const [career, setCareer] = useState<CareerDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCareerDetail = useCallback(async () => {
    if (!careerId) return;

    try {
      setLoading(true);
      setError(null);

      // console.log('📖 Loading career detail for ID:', careerId);
      const detail = await getCareerDetail(
        careerId,
        language === 'FR' ? 'FR' : 'EN'
      );

      setCareer(detail);
      // console.log('✅ Loaded career detail:', detail.title_en);
    } catch (err: any) {
      console.error('❌ Error loading career detail:', err);
      setError(err.message || 'Failed to load career details');
    } finally {
      setLoading(false);
    }
  }, [careerId, language]);

  useEffect(() => {
    loadCareerDetail();
  }, [loadCareerDetail]);

  return {
    career,
    loading,
    error,
    refresh: loadCareerDetail,
  };
};
