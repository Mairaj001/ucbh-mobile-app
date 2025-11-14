// Career Matching Engine

import { supabase } from '@/services/supabase';
import type {
  CareerRecommendation,
  CareerScore,
  CategoryScore,
  QuestionnaireResults
} from '@/types/career-results';

/**
 * Calculate career recommendations for a user based on their questionnaire responses
 */
export async function calculateCareerRecommendations(
  userId: string,
  language: 'EN' | 'FR' = 'EN'
): Promise<QuestionnaireResults> {
  try {
    // console.log('🎯 Calculating career recommendations for user:', userId);

    // 1. Get user's career scores using the database function
    const { data: careerScores, error: scoresError } = await supabase
      .rpc('compute_career_scores', { p_user_id: userId });

    if (scoresError) {
      console.error('❌ Database function error:', scoresError);
      throw scoresError;
    }

    // console.log('📊 Raw career scores:', careerScores?.length || 0, 'careers');

    // 1b. Filter to positive scores only and sort by score desc (best first)
    const positiveScores: CareerScore[] = (careerScores || [])
      .filter((s: any) => Number(s.total_score) > 0)
      .sort((a: any, b: any) => Number(b.total_score) - Number(a.total_score));

    if (positiveScores.length === 0) {
      // Fallback: compute scores client-side from responses and career_mapping
      //  console.log('ℹ️ No positive scores from RPC, computing client-side...');

      const { data: yesResponses, error: yesError } = await supabase
        .from('responses')
        .select('question_id')
        .eq('user_id', userId)
        .eq('answer', true);

      if (yesError) throw yesError;

      const yesQuestionIds = (yesResponses || []).map((r: any) => r.question_id);

      if (yesQuestionIds.length === 0) {
        const { count: totalQuestionsEmpty } = await supabase
          .from('questionnaire')
          .select('*', { count: 'exact', head: true })
          .eq('is_active', true);

        return {
          user_id: userId,
          total_questions: totalQuestionsEmpty || 0,
          answered_questions: 0,
          completion_percentage: 0,
          top_recommendations: [],
          all_matches: [],
          strongest_categories: [],
          generated_at: new Date(),
        };
      }

      const { data: mappings, error: mapError } = await supabase
        .from('career_mapping')
        .select('career_id, weight, question_id')
        .in('question_id', yesQuestionIds);

      if (mapError) throw mapError;

      const careerIdToScore = new Map<number, number>();
      for (const m of (mappings || [])) {
        const current = careerIdToScore.get(m.career_id) || 0;
        careerIdToScore.set(m.career_id, current + Number(m.weight || 0));
      }

      const computedScores = Array.from(careerIdToScore.entries())
        .map(([career_id, total]) => ({ career_id, total_score: Number(total) }))
        .filter(s => s.total_score > 0)
        .sort((a, b) => b.total_score - a.total_score) as CareerScore[];

      if (computedScores.length === 0) {
        const { count: totalQuestionsEmpty } = await supabase
          .from('questionnaire')
          .select('*', { count: 'exact', head: true })
          .eq('is_active', true);

        const { data: responsesEmpty } = await supabase
          .from('responses')
          .select('id')
          .eq('user_id', userId);

        return {
          user_id: userId,
          total_questions: totalQuestionsEmpty || 0,
          answered_questions: responsesEmpty?.length || 0,
          completion_percentage: Math.round(((responsesEmpty?.length || 0) / (totalQuestionsEmpty || 1)) * 100),
          top_recommendations: [],
          all_matches: [],
          strongest_categories: [],
          generated_at: new Date(),
        };
      }

      // Overwrite positiveScores with client-side results
      (positiveScores as any) = computedScores;
    }

    // 2. Get full career details for top matches (limit N)
    const topCareerIds = positiveScores.slice(0, 20).map(score => score.career_id) || [];
    
    const { data: careers, error: careersError } = await supabase
      .from('careers')
      .select('*')
      .in('id', topCareerIds)
      .eq('is_active', true);

    if (careersError) throw careersError;

    // 3. Get user's response statistics
    const { data: responses, error: responsesError } = await supabase
      .from('responses')
      .select('question_id, answer, questionnaire!inner(category)')
      .eq('user_id', userId);

    if (responsesError) throw responsesError;

    const { count: totalQuestions } = await supabase
      .from('questionnaire')
      .select('*', { count: 'exact', head: true })
      .eq('is_active', true);

    // 4. Process and rank recommendations (only positives)
    let recommendations = processCareerRecommendations(
      positiveScores || [],
      careers || [],
      language
    );

    // Enforce threshold: only show matches with >= 50% of the top score
    recommendations = recommendations.filter(r => r.match_percentage >= 50);

    // 5. Calculate category scores
    const categoryScores = calculateCategoryScores(responses || [], totalQuestions || 0);

    // 6. Get or create cached results
    await cacheUserResults(userId, recommendations.slice(0, 10));

    const results: QuestionnaireResults = {
      user_id: userId,
      total_questions: totalQuestions || 0,
      answered_questions: responses?.length || 0,
      completion_percentage: Math.round(((responses?.length || 0) / (totalQuestions || 1)) * 100),
      top_recommendations: recommendations.slice(0, 5),
      all_matches: recommendations, // positives only
      strongest_categories: categoryScores,
      generated_at: new Date(),
    };

    //   console.log('✅ Career recommendations calculated:', {
    //   totalMatches: recommendations.length,
    //   topScore: recommendations[0]?.score || 0,
    //   completionRate: results.completion_percentage
    // });

    return results;

  } catch (error) {
    console.error('❌ Error calculating career recommendations:', error);
    throw error;
  }
}

