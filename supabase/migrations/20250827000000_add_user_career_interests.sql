-- Create table to persist per-user career interest selections
-- This enables filtering results to only careers the user marked as interested

create table if not exists public.user_career_interests (
    user_id uuid not null references auth.users(id) on delete cascade,
    career_id bigint not null references public.careers(id) on delete cascade,
    interested boolean not null,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    primary key (user_id, career_id)
);

-- Update timestamp trigger
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_user_career_interests_updated_at on public.user_career_interests;
create trigger trg_user_career_interests_updated_at
before update on public.user_career_interests
for each row execute procedure public.set_updated_at();

-- Enable Row Level Security
alter table public.user_career_interests enable row level security;

-- Policies: user can manage only their own rows
drop policy if exists "Users can view own interests" on public.user_career_interests;
create policy "Users can view own interests"
on public.user_career_interests for select
using (auth.uid() = user_id);

drop policy if exists "Users can upsert own interests" on public.user_career_interests;
create policy "Users can upsert own interests"
on public.user_career_interests for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update own interests" on public.user_career_interests;
create policy "Users can update own interests"
on public.user_career_interests for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own interests" on public.user_career_interests;
create policy "Users can delete own interests"
on public.user_career_interests for delete
using (auth.uid() = user_id);

-- Optional: helper function to upsert interest (convenience)
create or replace function public.set_career_interest(
  p_career_id bigint,
  p_interested boolean
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.user_career_interests (user_id, career_id, interested)
  values (auth.uid(), p_career_id, p_interested)
  on conflict (user_id, career_id)
  do update set interested = excluded.interested, updated_at = now();
end;
$$;

-- Grants for anon/authenticated as per Supabase defaults
-- (RLS governs actual access)

