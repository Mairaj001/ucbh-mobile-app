-- Ensure unique/exclusion constraints exist to support ON CONFLICT clauses used in seeds

-- 1) career_mapping needs a unique composite on (question_id, career_id)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'uq_career_mapping'
  ) THEN
    ALTER TABLE public.career_mapping
      ADD CONSTRAINT uq_career_mapping UNIQUE (question_id, career_id);
  END IF;
END$$;

-- 2) questionnaire uses ON CONFLICT(question_text_en) DO NOTHING
-- Create a unique index to back that conflict target
CREATE UNIQUE INDEX IF NOT EXISTS uq_questionnaire_question_text_en
  ON public.questionnaire (question_text_en);

-- Optionally also enforce FR side uniqueness to prevent duplicates across locales
CREATE UNIQUE INDEX IF NOT EXISTS uq_questionnaire_question_text_fr
  ON public.questionnaire (question_text_fr);

-- 3) careers uses ON CONFLICT(title_en) DO NOTHING
CREATE UNIQUE INDEX IF NOT EXISTS uq_careers_title_en
  ON public.careers (title_en);

-- Optionally also enforce FR title uniqueness
CREATE UNIQUE INDEX IF NOT EXISTS uq_careers_title_fr
  ON public.careers (title_fr);


