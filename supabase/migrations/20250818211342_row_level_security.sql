-- ==============================================
-- UCBH Career Guidance App - Row Level Security Migration
-- ==============================================

-- ---------- ENABLE ROW LEVEL SECURITY ----------

-- Enable RLS on all user-data tables
alter table public.profiles enable row level security;
alter table public.responses enable row level security;
alter table public.user_results enable row level security;
alter table public.export_jobs enable row level security;

-- Enable RLS on read-only catalog tables (optional - can be left open for public read)
alter table public.questionnaire enable row level security;
alter table public.careers enable row level security;
alter table public.education_pathways enable row level security;
alter table public.career_mapping enable row level security;

-- ---------- USER DATA POLICIES ----------

-- Policies: PROFILES (user can read/write their own profile)
drop policy if exists "profiles_self_rw" on public.profiles;
create policy "profiles_self_rw"
on public.profiles
for all using (id = auth.uid())
with check (id = auth.uid());

-- Policies: RESPONSES (each user manages only their own answers)
drop policy if exists "responses_user_rw" on public.responses;
create policy "responses_user_rw"
on public.responses
for all using (user_id = auth.uid())
with check (user_id = auth.uid());

-- Policies: USER_RESULTS (read/write own cached results)
drop policy if exists "user_results_user_rw" on public.user_results;
create policy "user_results_user_rw"
on public.user_results
for all using (user_id = auth.uid())
with check (user_id = auth.uid());

-- Policies: EXPORT_JOBS (read/write own export jobs)
drop policy if exists "export_jobs_user_rw" on public.export_jobs;
create policy "export_jobs_user_rw"
on public.export_jobs
for all using (user_id = auth.uid())
with check (user_id = auth.uid());

-- ---------- PUBLIC READ POLICIES ----------
-- For catalog tables that should be readable by all authenticated users
-- Note: If you prefer unauthenticated access, replace 'auth.role() = 'authenticated'' with 'true'

-- Questionnaire: readable by all (for taking the questionnaire)
drop policy if exists "questionnaire_read" on public.questionnaire;
create policy "questionnaire_read" 
on public.questionnaire 
for select using (auth.role() = 'authenticated');

-- Careers: readable by all (for viewing career information)
drop policy if exists "careers_read" on public.careers;
create policy "careers_read" 
on public.careers 
for select using (auth.role() = 'authenticated');

-- Education pathways: readable by all (for viewing education options)
drop policy if exists "education_pathways_read" on public.education_pathways;
create policy "education_pathways_read" 
on public.education_pathways 
for select using (auth.role() = 'authenticated');

-- Career mapping: readable by all (needed for the matching algorithm)
drop policy if exists "career_mapping_read" on public.career_mapping;
create policy "career_mapping_read" 
on public.career_mapping 
for select using (auth.role() = 'authenticated');

-- Note: Admin write access to catalog tables should be done via service role key
-- No public write policies are created for questionnaire, careers, education_pathways, or career_mapping
