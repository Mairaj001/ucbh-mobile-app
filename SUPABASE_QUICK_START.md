# 🚀 UCBH Career Guidance App - Supabase Quick Start

## ✅ Setup Complete!

Your Supabase setup is now complete with:

- ✅ **3 Migration Files** - Properly structured schema
- ✅ **Row Level Security** - Secure user data access
- ✅ **Seed Data** - 18 questions, 7 careers, 17 education pathways
- ✅ **TypeScript Types** - Auto-generated from schema
- ✅ **Helper Scripts** - Easy development commands

## 🎯 Quick Commands

### Start Development

```bash
npm run db:start    # Start local Supabase
npm run start       # Start Expo app
```

### Database Management

```bash
npm run db:studio   # Open Supabase Studio
npm run db:reset    # Reset with fresh data
npm run db:types    # Generate TypeScript types
npm run db:status   # Check services status
npm run db:stop     # Stop Supabase
```

## 🗄️ Your Database Schema

### Core Tables

- **profiles** - User information (linked to auth.users)
- **questionnaire** - Bilingual career assessment questions
- **careers** - Career profiles with TEER levels
- **career_mapping** - Question-to-career weights
- **responses** - User questionnaire answers
- **user_results** - Cached career match results
- **education_pathways** - Education programs
- **export_jobs** - Export request tracking

### Key Features

- **Bilingual Support** (EN/FR)
- **TEER Classification** (Canada's skill levels 0-5)
- **Career Matching Algorithm** with weighted responses
- **Secure RLS Policies** for user data protection
- **Education Pathway Links** to Canadian institutions

## 🔐 Environment Setup

1. Copy environment template:

   ```bash
   cp env.example .env.local
   ```

2. Update `.env.local` with your credentials:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-local-anon-key
   ```

## 📱 Example Usage

```typescript
import { supabase } from "@/lib/supabase";

// Get questions for questionnaire
const { data: questions } = await supabase
  .from("questionnaire")
  .select("*")
  .eq("is_active", true)
  .order("sort_order");

// Submit user answer
const { error } = await supabase.from("responses").upsert({
  user_id: user.id,
  question_id: questionId,
  answer: true,
});

// Get career recommendations
const { data: careers } = await supabase.rpc("compute_career_scores", {
  p_user_id: user.id,
});
```

## 🎨 Supabase Studio

Access your local database at: **http://localhost:54323**

Features available:

- Browse tables and data
- Run SQL queries
- Manage authentication
- View API documentation
- Monitor real-time subscriptions

## 📊 Sample Data Included

### Questions (18 total)

- Social: Working with children, helping people, teamwork
- Technical: Machines, tools, problem-solving
- Health: Medical situations, human body
- Organizational: Event planning, project management
- Creative: Art, design, expression
- IT/Network: Computers, programming, troubleshooting

### Careers (7 total)

- **TEER 1**: Primary Teacher, Nurse, Software Engineer
- **TEER 2**: Event Coordinator, Graphic Designer
- **TEER 3**: Automotive Technician, Network Technician

### Education Pathways (17 total)

From universities and colleges across Canada including:

- University of Toronto, McGill, UBC
- George Brown, Sheridan, BCIT
- SAIT, Centennial, Red River

## 🚀 Next Steps

1. **Start the services**:

   ```bash
   npm run db:start
   npm run start
   ```

2. **Build your app screens**:

   - Authentication flow
   - Questionnaire interface
   - Career results display
   - Education pathway browser

3. **Deploy to production**:
   - Create Supabase project
   - Push migrations
   - Update environment variables

## 🛠️ Troubleshooting

**Common Issues:**

- **Can't connect**: Ensure Supabase is running (`npm run db:status`)
- **Migration errors**: Check syntax in migration files
- **Type errors**: Regenerate types (`npm run db:types`)
- **Auth issues**: Verify RLS policies and user session

**Get Help:**

- Check Supabase Studio logs
- Review `docs/SUPABASE_SETUP.md` for detailed guide
- Run `node scripts/supabase-dev.js help` for commands

---

🎉 **Your UCBH Career Guidance App database is ready!** Start building your React Native interface with confidence knowing your backend is secure, scalable, and properly structured.
