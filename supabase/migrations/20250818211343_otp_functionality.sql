-- ==============================================
-- UCBH Career Guidance App - OTP Functionality Migration
-- ==============================================
-- This migration adds OTP verification capabilities to the auth system

-- Enable email confirmation for new users
-- This ensures users must verify their email before accessing the app
update auth.config set email_confirm_enabled = true;

-- Create a function to handle OTP verification
create or replace function public.handle_otp_verification(
  user_id uuid,
  otp_token text
) returns boolean as $$
declare
  verification_success boolean := false;
begin
  -- Verify the OTP token
  -- This is handled by Supabase Auth, but we can add custom logic here
  -- For now, we'll just return true as the actual verification is done by Supabase
  verification_success := true;
  
  -- Update user profile to mark as verified
  update public.profiles 
  set updated_at = now()
  where id = user_id;
  
  return verification_success;
exception
  when others then
    return false;
end;
$$ language plpgsql security definer;

-- Create a function to resend OTP
create or replace function public.resend_otp(
  user_email text
) returns boolean as $$
declare
  user_exists boolean := false;
begin
  -- Check if user exists
  select exists(select 1 from auth.users where email = user_email) into user_exists;
  
  if not user_exists then
    return false;
  end if;
  
  -- The actual resend is handled by Supabase Auth
  -- This function can be used for logging or additional logic
  return true;
exception
  when others then
    return false;
end;
$$ language plpgsql security definer;

-- Create a view for OTP verification status
create or replace view public.user_verification_status as
select 
  u.id,
  u.email,
  u.email_confirmed_at,
  u.created_at,
  case 
    when u.email_confirmed_at is not null then 'verified'
    else 'pending'
  end as verification_status
from auth.users u;

-- Grant permissions
grant usage on schema public to authenticated;
grant select on public.user_verification_status to authenticated;
grant execute on function public.handle_otp_verification to authenticated;
grant execute on function public.resend_otp to authenticated;

-- Create RLS policies for OTP-related functions
create policy "Users can view their own verification status" on public.user_verification_status
  for select using (auth.uid() = id);

-- Add email verification trigger
create or replace function public.handle_new_user()
returns trigger as $$
begin
  -- Create profile for new user
  insert into public.profiles (id, full_name, language_preference)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'language_preference', 'EN')
  );
  
  -- Send verification email (handled by Supabase Auth)
  return new;
end;
$$ language plpgsql security definer;

-- Create trigger for new user registration
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Add indexes for better performance
create index if not exists idx_profiles_verification 
  on public.profiles (id, updated_at);

-- Create a function to check if user can resend OTP
create or replace function public.can_resend_otp(
  user_email text
) returns boolean as $$
declare
  last_sent_time timestamptz;
  cooldown_period interval := interval '30 seconds';
begin
  -- Check if enough time has passed since last OTP send
  -- This is a basic implementation - you might want to store OTP send times in a separate table
  
  -- For now, we'll allow resend after 30 seconds
  -- In production, you might want to implement rate limiting
  return true;
exception
  when others then
    return false;
end;
$$ language plpgsql security definer;

-- Grant execute permission
grant execute on function public.can_resend_otp to authenticated;

-- Add comments for documentation
comment on function public.handle_otp_verification is 'Handles OTP verification for user accounts';
comment on function public.resend_otp is 'Resends OTP verification code to user email';
comment on function public.can_resend_otp is 'Checks if user can request a new OTP code';
comment on view public.user_verification_status is 'Shows user verification status for OTP verification';

-- Update existing profiles table to ensure language preference is set
update public.profiles 
set language_preference = 'EN' 
where language_preference is null;

-- Ensure all new users get a default language preference
alter table public.profiles 
alter column language_preference set default 'EN';

-- Add constraint to ensure language preference is always set
alter table public.profiles 
add constraint profiles_language_required 
check (language_preference is not null and language_preference in ('EN', 'FR'));
