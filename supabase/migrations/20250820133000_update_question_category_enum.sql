-- Update question_category enum to include all required categories
-- Run this migration against your Supabase project (cloud)

ALTER TYPE public.question_category ADD VALUE IF NOT EXISTS 'social';
ALTER TYPE public.question_category ADD VALUE IF NOT EXISTS 'technical';
ALTER TYPE public.question_category ADD VALUE IF NOT EXISTS 'creative';
ALTER TYPE public.question_category ADD VALUE IF NOT EXISTS 'organizational';
ALTER TYPE public.question_category ADD VALUE IF NOT EXISTS 'outdoor';
ALTER TYPE public.question_category ADD VALUE IF NOT EXISTS 'health';
ALTER TYPE public.question_category ADD VALUE IF NOT EXISTS 'admin';
ALTER TYPE public.question_category ADD VALUE IF NOT EXISTS 'it_network';
ALTER TYPE public.question_category ADD VALUE IF NOT EXISTS 'cybersecurity';
ALTER TYPE public.question_category ADD VALUE IF NOT EXISTS 'trades';


