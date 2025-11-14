**📑 Product Requirements Document (PRD) -- UCBH Professional
Orientation App**

**1. Executive Summary**

The **UCBH Career Guidance App** is a **bilingual (English/French)
career orientation tool** designed to support **newcomers, young adults,
and career changers** in exploring professions in Canada. Through a
**Yes/No questionnaire** linked to the official **TEER job
classification system**, users receive **personalized career
recommendations, education pathways, and job outlook insights**.

The MVP will deliver a mobile-first experience with **career discovery,
career profiles, and a personalized results dashboard**.

**2. Goals & Objectives**

**Primary Goals**

-   Help users **discover careers** based on their interests.

-   Map career options to **TEER classifications** for Canadian labor
    market relevance.

-   Provide **bilingual accessibility** (English/French).

-   Offer **educational pathways** linking to training programs and
    certifications in Canada.

**Secondary Goals**

-   Enable **career counselors, schools, and settlement services** to
    use the app as a structured guidance tool.

-   Build a scalable foundation for **future AI-powered
    recommendations**.

**3. Target Users & Personas**

**Personas**

1.  **Newcomer to Canada (Ahmed, 28)**

    -   Needs quick, structured guidance on which professions match his
        interests.

    -   Barriers: language, unfamiliarity with TEER system, lack of
        local job market knowledge.

2.  **High School Student (Sophie, 16)**

    -   Exploring study fields for college.

    -   Wants engaging, clear guidance in both English and French.

3.  **Career Changer (Marie, 40)**

    -   Looking to switch from hospitality to healthcare.

    -   Needs clarity on training requirements and realistic job
        outlooks.

**4. Scope**

**In-Scope (MVP)**

-   **Bilingual questionnaire** (Yes/No format).

-   **Career profiles** with TEER classification, responsibilities,
    education, job outlook.

-   **Personalized results dashboard** (career shortlist, save/export).

-   **Educational pathway integration** (links to
    programs/certifications).

-   **Authentication & progress tracking** via Supabase.

**Out-of-Scope (Future Enhancements)**

-   AI-powered personalized recommendations.

-   Offline-first capabilities.

-   Partnerships with schools/universities for direct enrollment.

-   Advanced analytics dashboards.

**5. User Stories & Flows**

**Core User Stories**

-   *As a newcomer, I want to answer a simple bilingual questionnaire so
    that I can discover career paths aligned with my interests.*

-   *As a student, I want to see clear career profiles with education
    requirements so I can choose my study program wisely.*

-   *As a career changer, I want to filter job recommendations by TEER
    level so I can target realistic retraining opportunities.*

-   *As a user, I want to save/export my results so I can review them
    with a counselor or family.*

**User Flow (MVP)**

1.  **Language Selection** → English/French.

2.  **Introduction Screen** → explains process.

3.  **Yes/No Questionnaire** → interest-based assessment.

4.  **Career Suggestions** → mapped to TEER, presented with details.

5.  **Results Dashboard** → shortlist + save/export options.

6.  **Optional Links** → education/training programs in Canada.

**6. Features**

**MVP Features**

-   **Bilingual onboarding & questionnaire**.

-   **Career matching engine** (Yes/No logic mapped to careers).

-   **Career profiles** (responsibilities, TEER, training, outlook).

-   **Personalized dashboard** with save/export.

-   **Authentication** (email/social login).

**Future Features**

-   AI-powered **personalized recommendations** (interest clustering,
    career prediction).

-   **Offline capability** (local data caching).

-   **Partnership modules** (schools, universities, immigrant services).

-   **Gamification** (progress badges, milestones).

**7. Success Metrics**

-   **User Engagement**: % of users completing the questionnaire.

-   **Career Match Relevance**: % of users saving/exporting results.

-   **Adoption**: \# of downloads from newcomer agencies & schools.

-   **Retention**: % of users returning within 30 days.

-   **Market Impact**: \# of institutional partnerships.

**8. Dependencies & Risks**

**Dependencies**

-   Supabase (backend, auth, database).

-   Up-to-date **TEER classification data**.

-   Accurate Canadian labor market data.

**Risks**

-   **Data freshness risk** → outdated TEER/job outlooks may reduce
    trust.

-   **Platform lock-in** → reliance on Supabase for core backend
    services.

-   **Adoption risk** → requires outreach to schools/settlement agencies
    for institutional adoption.

**9. Timeline & Milestones**

**Phase 1 (Weeks 1--2)**

-   Finalize questionnaire content & TEER mappings.

-   UX/UI wireframes (EN/FR).

**Phase 2 (Weeks 3--6)**

-   Build frontend (React Native).

-   Set up Supabase backend (auth, PostgreSQL schema).

**Phase 3 (Weeks 7--10)**

-   Integrate career profiles & dashboard.

-   Implement bilingual support.

**Phase 4 (Weeks 11--12)**

-   Testing (functional, bilingual QA, security).

-   MVP deployment
