import useAuthStore from '@/features/auth/auth';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { supabase } from '@/services/supabase';
import { useCallback, useEffect, useState } from 'react';

// Types for home screen data
export interface UserProgress {
  answeredQuestions: number;
  totalQuestions: number;
  completionPercentage: number;
  hasStartedAssessment: boolean;
  hasCompletedAssessment: boolean;
}

export interface CareerMatch {
  id: number;
  title: string;
  description: string;
  score: number;
  rank: number;
  teer: number;
  jobOutlook: string;
}

export interface RecentActivity {
  lastAnswered: Date | null;
  totalMatches: number;
  bestScore: number;
  totalCareersAvailable: number;
}

export interface HomeData {
  progress: UserProgress | null;
  topMatches: CareerMatch[];
  activity: RecentActivity | null;
  loading: boolean;
  error: string | null;
}

export const useHomeData = () => {
  const { user } = useAuthStore();
  const { language } = useLanguage();
  const [data, setData] = useState<HomeData>({
    progress: null,
    topMatches: [],
    activity: null,
    loading: true,
    error: null,
  });

  const fetchProgress = useCallback(async (userId: string): Promise<UserProgress> => {
    // Get answered questions count
    const { count: answeredCount, error: answeredError } = await supabase
      .from('responses')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);

    if (answeredError) throw answeredError;

    // Get total questions count
    const { count: totalCount, error: totalError } = await supabase
      .from('questionnaire')
      .select('*', { count: 'exact', head: true })
      .eq('is_active', true);

    if (totalError) throw totalError;

    const answered = answeredCount || 0;
    const total = totalCount || 0;
    const completion = total > 0 ? Math.round((answered / total) * 100) : 0;

    return {
      answeredQuestions: answered,
      totalQuestions: total,
      completionPercentage: completion,
      hasStartedAssessment: answered > 0,
      hasCompletedAssessment: answered === total && total > 0,
    };
  }, []);

  const fetchTopMatches = useCallback(async (userId: string): Promise<CareerMatch[]> => {
    const titleField = language === 'FR' ? 'title_fr' : 'title_en';
    const descriptionField = language === 'FR' ? 'description_fr' : 'description_en';

    // Prefer live computation to ensure freshness
    const { data: scores, error: scoreError } = await supabase
      .rpc('compute_career_scores', { p_user_id: userId });

    if (scoreError) throw scoreError;

    const positive = (scores || [])
      .filter((s: any) => Number(s.total_score) > 0)
      .sort((a: any, b: any) => Number(b.total_score) - Number(a.total_score));

    if (positive.length === 0) return [];

    const top = positive.slice(0, 3);
    const maxScore = Number(top[0].total_score) || 1;

    // Fetch minimal career fields for titles/descriptions
    const ids = top.map((t: any) => t.career_id);
    const { data: careers, error: careersError } = await supabase
      .from('careers')
      .select(`id, ${titleField}, ${descriptionField}, teer, job_outlook`)
      .in('id', ids)
      .eq('is_active', true);

    if (careersError) throw careersError;

    // Map back in correct order with percentage based on top score
    return top
      .map((t: any, index: number) => {
        const c = careers?.find((cc: any) => cc.id === t.career_id) || {};
        const percent = Math.round((Number(t.total_score) / maxScore) * 100);
        return {
          id: t.career_id,
          title: c[titleField] || 'Career Title',
          description: c[descriptionField] || 'Description not available',
          score: percent,
          rank: index + 1,
          teer: c.teer || 0,
          jobOutlook: c.job_outlook || 'stable',
        } as CareerMatch;
      })
      .filter((m: CareerMatch) => m.score >= 50);
  }, [language]);

  const fetchRecentActivity = useCallback(async (userId: string): Promise<RecentActivity> => {
    // Get last response date
    const { data: lastResponse } = await supabase
      .from('responses')
      .select('created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    // Get total matches count
    const { count: matchesCount } = await supabase
      .from('user_results')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);

    // Get best score
    const { data: bestScoreData } = await supabase
      .from('user_results')
      .select('score')
      .eq('user_id', userId)
      .order('score', { ascending: false })
      .limit(1)
      .single();

    // Get total careers available
    const { count: totalCareers } = await supabase
      .from('careers')
      .select('*', { count: 'exact', head: true })
      .eq('is_active', true);

    return {
      lastAnswered: lastResponse?.created_at ? new Date(lastResponse.created_at) : null,
      totalMatches: matchesCount || 0,
      bestScore: bestScoreData?.score ? Math.round(bestScoreData.score) : 0,
      totalCareersAvailable: totalCareers || 0,
    };
  }, []);

  const loadHomeData = useCallback(async () => {
    if (!user?.id) {
      setData(prev => ({ ...prev, loading: false, error: 'User not found' }));
      return;
    }

    try {
      setData(prev => ({ ...prev, loading: true, error: null }));

      // Fetch all data in parallel
      const [progress, topMatches, activity] = await Promise.all([
        fetchProgress(user.id),
        fetchTopMatches(user.id),
        fetchRecentActivity(user.id),
      ]);

      setData({
        progress,
        topMatches,
        activity,
        loading: false,
        error: null,
      });
    } catch (error: any) {
      console.error('Error loading home data:', error);
      setData(prev => ({
        ...prev,
        loading: false,
        error: error.message || 'Failed to load data',
      }));
    }
  }, [user?.id, fetchProgress, fetchTopMatches, fetchRecentActivity]);

  // Load data on mount and when user/language changes
  useEffect(() => {
    loadHomeData();
  }, [loadHomeData]);

  // 🔥 REALTIME: Only subscribe to responses table (the only one that affects home screen)
  useEffect(() => {
    if (!user?.id) return;

    console.log('🔥 HOME: Setting up realtime subscription for responses');

    const channel = supabase
      .channel(`home-responses-${user.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'responses',
          filter: `user_id=eq.${user.id}`,
        },
        async (payload) => {
          console.log('🔥 HOME: Response change detected:', payload);
          
          try {
            // Refetch progress and top matches when responses change
            const [updatedProgress, updatedTopMatches] = await Promise.all([
              fetchProgress(user.id),
              fetchTopMatches(user.id),
            ]);
            setData(prev => ({ ...prev, progress: updatedProgress, topMatches: updatedTopMatches }));
            console.log('✅ HOME: Progress and matches updated via realtime');
          } catch (error) {
            console.error('❌ HOME: Error updating home data:', error);
          }
        }
      )
      .subscribe((status, err) => {
        if (status === 'SUBSCRIBED') {
          console.log('✅ HOME: Subscribed to responses realtime');
        } else if (status === 'CHANNEL_ERROR') {
          console.error('❌ HOME: Subscription error:', err);
        }
      });

    return () => {
      console.log('🔌 HOME: Cleaning up realtime subscription');
      supabase.removeChannel(channel);
    };
  }, [user?.id, fetchProgress, fetchTopMatches]);

  // Refresh function for pull-to-refresh
  const refresh = useCallback(() => {
    loadHomeData();
  }, [loadHomeData]);

  return {
    ...data,
    refresh,
  };
};
