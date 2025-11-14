-- ==============================================
-- UCBH Career Guidance App - Functions and Triggers Migration
-- ==============================================

-- ---------- TRIGGER FUNCTIONS ----------

-- Update timestamp trigger function for profiles table
create or replace function public.touch_profiles_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end$$;

-- Update timestamp trigger function for questionnaire table
create or replace function public.touch_questionnaire_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end$$;

-- Update timestamp trigger function for careers table
create or replace function public.touch_careers_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end$$;

-- Update timestamp trigger function for education_pathways table
create or replace function public.touch_pathways_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end$$;

-- Update timestamp trigger function for export_jobs table
create or replace function public.touch_export_jobs_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end$$;

-- ---------- TRIGGERS ----------

-- Profiles table trigger
create trigger trg_profiles_updated_at
before update on public.profiles
for each row execute function public.touch_profiles_updated_at();

-- Questionnaire table trigger
create trigger trg_questionnaire_updated_at
before update on public.questionnaire
for each row execute function public.touch_questionnaire_updated_at();

-- Careers table trigger
create trigger trg_careers_updated_at
before update on public.careers
for each row execute function public.touch_careers_updated_at();

-- Education pathways table trigger
create trigger trg_pathways_updated_at
before update on public.education_pathways
for each row execute function public.touch_pathways_updated_at();

-- Export jobs table trigger
create trigger trg_export_jobs_updated_at
before update on public.export_jobs
for each row execute function public.touch_export_jobs_updated_at();

-- ---------- VIEWS ----------

-- View: consolidate a user's positive answers (Yes) for scoring convenience
create or replace view public.user_yes_answers as
select r.user_id, r.question_id
from public.responses r
where r.answer is true;

-- ---------- BUSINESS LOGIC FUNCTIONS ----------

-- Function: compute career scores for a given user based on weights
-- Returns ranked careers with total score. This mirrors the Edge Function logic
-- but can be used server-side (analytics, QA, admin) when needed.
create or replace function public.compute_career_scores(p_user_id uuid)
returns table (
  career_id bigint,
  total_score numeric,
  teer teer_level,
  title_en text,
  title_fr text
) language sql stable as $$
  with yes_answers as (
    select question_id
    from public.responses
    where user_id = p_user_id and answer = true
  ),
  weighted as (
    select cm.career_id, sum(cm.weight)::numeric as score
    from public.career_mapping cm
    join yes_answers ya on ya.question_id = cm.question_id
    group by cm.career_id
  )
  select c.id as career_id, coalesce(w.score, 0) as total_score, c.teer, c.title_en, c.title_fr
  from public.careers c
  left join weighted w on w.career_id = c.id
  where c.is_active = true
  order by total_score desc, c.id asc
$$;

-- Helper function: return localized strings (select EN/FR based on input)
-- Useful for querying via SQL RPC with language preference
create or replace function public.career_localized(p_lang text)
returns table (
  id bigint,
  title text,
  description text,
  teer teer_level,
  job_outlook outlook_level
) language sql stable as $$
  select
    c.id,
    case when upper(p_lang) = 'FR' then c.title_fr else c.title_en end as title,
    case when upper(p_lang) = 'FR' then c.description_fr else c.description_en end as description,
    c.teer,
    c.job_outlook
  from public.careers c
  where c.is_active = true
$$;
