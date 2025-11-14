# 🌱 UCBH Sample Data Seeding Guide

## **What This Does**

The `supabase/seed-sample-data.sql` file contains professional sample data based on the UCBH Test Orientation document, including:

- ✅ **23 Questionnaire Questions** (covering 6 categories: social, technical, outdoor, creative, analytical, organizational)
- ✅ **17 Career Profiles** (matching careers from UCBH test: Mécanicien automobile, Cuisinier, etc.)
- ✅ **Career Mapping Logic** (connects question responses to career recommendations)
- ✅ **Education Pathways** (real Canadian institutions and programs)
- ✅ **TEER Classifications** (TEER 1-3 covering professional to skilled trades)

## **How to Run This Data**

### **Option 1: Via Supabase Dashboard (Recommended)**

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy the contents of `supabase/seed-sample-data.sql`
4. Paste and run the script
5. Check the output for confirmation messages

### **Option 2: Via Local SQL File**

If you have database access tools:

```bash
# Connect to your Supabase database and run:
psql -h your-db-host -U postgres -d postgres -f supabase/seed-sample-data.sql
```

## **What You'll Get**

### **📝 Questionnaire Questions**

Based on UCBH's 6 interest categories:

- **Social**: Working with children, helping others, leading groups
- **Technical**: Understanding machines, fixing things, building
- **Outdoor**: Working outside, plants/animals, environment
- **Creative**: Drawing, cooking, web design, content creation
- **Analytical**: Puzzles, research, understanding human body
- **Organizational**: Planning, managing, following procedures

### **🏢 Career Profiles**

Professional careers from the UCBH test:

- **TEER 1**: Primary School Teacher, Nurse, Web Developer, Cybersecurity Analyst, Social Worker
- **TEER 2**: Automotive Mechanic, Carpenter, Plumber, Network Technician, Pharmacy Technician, Graphic Designer, Horticulturist
- **TEER 3**: Cook, Personal Support Worker, Truck Driver, Administrative Assistant, Sales Representative

### **🎯 Smart Career Matching**

- Interest-based weights (social questions → social careers)
- Cross-category recommendations (lower weights)
- Realistic scoring algorithm

### **🎓 Education Pathways**

Real Canadian institutions:

- Georgian College (Automotive)
- George Brown College (Culinary)
- Seneca College (Programming)
- University of Toronto (Nursing)
- York University (Education)

## **Testing the Implementation**

After seeding:

1. **Answer Questions**: Go through the questionnaire, answer 10-15 questions
2. **View Results**: Complete questionnaire to see career recommendations
3. **Check Matching**: Verify that your answers produce logical career matches
4. **Test Details**: Click on individual careers to see full details

## **Expected Behavior**

- **Social Answers** → Teachers, Social Workers, PSWs rank higher
- **Technical Answers** → Mechanics, Carpenters, Plumbers rank higher
- **Creative Answers** → Graphic Designers, Cooks, Web Developers rank higher
- **Mix of Answers** → Balanced recommendations across categories

## **Verification Queries**

Run these in Supabase SQL Editor to verify the data:

```sql
-- Check questions were inserted
SELECT category, COUNT(*) as question_count
FROM public.questionnaire
WHERE is_active = true
GROUP BY category;

-- Check careers were inserted
SELECT teer, COUNT(*) as career_count
FROM public.careers
WHERE is_active = true
GROUP BY teer
ORDER BY teer;

-- Check career mappings exist
SELECT COUNT(*) as total_mappings
FROM public.career_mapping;

-- Test the scoring function
SELECT * FROM public.compute_career_scores('your-user-id-here');
```

---

## **🎉 Ready to Test!**

Your UCBH Career Guidance App now has:

- ✅ Complete questionnaire system
- ✅ Professional career database
- ✅ Smart matching algorithm
- ✅ Beautiful results interface
- ✅ Bilingual support (EN/FR)
- ✅ Real Canadian education pathways

**The app is now fully functional and ready for testing!** 🚀
