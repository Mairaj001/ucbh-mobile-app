import useAuthStore from '@/features/auth/auth';
import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { supabase } from '@/services/supabase';
import {
    CategoryInfo,
    Question,
    QuestionCategory,
    QuestionWithAnswer
} from '@/types/questionnaire';
import { useCallback, useEffect, useState } from 'react';

export const useQuestionnaireData = () => {
  const { user } = useAuthStore();
  const { language } = useLanguage();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [responses, setResponses] = useState<Map<number, boolean>>(new Map());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  // Fetch all active questions (optimized)
  const fetchQuestions = useCallback(async (): Promise<Question[]> => {
    const { data, error } = await supabase
      .from('questionnaire')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (error) {
      console.error('❌ Error fetching questions:', error);
      throw error;
    }
    
    return data || [];
  }, []);

  // Fetch user's existing responses
  const fetchResponses = useCallback(async (userId: string): Promise<Map<number, boolean>> => {
    const { data, error } = await supabase
      .from('responses')
      .select('question_id, answer')
      .eq('user_id', userId);

    if (error) throw error;

    const responseMap = new Map<number, boolean>();
    data?.forEach(response => {
      responseMap.set(response.question_id, response.answer);
    });

    return responseMap;
  }, []);

  // Optimized save or update response (upsert)
  const saveResponse = useCallback(async (questionId: number, answer: boolean): Promise<void> => {
    if (!user?.id) throw new Error('User not authenticated');

    // 🚀 PERFORMANCE: Use upsert (faster than check-then-insert/update)
    const { error } = await supabase
      .from('responses')
      .upsert({
        user_id: user.id,
        question_id: questionId,
        answer,
      }, {
        onConflict: 'user_id,question_id', // Use the unique constraint
        ignoreDuplicates: false
      });

    if (error) {
      console.error('❌ Upsert error:', error);
      throw error;
    }

    // Update local state for immediate UI sync
    setResponses(prev => new Map(prev).set(questionId, answer));
  }, [user?.id]);

  // Optimized delete response
  const deleteResponse = useCallback(async (questionId: number): Promise<void> => {
    if (!user?.id) return;

    // 🚀 PERFORMANCE: Simple delete operation
    const { error } = await supabase
      .from('responses')
      .delete()
      .eq('user_id', user.id)
      .eq('question_id', questionId);

    if (error) {
      console.error('❌ Delete error:', error);
      throw error;
    }

    // Update local state immediately
    setResponses(prev => {
      const newMap = new Map(prev);
      newMap.delete(questionId);
      return newMap;
    });
  }, [user?.id]);

  // Get localized question text
  const getQuestionText = useCallback((question: Question): string => {
    return language === 'FR' ? question.question_text_fr : question.question_text_en;
  }, [language]);

  // Get questions with answers
  const getQuestionsWithAnswers = useCallback((): QuestionWithAnswer[] => {
    return questions.map(question => ({
      ...question,
      userAnswer: responses.get(question.id),
      hasBeenAnswered: responses.has(question.id),
    }));
  }, [questions, responses]);

  // Get category information
  const getCategoryInfo = useCallback((): CategoryInfo[] => {
    const categoryMap = new Map<QuestionCategory, number>();
    
    questions.forEach(question => {
      const count = categoryMap.get(question.category) || 0;
      categoryMap.set(question.category, count + 1);
    });

    const categories: CategoryInfo[] = [
      {
        key: 'social',
        nameKey: 'questionnaire.categories.social',
        description: 'Questions about social interactions and helping others',
        icon: '👥',
        color: '#3B82F6',
        questionCount: categoryMap.get('social') || 0,
      },
      {
        key: 'technical',
        nameKey: 'questionnaire.categories.technical',
        description: 'Questions about technical skills and problem-solving',
        icon: '🔧',
        color: '#8B5CF6',
        questionCount: categoryMap.get('technical') || 0,
      },
      {
        key: 'creative',
        nameKey: 'questionnaire.categories.creative',
        description: 'Questions about creative expression and artistic pursuits',
        icon: '🎨',
        color: '#EC4899',
        questionCount: categoryMap.get('creative') || 0,
      },
      {
        key: 'organizational',
        nameKey: 'questionnaire.categories.organizational',
        description: 'Questions about organization and management skills',
        icon: '📊',
        color: '#10B981',
        questionCount: categoryMap.get('organizational') || 0,
      },
      {
        key: 'outdoor',
        nameKey: 'questionnaire.categories.outdoor',
        description: 'Questions about outdoor activities and physical work',
        icon: '🌲',
        color: '#059669',
        questionCount: categoryMap.get('outdoor') || 0,
      },
      {
        key: 'health',
        nameKey: 'questionnaire.categories.health',
        description: 'Questions about healthcare and helping others',
        icon: '🏥',
        color: '#EF4444',
        questionCount: categoryMap.get('health') || 0,
      },
      {
        key: 'admin',
        nameKey: 'questionnaire.categories.admin',
        description: 'Questions about administrative and clerical tasks',
        icon: '📝',
        color: '#F59E0B',
        questionCount: categoryMap.get('admin') || 0,
      },
      {
        key: 'it_network',
        nameKey: 'questionnaire.categories.it_network',
        description: 'Questions about IT and networking',
        icon: '💻',
        color: '#6366F1',
        questionCount: categoryMap.get('it_network') || 0,
      },
      {
        key: 'cybersecurity',
        nameKey: 'questionnaire.categories.cybersecurity',
        description: 'Questions about cybersecurity and digital protection',
        icon: '🔒',
        color: '#DC2626',
        questionCount: categoryMap.get('cybersecurity') || 0,
      },
      {
        key: 'trades',
        nameKey: 'questionnaire.categories.trades',
        description: 'Questions about skilled trades and craftsmanship',
        icon: '🔨',
        color: '#92400E',
        questionCount: categoryMap.get('trades') || 0,
      },
    ];

    return categories.filter(cat => cat.questionCount > 0);
  }, [questions]);

  // Calculate statistics
  const getStatistics = useCallback(() => {
    const totalQuestions = questions.length;
    const answeredQuestions = responses.size;
    const completionPercentage = totalQuestions > 0 ? Math.round((answeredQuestions / totalQuestions) * 100) : 0;
    
    const categoryStats = getCategoryInfo().map(category => {
      const categoryQuestions = questions.filter(q => q.category === category.key);
      const categoryAnswered = categoryQuestions.filter(q => responses.has(q.id)).length;
      
      return {
        category: category.key,
        total: categoryQuestions.length,
        answered: categoryAnswered,
        percentage: categoryQuestions.length > 0 ? Math.round((categoryAnswered / categoryQuestions.length) * 100) : 0,
      };
    });

    return {
      totalQuestions,
      answeredQuestions,
      completionPercentage,
      categoryStats,
      isCompleted: answeredQuestions === totalQuestions && totalQuestions > 0,
    };
  }, [questions, responses, getCategoryInfo]);

  // Load initial data
  const loadData = useCallback(async () => {
    if (!user?.id) {
      setError('User not authenticated');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const [questionsData, responsesData] = await Promise.all([
        fetchQuestions(),
        fetchResponses(user.id),
      ]);

      setQuestions(questionsData);
      setResponses(responsesData);
    } catch (err: any) {
      console.error('Error loading questionnaire data:', err);
      setError(err.message || 'Failed to load questionnaire');
    } finally {
      setLoading(false);
    }
  }, [user?.id, fetchQuestions, fetchResponses]);

  // Load data when user changes
  useEffect(() => {
    loadData();
  }, [loadData]);

  // 🔥 REALTIME: Live responses sync across devices (for cross-device questionnaire)
  useEffect(() => {
    if (!user?.id) return;

    const channel = supabase
      .channel(`questionnaire-responses-${user.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'responses',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          console.log('🔥 QUESTIONNAIRE: Response sync:', payload);
          
          const { eventType, new: newRecord, old: oldRecord } = payload;
          
          if (eventType === 'INSERT' || eventType === 'UPDATE') {
            const response = newRecord as { question_id: number; answer: boolean };
            setResponses(prev => new Map(prev).set(response.question_id, response.answer));
            console.log('✅ Response synced across devices');
          } else if (eventType === 'DELETE') {
            const response = oldRecord as { question_id: number };
            setResponses(prev => {
              const newMap = new Map(prev);
              newMap.delete(response.question_id);
              return newMap;
            });
            console.log('🗑️ Response deleted synced across devices');
          }
        }
      )
      .subscribe((status, err) => {
        if (status === 'SUBSCRIBED') {
          console.log('✅ QUESTIONNAIRE: Subscribed to response sync');
        } else if (status === 'CHANNEL_ERROR') {
          console.error('❌ QUESTIONNAIRE: Response sync error:', err);
        }
      });

    return () => {
      console.log('🔌 QUESTIONNAIRE: Cleaning up response sync');
      supabase.removeChannel(channel);
    };
  }, [user?.id]);

  return {
    // Data
    questions,
    responses,
    questionsWithAnswers: getQuestionsWithAnswers(),
    categories: getCategoryInfo(),
    statistics: getStatistics(),
    
    // State
    loading,
    error,
    
    // Actions
    saveResponse,
    deleteResponse,
    getQuestionText,
    refresh: loadData,
  };
};
