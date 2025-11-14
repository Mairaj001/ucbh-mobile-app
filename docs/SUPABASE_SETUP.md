# 🚀 UCBH Career Guidance App - Supabase Setup Guide

This guide will help you set up Supabase for the UCBH Career Guidance App with proper migrations, Row Level Security, and TypeScript types.

## 📋 Prerequisites

- Node.js 18+ and npm
- Git
- A Supabase account (for production deployment)

## 🏗️ Project Structure

Your Supabase setup includes:

```
supabase/
├── config.toml              # Supabase configuration
├── migrations/              # Database migrations
│   ├── 20250818211027_initial_schema.sql
│   ├── 20250818211255_functions_and_triggers.sql
│   └── 20250818211342_row_level_security.sql
└── seed.sql                 # Initial seed data

lib/
└── supabase.ts             # Supabase client configuration

types/
└── supabase.ts             # TypeScript database types
```

## 🗄️ Database Schema Overview

### Core Features

- **Bilingual Support**: All content supports English and French (EN/FR)
- **TEER Classification**: Canada's skill level system (0-5)
- **Career Matching**: Weighted questionnaire responses to career suggestions
- **Row Level Security**: Secure user data access
- **Education Pathways**: Links to relevant education programs
- **Export Functionality**: PDF/CSV results export

### Main Tables

1. **profiles** - User profile information
2. **questionnaire** - Bilingual career assessment questions
3. **careers** - Career information with TEER levels
4. **career_mapping** - Question-to-career weight mappings
5. **responses** - User answers to questionnaire
6. **user_results** - Cached career match results
7. **education_pathways** - Education programs linked to careers
8. **export_jobs** - Export request tracking

## 🚀 Local Development Setup

### 1. Install Dependencies

```bash
npm install @supabase/supabase-js react-native-url-polyfill
```

### 2. Start Local Supabase

```bash
npx supabase start
```

This will:

- Start PostgreSQL database
- Run all migrations
- Seed initial data
- Start Supabase Studio on http://localhost:54323

### 3. Environment Configuration

Create `.env.local` file:

```env
# For local development
EXPO_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-local-anon-key

# Optional: For Supabase AI features
OPENAI_API_KEY=your-openai-api-key
```

Get your local anon key from the Supabase start output or Studio.

### 4. Generate TypeScript Types

```bash
npx supabase gen types typescript --local > types/supabase.ts
```

### 5. Test Your Setup

Create a simple test component:

```typescript
import { supabase } from "@/lib/supabase";

// Test connection
const testConnection = async () => {
  const { data, error } = await supabase
    .from("questionnaire")
    .select("*")
    .limit(1);

  console.log("Connection test:", { data, error });
};
```

## 🌐 Production Deployment

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Wait for database to be ready

### 2. Link Local Project

```bash
npx supabase login
npx supabase link --project-ref your-project-ref
```

### 3. Deploy Migrations

```bash
npx supabase db push
```

### 4. Update Environment Variables

Update `.env.local` with production values:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-production-anon-key
```

## 🔐 Authentication Setup

The schema includes user profiles that link to Supabase Auth. To enable authentication:

### 1. Configure Auth Settings

In your Supabase dashboard:

- Go to Authentication → Settings
- Configure your site URL
- Set up email templates (optional)
- Enable social providers (optional)

### 2. Row Level Security

RLS is already configured with policies that:

- Users can only access their own data
- Public read access to questionnaire/career data
- Secure export job tracking

## 📊 Seed Data

The setup includes comprehensive seed data:

- **18 sample questions** across 6 categories
- **7 career profiles** with TEER levels 1-3
- **17 education pathways** from various Canadian institutions
- **Career mapping weights** for the matching algorithm

## 🔧 Database Functions

### `compute_career_scores(user_id)`

Calculates career match scores based on user responses:

```sql
SELECT * FROM compute_career_scores('user-uuid');
```

### `career_localized(language)`

Returns localized career information:

```sql
SELECT * FROM career_localized('FR');
```

## 🛠️ Useful Commands

```bash
# Reset local database
npx supabase db reset

# View migration status
npx supabase migration list

# Create new migration
npx supabase migration new migration_name

# Generate types after schema changes
npx supabase gen types typescript --local > types/supabase.ts

# Stop local Supabase
npx supabase stop
```

## 📱 React Native Integration

### Example Usage

```typescript
import { supabase } from "@/lib/supabase";

// Get questionnaire questions
const getQuestions = async (language: "EN" | "FR") => {
  const { data, error } = await supabase
    .from("questionnaire")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");

  return data?.map((q) => ({
    id: q.id,
    text: language === "FR" ? q.question_text_fr : q.question_text_en,
    category: q.category,
  }));
};

// Submit user response
const submitResponse = async (questionId: number, answer: boolean) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase.from("responses").upsert({
    user_id: user.id,
    question_id: questionId,
    answer,
  });

  if (error) throw error;
};

// Get career recommendations
const getCareerRecommendations = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { data, error } = await supabase.rpc("compute_career_scores", {
    p_user_id: user.id,
  });

  return data;
};
```

## 🚨 Troubleshooting

### Common Issues

1. **Migration fails**: Check PostgreSQL logs in Supabase Studio
2. **Connection refused**: Ensure local Supabase is running
3. **Type errors**: Regenerate types after schema changes
4. **RLS denies access**: Check policies and user authentication

### Getting Help

- Check Supabase logs in Studio
- Review migration files for syntax errors
- Ensure environment variables are set correctly
- Test with simple queries first

## 🎯 Next Steps

1. ✅ **Database Setup Complete**
2. 🔄 **Create React Native Screens**
3. 🔄 **Implement Authentication**
4. 🔄 **Build Questionnaire Flow**
5. 🔄 **Create Career Results View**
6. 🔄 **Add Export Functionality**

Your Supabase database is now ready for the UCBH Career Guidance App! 🎉