/**
 * Process raw career scores into structured recommendations
 */
function processCareerRecommendations(
  scores: CareerScore[],
  careers: any[],
  language: 'EN' | 'FR'
): CareerRecommendation[] {
  const maxScore = scores[0]?.total_score || 1;
  
  return scores
    .map((score, index) => {
      const career = careers.find(c => c.id === score.career_id);
      if (!career) return null;

      const matchPercentage = Math.round((score.total_score / maxScore) * 100);

      return {
        id: career.id,
        title_en: career.title_en,
        title_fr: career.title_fr,
        description_en: career.description_en,
        description_fr: career.description_fr,
        teer: career.teer,
        responsibilities: Array.isArray(career.responsibilities) ? career.responsibilities : [],
        education_requirements: Array.isArray(career.education_requirements) ? career.education_requirements : [],
        job_outlook: career.job_outlook,
        score: Number(score.total_score),
        rank: index + 1,
        match_percentage: matchPercentage,
      } as CareerRecommendation;
    })
    .filter(Boolean) as CareerRecommendation[];
}

/**
 * Calculate category scores based on user responses
 */
function calculateCategoryScores(
  responses: any[],
  totalQuestions: number
): CategoryScore[] {
  const categoryStats: Record<string, { yes: number; total: number }> = {};

  // Group responses by category
  responses.forEach(response => {
    const category = response.questionnaire?.category || 'unknown';
    if (!categoryStats[category]) {
      categoryStats[category] = { yes: 0, total: 0 };
    }
    categoryStats[category].total++;
    if (response.answer) {
      categoryStats[category].yes++;
    }
  });

  // Convert to category scores
  return Object.entries(categoryStats)
    .map(([category, stats]) => ({
      category,
      score: stats.yes,
      percentage: Math.round((stats.yes / stats.total) * 100),
      questions_answered: stats.total,
      total_questions: stats.total, // We only count answered questions here
    }))
    .sort((a, b) => b.percentage - a.percentage);
}

/**
 * Cache user results in the database for faster access
 */
