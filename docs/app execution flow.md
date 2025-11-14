Got it ✅ You want me to break down the **entire app execution flow** in
detail, including **bottom navigation (tab bar)** and **all the major
screens** one by one --- basically the full app structure.

Here's the **complete walkthrough of the UCBH Career Guidance App (MVP
version from your PRD):**

**📱 App Execution Flow (Screen by Screen)**

**A. Entry Flow**

1.  **Splash Screen**
    -   App logo + tagline (short fade animation).
    -   Automatically moves to **Language Selection**.

2.  **Language Selection Screen**
    -   Options: **English / Français**.
    -   **CRITICAL**: Language selection happens BEFORE authentication.
    -   User selects preferred language for the entire app experience.
    -   Selection applies to all subsequent screens including auth.

3.  **Introduction / Onboarding Screen**
    -   Explains: *"Answer simple questions → Discover careers → See
        training options."*
    -   CTA: **Get Started** → moves to login/signup.

**B. Authentication Flow (Post-Language Selection)**

4.  **Login / Signup Screen**
    -   **IMPORTANT**: These screens now display in the user's selected language.
    -   Options:
        -   Sign up (email + password or Google/Apple).
        -   Login for returning users.
    -   Supabase handles auth + session persistence.
    -   All UI text, placeholders, and buttons are localized.

5.  **Profile Setup (Optional MVP Step)**
    -   Enter: Name, Age, Education Level.
    -   Used for tailoring recommendations (future AI enhancement).
    -   **Language**: All form fields and instructions in selected language.

**C. Main App Layout (Post-Login)**

The app uses a **Bottom Navigation Bar** with **4 main tabs**:

**🔽 Bottom Bar Tabs:**

1.  **Home** 🏠
    -   Default tab after login.
    -   Quick access to start questionnaire or continue progress.
    -   Highlights saved careers, tips, or "Resume last activity."
    -   **Language**: All content in user's selected language.

2.  **Discover** 🔍
    -   Explore career profiles manually (search or browse by TEER
        category).
    -   Each profile has: responsibilities, TEER level, training
        requirements, outlook.
    -   Useful if the user wants to skip questionnaire and browse.
    -   **Language**: Career titles, descriptions, and categories localized.

3.  **Dashboard** 📊
    -   Personalized results area.
    -   Shows:
        -   Careers matched from questionnaire.
        -   Saved/exported careers.
        -   Progress tracking (e.g., "You've completed 60% of the
            questionnaire").
    -   Export/share results with counselor.
    -   **Language**: All dashboard text and metrics localized.

4.  **Settings / Profile** ⚙️
    -   Manage account info (name, email).
    -   Change **Language** (EN/FR) - can switch anytime.
    -   Logout option.
    -   **Language**: Settings interface in current language.

**D. Core User Journey**

6.  **Questionnaire Screens**
    -   Accessed via **Home → Start Questionnaire**.
    -   Yes/No questions, one per screen.
    -   Large buttons for accessibility.
    -   Progress bar at top.
    -   **Language**: All questions and UI elements in selected language.

7.  **Career Suggestions (Post-Questionnaire)**
    -   Auto-generated shortlist of careers.
    -   Each card shows:
        -   Job Title + TEER code (localized).
        -   Icon/image of profession.
        -   "View Details" button (localized).
    -   **Language**: Career titles and descriptions in user's language.

8.  **Career Details Screen**
    -   Opens when user clicks on a career suggestion.
    -   Sections:
        -   Overview (localized).
        -   Responsibilities (localized).
        -   Education Pathway (localized).
        -   Job Outlook (localized).
    -   Button to **Save Career** (localized text).
    -   **Language**: Complete career information in selected language.

9.  **Results Dashboard**
    -   Displays:
        -   Saved careers (localized titles).
        -   Export option (PDF/email) with localized labels.
        -   Training program links (Canada-specific, localized).
    -   **Language**: All dashboard content in user's language.

**E. Extra User Actions**

10. **Export / Share Screen**
    -   User can generate a report of their results.
    -   Formats: PDF (download) or Share (email/WhatsApp).
    -   **Language**: Export interface and generated PDF in selected language.

11. **Notifications (Optional MVP)**
    -   Shown as banners/cards inside Home.
    -   Example: "New training program available for Healthcare Assistant."
    -   **Language**: All notifications in user's selected language.

**🧭 Overall App Execution (Step-by-Step)**

**CORRECTED FLOW:**
1.  **Splash → Language Selection → Auth Screens (in selected language) → Bottom Bar (Home).**

2.  **Home → Start Questionnaire → Answer Qs → Career Suggestions → Save
    Careers → Dashboard.**

3.  **Discover tab → Browse All Careers → View Details → Save to
    Dashboard.**

4.  **Dashboard tab → View Saved Careers → Export/Share → Done.**

5.  **Settings tab → Change Language / Manage Account / Logout.**

**🔑 Key Changes Made:**

-   **Language Selection FIRST**: Happens before any authentication.
-   **Auth Screens Localized**: Sign-in/Sign-up display in selected language.
-   **Consistent Language**: All subsequent screens maintain the selected language.
-   **Language Switching**: Users can change language anytime in Settings.
-   **Database Sync**: Language preference saved to user profile when authenticated.

**✅ This corrected flow ensures:**
-   Users see the app in their preferred language from the very beginning.
-   Authentication experience is fully localized.
-   Language preference persists across app sessions.
-   Seamless bilingual experience throughout the entire user journey.

Do you want me to **design the actual bottom navigation layout (with
icons + screen wireframes)** so you can visually see how Home, Discover,
Dashboard, and Settings will look?
