-- ==============================================
-- UCBH Career Guidance App - Supabase/Postgres DDL
-- ==============================================
-- Requirements source:
-- - Bilingual questionnaire + career profiles + TEER mapping:contentReference[oaicite:2]{index=2}
-- - React Native + Supabase stack; save/export results; education pathways; progress tracking:contentReference[oaicite:3]{index=3}

-- Safety: create in public schema (default for Supabase)
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ---------- ENUMS ----------
-- TEER levels: 0..5 (Canada’s classification)
-- Using smallint with check for maximum flexibility & sorting.
create domain teer_level as smallint check (value between 0 and 5);

-- Category buckets for questions (aligned to doc examples)
create type question_category as enum ('social', 'technical', 'creative', 'organizational', 'outdoor', 'health', 'admin', 'it_network', 'cybersecurity', 'trades');

-- Export formats
create type export_format as enum ('pdf', 'csv');

-- Job outlook scale (optional)
create type outlook_level as enum ('poor', 'fair', 'good', 'very_good', 'excellent');

-- ---------- TABLES ----------
-- 0) profiles (companion to auth.users)
--    Note: Supabase creates auth.users; we create a public profiles referencing it.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  language_preference text check (language_preference in ('EN','FR')) default 'EN',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.touch_profiles_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end$$;

create trigger trg_profiles_updated_at
before update on public.profiles
for each row execute function public.touch_profiles_updated_at();

-- 1) questionnaire (bilingual)
create table if not exists public.questionnaire (
  id bigserial primary key,
  question_text_en text not null,
  question_text_fr text not null,
  category question_category not null default 'social',
  is_active boolean not null default true,
  sort_order int not null default 1000,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_questionnaire_active_order
  on public.questionnaire (is_active, sort_order);

create or replace function public.touch_questionnaire_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end$$;

create trigger trg_questionnaire_updated_at
before update on public.questionnaire
for each row execute function public.touch_questionnaire_updated_at();

-- 2) careers (bilingual + TEER + structured JSON)
create table if not exists public.careers (
  id bigserial primary key,
  title_en text not null,
  title_fr text not null,
  description_en text not null,
  description_fr text not null,
  teer teer_level not null,
  responsibilities jsonb not null default '[]'::jsonb,
  education_requirements jsonb not null default '[]'::jsonb,
  job_outlook outlook_level,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_careers_teer_active on public.careers (teer, is_active);
create index if not exists idx_careers_gin_responsibilities on public.careers using gin (responsibilities jsonb_path_ops);
create index if not exists idx_careers_gin_education on public.careers using gin (education_requirements jsonb_path_ops);

create or replace function public.touch_careers_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end$$;

create trigger trg_careers_updated_at
before update on public.careers
for each row execute function public.touch_careers_updated_at();

-- 3) education_pathways (linked to careers)
create table if not exists public.education_pathways (
  id bigserial primary key,
  career_id bigint not null references public.careers(id) on delete cascade,
  program_name text not null,
  institution_name text not null,
  location text,
  duration text,
  link text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_pathways_career on public.education_pathways (career_id);

create or replace function public.touch_pathways_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end$$;

create trigger trg_pathways_updated_at
before update on public.education_pathways
for each row execute function public.touch_pathways_updated_at();

-- 4) career_mapping (weights from questions -> careers)
--    Positive weights increase affinity; negative decrease.
create table if not exists public.career_mapping (
  id bigserial primary key,
  question_id bigint not null references public.questionnaire(id) on delete cascade,
  career_id bigint not null references public.careers(id) on delete cascade,
  weight int not null default 1,
  constraint uq_career_mapping unique (question_id, career_id)
);

create index if not exists idx_career_mapping_q on public.career_mapping (question_id);
create index if not exists idx_career_mapping_c on public.career_mapping (career_id);

-- 5) responses (per-user answers)
--    answer: true for "Yes", false for "No"
create table if not exists public.responses (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id bigint not null references public.questionnaire(id) on delete cascade,
  answer boolean not null,
  created_at timestamptz not null default now(),
  constraint uq_user_question unique (user_id, question_id)
);

create index if not exists idx_responses_user on public.responses (user_id);
create index if not exists idx_responses_question on public.responses (question_id);

-- 6) user_results (optional cache of top matches)
--    The app can recompute via Edge Function; this table caches latest shortlist for UX speed.
create table if not exists public.user_results (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  career_id bigint not null references public.careers(id) on delete cascade,
  score numeric(10,4) not null,
  rank int not null,
  generated_at timestamptz not null default now(),
  constraint uq_user_results unique (user_id, career_id)
);

create index if not exists idx_user_results_user_rank on public.user_results (user_id, rank);