async function cacheUserResults(
  userId: string,
  recommendations: CareerRecommendation[]
): Promise<void> {
  try {
    // Clear existing cached results
    await supabase
      .from('user_results')
      .delete()
      .eq('user_id', userId);

    // Insert new results
    const resultsToCache = recommendations.map(rec => ({
      user_id: userId,
      career_id: rec.id,
      score: rec.score,
      rank: rec.rank,
      generated_at: new Date().toISOString(),
    }));

    if (resultsToCache.length > 0) {
      const { error } = await supabase
        .from('user_results')
        .insert(resultsToCache);

      if (error) {
        console.warn('⚠️ Failed to cache user results:', error);
      } 
    }
  } catch (error) {
    console.warn('⚠️ Error caching user results:', error);
  }
}

/**
 * Get cached career recommendations for faster loading
 */
export async function getCachedCareerRecommendations(
  userId: string,
  language: 'EN' | 'FR' = 'EN'
): Promise<CareerRecommendation[] | null> {
  try {
    const titleField = language === 'FR' ? 'title_fr' : 'title_en';
    const descriptionField = language === 'FR' ? 'description_fr' : 'description_en';

    const { data: results, error } = await supabase
      .from('user_results')
      .select(`
        career_id,
        score,
        rank,
        careers!inner (
          id,
          ${titleField},
          ${descriptionField},
          teer,
          responsibilities,
          education_requirements,
          job_outlook,
          is_active
        )
      `)
      .eq('user_id', userId)
      .eq('careers.is_active', true)
      .order('rank', { ascending: true });

    if (error) throw error;

    if (!results || results.length === 0) {
      return null; // No cached results
    }

    // Convert to CareerRecommendation format
    const recommendations: CareerRecommendation[] = results.map(result => {
      const career = result.careers;
      const maxScore = results[0]?.score || 1;
      const matchPercentage = Math.round((result.score / maxScore) * 100);

      return {
        id: career.id,
        title_en: career.title_en || '',
        title_fr: career.title_fr || '',
        description_en: career.description_en || '',
        description_fr: career.description_fr || '',
        teer: career.teer,
        responsibilities: Array.isArray(career.responsibilities) ? career.responsibilities : [],
        education_requirements: Array.isArray(career.education_requirements) ? career.education_requirements : [],
        job_outlook: career.job_outlook,
        score: Number(result.score),
        rank: result.rank,
        match_percentage: matchPercentage,
      };
    });

    // console.log('📋 Loaded', recommendations.length, 'cached career recommendations');
    return recommendations;

  } catch (error) {
    console.error('❌ Error loading cached recommendations:', error);
    return null;
  }
}

/**
 * Get detailed information for a specific career
 */
export async function getCareerDetail(
  careerId: number,
  language: 'EN' | 'FR' = 'EN'
): Promise<any> {
  try {
    // console.log("Getting career detail for", careerId);
    // Get career details
    const { data: career, error: careerError } = await supabase
      .from('careers')
      .select('*')
      .eq('id', careerId)
      .eq('is_active', true)
      .single();

    if (careerError) throw careerError;
    // console.log("careerId type:", typeof careerId, "value:", careerId);


    // Get education pathways
    const { data: pathways, error: pathwaysError } = await supabase
      .from('education_pathways')
      .select('*')
      .eq('career_id', careerId);
      

    if (pathwaysError) console.error('Warning loading pathways:', pathwaysError);

    // Get similar careers (same TEER level)
    const { data: similarCareers, error: similarError } = await supabase
      .from('careers')
      .select('id, title_en, title_fr, description_en, description_fr, teer')
      .eq('teer', career.teer)
      .eq('is_active', true)
      .neq('id', careerId)
      .limit(5);

    if (similarError) console.error('Warning loading similar careers:', similarError);
    return {
      ...career,
      education_pathways: pathways || [],
      similar_careers: similarCareers || [],
    };

  } catch (error) {
    console.error('❌ Error loading career detail:', error);
    throw error;
  }
}
