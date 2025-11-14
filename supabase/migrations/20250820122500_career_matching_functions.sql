-- Career Matching Functions and Views
-- This migration adds the missing compute_career_scores function and related functionality

-- 1. Create a view for user's "Yes" answers for easier scoring
CREATE OR REPLACE VIEW public.user_yes_answers AS
SELECT r.user_id, r.question_id
FROM public.responses r
WHERE r.answer = true;

-- 2. Create the career scoring function
CREATE OR REPLACE FUNCTION public.compute_career_scores(p_user_id uuid)
RETURNS TABLE (
  career_id bigint,
  total_score numeric,
  teer smallint,
  title_en text,
  title_fr text
) 
LANGUAGE sql 
STABLE
AS $$
  WITH yes_answers AS (
    SELECT question_id
    FROM public.responses
    WHERE user_id = p_user_id AND answer = true
  ),
  weighted AS (
    SELECT cm.career_id, sum(cm.weight)::numeric as score
    FROM public.career_mapping cm
    INNER JOIN yes_answers ya ON ya.question_id = cm.question_id
    GROUP BY cm.career_id
  )
  SELECT 
    c.id as career_id, 
    COALESCE(w.score, 0) as total_score, 
    c.teer, 
    c.title_en, 
    c.title_fr
  FROM public.careers c
  LEFT JOIN weighted w ON w.career_id = c.id
  WHERE c.is_active = true
  ORDER BY total_score DESC, c.id ASC;
$$;

-- 3. Create a function to get user progress statistics
CREATE OR REPLACE FUNCTION public.get_user_progress(p_user_id uuid)
RETURNS TABLE (
  total_questions bigint,
  answered_questions bigint,
  completion_percentage numeric,
  category_scores jsonb
)
LANGUAGE sql
STABLE
AS $$
  WITH question_stats AS (
    SELECT COUNT(*) as total
    FROM public.questionnaire
    WHERE is_active = true
  ),
  response_stats AS (
    SELECT COUNT(*) as answered
    FROM public.responses
    WHERE user_id = p_user_id
  ),
  category_breakdown AS (
    SELECT 
      q.category,
      COUNT(*) as total_in_category,
      SUM(CASE WHEN r.answer = true THEN 1 ELSE 0 END) as yes_answers
    FROM public.questionnaire q
    LEFT JOIN public.responses r ON r.question_id = q.id AND r.user_id = p_user_id
    WHERE q.is_active = true
    GROUP BY q.category
  )
  SELECT 
    qs.total as total_questions,
    rs.answered as answered_questions,
    CASE 
      WHEN qs.total > 0 THEN ROUND((rs.answered::numeric / qs.total::numeric) * 100, 1)
      ELSE 0
    END as completion_percentage,
    COALESCE(
      jsonb_object_agg(
        cb.category, 
        jsonb_build_object(
          'total', cb.total_in_category,
          'yes_answers', cb.yes_answers,
          'percentage', CASE 
            WHEN cb.total_in_category > 0 THEN ROUND((cb.yes_answers::numeric / cb.total_in_category::numeric) * 100, 1)
            ELSE 0
          END
        )
      ),
      '{}'::jsonb
    ) as category_scores
  FROM question_stats qs, response_stats rs, category_breakdown cb
  GROUP BY qs.total, rs.answered;
$$;

-- 4. Create a function to refresh user results cache
CREATE OR REPLACE FUNCTION public.refresh_user_results(p_user_id uuid, p_limit integer DEFAULT 10)
RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
  -- Delete existing cached results for this user
  DELETE FROM public.user_results WHERE user_id = p_user_id;
  
  -- Insert fresh results
  INSERT INTO public.user_results (user_id, career_id, score, rank, generated_at)
  SELECT 
    p_user_id,
    cs.career_id,
    cs.total_score,
    ROW_NUMBER() OVER (ORDER BY cs.total_score DESC, cs.career_id ASC)::integer as rank,
    NOW()
  FROM public.compute_career_scores(p_user_id) cs
  WHERE cs.total_score > 0  -- Only include careers with positive scores
  LIMIT p_limit;
  
  -- Log the operation
  RAISE NOTICE 'Refreshed career results for user: %, cached % results', p_user_id, p_limit;
END;
$$;

-- 5. Grant necessary permissions
GRANT EXECUTE ON FUNCTION public.compute_career_scores(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_user_progress(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.refresh_user_results(uuid, integer) TO authenticated;
GRANT SELECT ON public.user_yes_answers TO authenticated;

-- 6. Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_responses_user_answer 
ON public.responses (user_id, answer) 
WHERE answer = true;

CREATE INDEX IF NOT EXISTS idx_career_mapping_question_career 
ON public.career_mapping (question_id, career_id);

-- 7. Add a trigger to auto-refresh results when responses change
CREATE OR REPLACE FUNCTION public.trigger_refresh_user_results()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  -- Refresh results for the affected user (async, don't block the main operation)
  PERFORM pg_notify('refresh_results', NEW.user_id::text);
  RETURN NEW;
END;
$$;

-- Create the trigger (only if it doesn't exist)
DROP TRIGGER IF EXISTS trg_response_changed ON public.responses;
CREATE TRIGGER trg_response_changed
  AFTER INSERT OR UPDATE OR DELETE ON public.responses
  FOR EACH ROW
  EXECUTE FUNCTION public.trigger_refresh_user_results();

-- 8. Comment on functions for documentation
COMMENT ON FUNCTION public.compute_career_scores(uuid) IS 
'Calculates career match scores for a user based on their questionnaire responses and career mapping weights';

COMMENT ON FUNCTION public.get_user_progress(uuid) IS 
'Returns comprehensive progress statistics for a user including completion percentage and category breakdowns';

COMMENT ON FUNCTION public.refresh_user_results(uuid, integer) IS 
'Refreshes the cached user_results table with fresh career recommendations for a user';
