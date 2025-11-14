**🏗️ System Architecture Document -- UCBH Professional Orientation App**

*(Updated to reflect Supabase-native APIs & Functions)*

**1. System Overview**

The UCBH Career Guidance App is a **cross-platform mobile application**
(React Native) that uses **Supabase as Backend-as-a-Service (BaaS)**.

-   **Frontend** (React Native + TypeScript) → delivers the bilingual
    user interface (EN/FR).

-   **Backend (Supabase)** → provides authentication, database, storage,
    and **auto-generated REST/GraphQL APIs**.

-   **Business Logic** (Career Matching, Export) → implemented using
    **Supabase Edge Functions** (serverless APIs).

👉 This eliminates the need for a custom backend server.

**2. High-Level Architecture**

┌───────────────────────────────┐

│ Mobile Client │

│ React Native (EN/FR UI) │

│ │

│ - Questionnaire UI │

│ - Career Results Dashboard │

│ - Save/Export Module │

└──────────────┬────────────────┘

│

Supabase Client SDK

│

┌───────────────────────────────┐

│ Supabase BaaS │

│ - Auth (social/email) │

│ - Postgres DB (career data) │

│ - Auto REST/GraphQL API │

│ - Row-Level Security (RLS) │

│ - Storage (career assets) │

│ - Edge Functions (custom) │

└───────────────────────────────┘

**3. Data Model (PostgreSQL in Supabase)**

**Core Tables**

-   **users**: profile & preferences.

-   **questionnaire**: bilingual questions.

-   **responses**: user answers (linked to users).

-   **careers**: profession data (title, TEER, description, outlook).

-   **career_mapping**: mapping of questions → careers (weighted).

-   **education_pathways**: training programs linked to careers.

**4. API & Data Access Strategy**

**Supabase Auto-Generated APIs (Direct SDK Access)**

-   **Questions** → GET /rest/v1/questionnaire

-   **Responses** → POST /rest/v1/responses (linked to user via RLS)

-   **Careers** → GET /rest/v1/careers

-   **Education Pathways** → GET /rest/v1/education_pathways

These come **out of the box** with Supabase. React Native uses the
Supabase client SDK to interact with them securely.

**Supabase Edge Functions (Custom Business Logic APIs)**

Certain features need custom logic beyond CRUD:

1.  **Career Matching**

    -   Endpoint: /functions/v1/match-careers

    -   Input: user_id

    -   Logic: fetch responses, apply weighted scoring via
        career_mapping, return sorted career list.

2.  **Results Export**

    -   Endpoint: /functions/v1/export-results

    -   Input: user_id, format (PDF/CSV)

    -   Logic: generate report, store securely, return signed URL.

3.  **(Future)** AI Recommendations

    -   Endpoint: /functions/v1/recommend-ai

    -   Input: user_id, interest profile

    -   Logic: ML model to enhance career suggestions.

**5. Authentication & Security**

-   **Supabase Auth**: supports email/password + OAuth (Google,
    Facebook).

-   **JWT tokens**: secure client communication.

-   **Row-Level Security (RLS)**: ensures each user only sees their own
    responses/results.

-   **Access Control**:

    -   responses table restricted by user_id.

    -   careers, education_pathways open for read-only queries.

-   **Exported Reports**: accessed via short-lived signed URLs.

**6. Scalability & Maintainability**

-   **Database Scalability**: PostgreSQL schema is normalized; new
    careers/TEER levels can be added without schema redesign.

-   **Function Scalability**: business logic is modularized in Supabase
    Functions (can migrate heavy logic to Node.js microservices if
    needed later).

-   **Offline Readiness**: future local caching (SQLite) for
    questionnaire responses.

-   **Internationalization**: translations stored in DB; scalable to
    more languages beyond EN/FR.

**7. DevOps & Deployment**

-   **Version Control**: GitHub repo (frontend + Supabase migrations).

-   **CI/CD**: GitHub Actions to deploy Supabase migrations & test
    functions.

-   **App Distribution**:

    -   Android: Google Play Store.

    -   iOS: Apple App Store.

-   **Testing**:

    -   Unit: Jest (React Native) + Supabase mocks.

    -   Integration: API contract validation for Edge Functions.

    -   E2E: Detox for mobile flows.

**8. Risks & Mitigations**

-   **Supabase Lock-in** → Mitigation: keep business logic in modular
    functions (portable).

-   **Data Freshness (TEER)** → Mitigation: schedule cron job/Edge
    Function to refresh job market & TEER data.

-   **Multi-language Growth** → Mitigation: translation keys instead of
    hard-coded text.

✅ This refined architecture shows clearly:

-   **CRUD operations** → handled via **Supabase auto APIs**.

-   **Custom logic** → handled via **Supabase Edge Functions**.

-   No need for a **separate backend service**.
