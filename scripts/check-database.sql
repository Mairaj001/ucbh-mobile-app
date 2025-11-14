-- Quick database check script
-- Run this in your Supabase SQL Editor to verify data

-- 1. Check if questions table has data
SELECT 
  'questionnaire' as table_name,
  COUNT(*) as row_count,
  MIN(sort_order) as min_order,
  MAX(sort_order) as max_order
FROM questionnaire;

-- 2. Check sample questions
SELECT 
  id,
  question_text_en,
  question_text_fr,
  category,
  sort_order,
  is_active
FROM questionnaire 
ORDER BY sort_order 
LIMIT 5;

-- 3. Check careers table
SELECT 
  'careers' as table_name,
  COUNT(*) as row_count
FROM careers;

-- 4. Check if all questions are active
SELECT 
  is_active,
  COUNT(*) as count
FROM questionnaire 
GROUP BY is_active;

-- 5. Check categories distribution
SELECT 
  category,
  COUNT(*) as question_count
FROM questionnaire 
GROUP BY category 
ORDER BY question_count DESC;
