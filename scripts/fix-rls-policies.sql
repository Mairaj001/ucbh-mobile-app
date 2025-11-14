-- Fix RLS Policies for Questionnaire Response Saving
-- Run this in your Supabase SQL Editor

-- First, let's check current auth status
SELECT 
  'Current auth.uid():' as info,
  auth.uid() as current_user_id,
  auth.role() as current_role;

-- Check if there are any existing policies that might conflict
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename = 'responses';

-- Drop existing policies and recreate them to ensure they're correct
DROP POLICY IF EXISTS "responses_user_rw" ON public.responses;

-- Create a comprehensive policy for responses table
-- This allows authenticated users to INSERT, SELECT, UPDATE, and DELETE their own responses
CREATE POLICY "responses_user_access" 
ON public.responses
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- Also create a separate INSERT policy to be extra sure
CREATE POLICY "responses_user_insert" 
ON public.responses
FOR INSERT
TO authenticated
WITH CHECK (user_id = auth.uid());

-- Ensure RLS is enabled on the responses table
ALTER TABLE public.responses ENABLE ROW LEVEL SECURITY;

-- Grant necessary permissions to authenticated users
GRANT SELECT, INSERT, UPDATE, DELETE ON public.responses TO authenticated;

-- Verify the responses table structure
SELECT 
  'Table structure check:' as info,
  column_name,
  data_type,
  is_nullable
FROM information_schema.columns 
WHERE table_name = 'responses' 
AND table_schema = 'public'
ORDER BY ordinal_position;

-- Test the policy by checking if the current user can access the table
SELECT 
  'Policy test - can access responses:' as test,
  COUNT(*) as accessible_rows
FROM public.responses 
WHERE user_id = auth.uid() OR auth.uid() IS NULL;

-- Check final policy status
SELECT 
  'Final policy check:' as info,
  schemaname, 
  tablename, 
  policyname, 
  permissive, 
  roles, 
  cmd 
FROM pg_policies 
WHERE tablename = 'responses';