-- 7) export_jobs (track export requests and files)
create table if not exists public.export_jobs (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  format export_format not null default 'pdf',
  status text not null default 'queued', -- queued|processing|ready|failed
  storage_path text,                     -- e.g., 'exports/{user_id}/{job_id}.pdf'
  error_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_export_jobs_user on public.export_jobs (user_id);
create index if not exists idx_export_jobs_status on public.export_jobs (status);

create or replace function public.touch_export_jobs_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end$$;

create trigger trg_export_jobs_updated_at
before update on public.export_jobs
for each row execute function public.touch_export_jobs_updated_at();

-- ---------- VIEWS & MATCHING FUNCTION ----------
-- View: consolidate a user's positive answers (Yes) for scoring convenience.
create or replace view public.user_yes_answers as
select r.user_id, r.question_id
from public.responses r
where r.answer is true;

-- Function: compute career scores for a given user based on weights.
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

-- Optional: a materialized view to snapshot top N results per user (if you wish to refresh on demand)
-- create materialized view public.mv_user_top_results as
-- select
--   u.id as user_id,
--   (compute_career_scores(u.id)).*
-- from auth.users u;
-- Refresh as needed: refresh materialized view public.mv_user_top_results;

-- ---------- RLS (ROW-LEVEL SECURITY) ----------
-- Enable RLS on all user-data tables
alter table public.profiles enable row level security;
alter table public.responses enable row level security;
alter table public.user_results enable row level security;
alter table public.export_jobs enable row level security;

-- Read-only tables can remain open (or limited to authenticated):
alter table public.questionnaire enable row level security;
alter table public.careers enable row level security;
alter table public.education_pathways enable row level security;
alter table public.career_mapping enable row level security;

-- Policies: PROFILES (user can read/write their own profile)
drop policy if exists "profiles_self_rw" on public.profiles;
create policy "profiles_self_rw"
on public.profiles
using (id = auth.uid())
with check (id = auth.uid());

-- Policies: RESPONSES (each user manages only their own answers)
drop policy if exists "responses_user_rw" on public.responses;
create policy "responses_user_rw"
on public.responses
using (user_id = auth.uid())
with check (user_id = auth.uid());

-- Policies: USER_RESULTS (read/write own cache)
drop policy if exists "user_results_user_rw" on public.user_results;
create policy "user_results_user_rw"
on public.user_results
using (user_id = auth.uid())
with check (user_id = auth.uid());

-- Policies: EXPORT_JOBS (read/write own export jobs)
drop policy if exists "export_jobs_user_rw" on public.export_jobs;
create policy "export_jobs_user_rw"
on public.export_jobs
using (user_id = auth.uid())
with check (user_id = auth.uid());

-- Policies: PUBLIC READ for catalog tables (or restrict to authenticated users)
-- If you prefer authenticated-only reads, replace 'true' with 'auth.role() = 'authenticated''
drop policy if exists "questionnaire_read" on public.questionnaire;
create policy "questionnaire_read" on public.questionnaire for select using (true);

drop policy if exists "careers_read" on public.careers;
create policy "careers_read" on public.careers for select using (true);

drop policy if exists "education_pathways_read" on public.education_pathways;
create policy "education_pathways_read" on public.education_pathways for select using (true);

drop policy if exists "career_mapping_read" on public.career_mapping;
create policy "career_mapping_read" on public.career_mapping for select using (true);

-- (Admin write access to catalog tables should be done via service role key; no public write policies.)

-- ---------- OPTIONAL: HELPERS ----------
-- Helper view to return localized strings (select EN/FR based on input),
-- useful if you later query via SQL RPC.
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

-- ---------- SEED EXAMPLES (optional) ----------
-- Minimal seed for a few questions/careers to validate end-to-end
-- insert into public.questionnaire (question_text_en, question_text_fr, category, sort_order)
-- values
-- ('I like working with children.', 'J’aime travailler avec les enfants.', 'social', 10),
-- ('I like taking things apart and fixing them.', 'J’aime démonter et réparer des objets.', 'technical', 20);

-- insert into public.careers (title_en, title_fr, description_en, description_fr, teer, responsibilities, education_requirements, job_outlook)
-- values
-- ('Automotive Mechanic', 'Mécanicien(ne) automobile', 'Diagnose and repair vehicles.', 'Diagnostiquer et réparer des véhicules.', 3, '["Diagnostics","Repair"]'::jsonb, '["Apprenticeship","Trade cert"]'::jsonb, 'good'),
-- ('Primary School Teacher', 'Enseignant(e) au primaire', 'Guide children in their learning.', 'Accompagner des enfants dans leur apprentissage.', 1, '["Teaching","Lesson planning"]'::jsonb, '["Bachelor of Education"]'::jsonb, 'very_good');

-- insert into public.career_mapping (question_id, career_id, weight) values (1, 2, 2), (2, 1, 2);

-- Done.
