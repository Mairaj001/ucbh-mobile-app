-- ==============================================
-- UCBH Career Guidance App - Fix Existing Users Migration
-- ==============================================
-- This migration fixes existing users who might be missing profiles

-- First, let's ensure the profiles table exists and has the right structure
do $$
begin
  -- Create profiles table if it doesn't exist
  if not exists (select 1 from information_schema.tables where table_name = 'profiles') then
    create table public.profiles (
      id uuid primary key references auth.users(id) on delete cascade,
      full_name text,
      language_preference text check (language_preference in ('EN','FR')) default 'EN',
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now()
    );
  end if;
end $$;

-- Create profiles for any existing users who don't have them
insert into public.profiles (id, full_name, language_preference, created_at, updated_at)
select 
  u.id,
  coalesce(u.raw_user_meta_data->>'username', u.raw_user_meta_data->>'full_name', ''),
  'EN',
  u.created_at,
  u.created_at
from auth.users u
left join public.profiles p on u.id = p.id
where p.id is null
on conflict (id) do nothing;

-- Update any profiles with null language_preference
update public.profiles 
set language_preference = 'EN' 
where language_preference is null;

-- Ensure all profiles have required fields
update public.profiles 
set 
  full_name = coalesce(full_name, ''),
  language_preference = coalesce(language_preference, 'EN')
where full_name is null or language_preference is null;

-- Add any missing indexes
create index if not exists idx_profiles_id on public.profiles (id);
create index if not exists idx_profiles_language on public.profiles (language_preference);

-- Grant proper permissions
grant usage on schema public to authenticated;
grant all on public.profiles to authenticated;

-- Enable RLS on profiles table
alter table public.profiles enable row level security;

-- Create RLS policy for profiles
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- Create a function to ensure profile exists for any user
create or replace function public.ensure_user_profile()
returns trigger as $$
begin
  -- Check if profile exists
  if not exists (select 1 from public.profiles where id = new.id) then
    -- Create profile
    insert into public.profiles (id, full_name, language_preference)
    values (
      new.id,
      coalesce(new.raw_user_meta_data->>'username', new.raw_user_meta_data->>'full_name', ''),
      'EN'
    );
  end if;
  
  return new;
end;
$$ language plpgsql security definer;

-- Create trigger to ensure profile exists
drop trigger if exists ensure_profile_on_user_create on auth.users;
create trigger ensure_profile_on_user_create
  after insert on auth.users
  for each row execute function public.ensure_user_profile();

-- Also trigger on update to handle cases where user metadata changes
drop trigger if exists ensure_profile_on_user_update on auth.users;
create trigger ensure_profile_on_user_update
  after update on auth.users
  for each row execute function public.ensure_user_profile();

-- Add comments
comment on function public.ensure_user_profile is 'Ensures a profile exists for every user';
comment on table public.profiles is 'User profiles with language preferences';

-- Verify the setup
do $$
declare
  user_count integer;
  profile_count integer;
begin
  select count(*) into user_count from auth.users;
  select count(*) into profile_count from public.profiles;
  
  raise notice 'Users: %, Profiles: %', user_count, profile_count;
  
  if user_count != profile_count then
    raise warning 'User count does not match profile count!';
  end if;
end $$;



-- 1. Create function that inserts into profiles when a new user is created
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, language_preference)
  values (
    new.id,
    new.raw_user_meta_data->>'username', -- pull username if passed in metadata
    'EN' -- default language preference
  );
  return new;
end;
$$;

-- 2. Create trigger on auth.users
create trigger on_auth_user_created
after insert on auth.users
for each row
execute procedure public.handle_new_user();
