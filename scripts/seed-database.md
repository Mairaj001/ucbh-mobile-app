# 📊 Database Seeding Instructions

## 🔄 How to Seed Your Supabase Database

Since you're using **cloud Supabase**, you need to run the seed script in your Supabase dashboard:

### **Step 1: Open Supabase Dashboard**

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Go to **SQL Editor** in the left sidebar

### **Step 2: Run the Seed Script**

1. Click **"New Query"**
2. Copy the entire contents of `supabase/seed.sql`
3. Paste it into the SQL editor
4. Click **"RUN"**

### **Step 3: Verify Data**

Run this query to check if the data was inserted:

```sql
-- Check questionnaire data
SELECT COUNT(*) as question_count FROM questionnaire;
SELECT * FROM questionnaire LIMIT 5;

-- Check careers data
SELECT COUNT(*) as career_count FROM careers;
SELECT title_en, title_fr FROM careers LIMIT 5;
```

### **Expected Results:**

- **Questions**: ~15 questions across different categories
- **Careers**: ~20+ career entries
- **Career Mapping**: Links between questions and careers

## 🚨 **Important Notes:**

1. **The questionnaire won't work without data** - you must seed the database first
2. **All questions have `is_active = true`** by default in the seed data
3. **Questions are ordered by `sort_order`** column
4. **Bilingual content** is included for both English and French

## 🔍 **Troubleshooting:**

If you get errors:

- Make sure your database schema is up to date
- Check that all tables exist: `questionnaire`, `careers`, `career_mapping`, etc.
- Verify foreign key constraints are working

## ✅ **After Seeding:**

Your questionnaire should work immediately with:

- ✅ Questions loading properly
- ✅ Bilingual text displaying
- ✅ Categories working
- ✅ Progress tracking functional

**Once seeded, restart your Expo app to test the questionnaire!** 🚀
