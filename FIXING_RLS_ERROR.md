# 🔒 **Fixing RLS (Row Level Security) Error**

## **🚨 Error:**

```
"new row violates row-level security policy for table 'responses'"
```

## **📋 Root Cause:**

The Supabase Row Level Security policy is blocking response inserts because:

1. The user authentication state might not match between your app and Supabase
2. The RLS policy needs to be updated/refreshed in your cloud database
3. User ID format mismatch

## **🔧 IMMEDIATE FIX - Run This in Supabase:**

### **Step 1: Open Supabase Dashboard**

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Go to **SQL Editor**

### **Step 2: Run the RLS Fix Script**

Copy and paste this entire script into SQL Editor and click **RUN**:

```sql
-- Fix RLS Policies for Questionnaire Response Saving

-- Check current auth status
SELECT
  'Current auth.uid():' as info,
  auth.uid() as current_user_id,
  auth.role() as current_role;

-- Drop existing conflicting policies
DROP POLICY IF EXISTS "responses_user_rw" ON public.responses;
DROP POLICY IF EXISTS "responses_user_access" ON public.responses;
DROP POLICY IF EXISTS "responses_user_insert" ON public.responses;

-- Create comprehensive policy for responses table
CREATE POLICY "responses_full_access"
ON public.responses
FOR ALL
TO authenticated
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- Ensure RLS is enabled
ALTER TABLE public.responses ENABLE ROW LEVEL SECURITY;

-- Grant necessary permissions
GRANT SELECT, INSERT, UPDATE, DELETE ON public.responses TO authenticated;
GRANT USAGE ON SEQUENCE responses_id_seq TO authenticated;

-- Verify the fix
SELECT
  'Policy verification:' as test,
  schemaname,
  tablename,
  policyname,
  roles,
  cmd
FROM pg_policies
WHERE tablename = 'responses';
```

### **Step 3: Test the Fix**

After running the script:

1. **Restart your Expo app** (`r` in terminal)
2. **Navigate to questionnaire**
3. **Try clicking Yes/No** on a question

## **🔍 Debug Information Added**

I've added comprehensive logging to help diagnose the issue. You'll now see:

```javascript
💾 Saving response: { userId: "...", questionId: 1, answer: true }
🔐 Supabase auth state: { supabaseUserId: "...", idsMatch: true }
📝 Creating new response with user ID: "..."
✅ Response saved successfully
```

## **🎯 Expected Results:**

### **✅ After Fix:**

- No more RLS policy errors
- Responses save successfully
- Progress tracking works
- You see success logs: `✅ Response saved successfully`

### **❌ If Still Failing:**

Check the logs for:

- User ID mismatch: `idsMatch: false`
- Authentication issues: `current_user_id: null`
- Policy conflicts: Multiple policies listed

## **🔄 Alternative Fix (If Above Doesn't Work):**

If the RLS policy fix doesn't work, try this **temporary workaround**:

```sql
-- TEMPORARY: Disable RLS for testing (NOT RECOMMENDED FOR PRODUCTION)
ALTER TABLE public.responses DISABLE ROW LEVEL SECURITY;

-- Test if responses work, then re-enable with:
-- ALTER TABLE public.responses ENABLE ROW LEVEL SECURITY;
```

**⚠️ Important:** Only use this for testing. Re-enable RLS for security.

## **🔐 Why This Happens:**

RLS policies ensure users can only access their own data. The error occurs when:

1. **Auth mismatch**: App user ID ≠ Supabase auth.uid()
2. **Policy gaps**: Missing INSERT permissions
3. **Session issues**: Stale authentication tokens

## **✅ Verification Steps:**

After applying the fix, verify:

1. **Check Auth State:**

   ```sql
   SELECT auth.uid(), auth.role();
   ```

2. **Test Insert Manually:**

   ```sql
   INSERT INTO responses (user_id, question_id, answer)
   VALUES (auth.uid(), 1, true);
   ```

3. **Verify Policy:**
   ```sql
   SELECT * FROM pg_policies WHERE tablename = 'responses';
   ```

## **🚀 Result:**

After running the RLS fix script, your questionnaire will work perfectly:

- ✅ **Save responses** - No more RLS errors
- ✅ **Track progress** - Real-time updates
- ✅ **Resume sessions** - Persistent state
- ✅ **Security maintained** - Proper user isolation

**The questionnaire system will be fully functional!** 🎉
