-- ==============================================
-- UCBH Career Guidance App - Initial Schema Migration
-- ==============================================
-- Requirements: Bilingual questionnaire + career profiles + TEER mapping
-- Stack: React Native + Supabase + PostgreSQL

-- Enable required extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ---------- CUSTOM TYPES & DOMAINS ----------

-- TEER levels: 0..5 (Canada's Training, Education, Experience and Responsibilities classification)
-- Using smallint with check constraint for maximum flexibility & sorting
create domain teer_level as smallint check (value between 0 and 5);

-- Category buckets for questions (aligned to career categories)
create type question_category as enum (
  'social', 
  'technical', 
  'creative', 
  'organizational', 
  'outdoor', 
  'health', 
  'admin', 
  'it_network', 
  'cybersecurity', 
  'trades'
);

-- Export formats for user results
create type export_format as enum ('pdf', 'csv');

-- Job outlook scale (optional career indicator)
create type outlook_level as enum ('poor', 'fair', 'good', 'very_good', 'excellent');

-- ---------- CORE TABLES ----------

-- User profiles (companion to auth.users)
-- Note: Supabase creates auth.users; we create a public profiles table referencing it
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  language_preference text check (language_preference in ('EN','FR')) default 'EN',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Questionnaire table (bilingual support)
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

-- Careers table (bilingual + TEER + structured JSON data)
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

-- Education pathways (linked to careers)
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

-- Career mapping (weights from questions to careers)
-- Positive weights increase affinity; negative weights decrease
create table if not exists public.career_mapping (
  id bigserial primary key,
  question_id bigint not null references public.questionnaire(id) on delete cascade,
  career_id bigint not null references public.careers(id) on delete cascade,
  weight int not null default 1,
  constraint uq_career_mapping unique (question_id, career_id)
);

-- User responses (per-user answers to questionnaire)
-- answer: true for "Yes", false for "No"
create table if not exists public.responses (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id bigint not null references public.questionnaire(id) on delete cascade,
  answer boolean not null,
  created_at timestamptz not null default now(),
  constraint uq_user_question unique (user_id, question_id)
);

-- User results (optional cache of top career matches)
-- The app can recompute via Edge Function; this table caches latest shortlist for UX speed
create table if not exists public.user_results (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  career_id bigint not null references public.careers(id) on delete cascade,
  score numeric(10,4) not null,
  rank int not null,
  generated_at timestamptz not null default now(),
  constraint uq_user_results unique (user_id, career_id)
);

-- Export jobs (track export requests and files)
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

-- ---------- INDEXES ----------

-- Questionnaire indexes
create index if not exists idx_questionnaire_active_order
  on public.questionnaire (is_active, sort_order);

-- Career indexes
create index if not exists idx_careers_teer_active 
  on public.careers (teer, is_active);
create index if not exists idx_careers_gin_responsibilities 
  on public.careers using gin (responsibilities jsonb_path_ops);
create index if not exists idx_careers_gin_education 
  on public.careers using gin (education_requirements jsonb_path_ops);

-- Education pathways indexes
create index if not exists idx_pathways_career 
  on public.education_pathways (career_id);

-- Career mapping indexes
create index if not exists idx_career_mapping_q 
  on public.career_mapping (question_id);
create index if not exists idx_career_mapping_c 
  on public.career_mapping (career_id);

-- Response indexes
create index if not exists idx_responses_user 
  on public.responses (user_id);
create index if not exists idx_responses_question 
  on public.responses (question_id);

-- User results indexes
create index if not exists idx_user_results_user_rank 
  on public.user_results (user_id, rank);

-- Export jobs indexes
create index if not exists idx_export_jobs_user 
  on public.export_jobs (user_id);
create index if not exists idx_export_jobs_status 
  on public.export_jobs (status);
