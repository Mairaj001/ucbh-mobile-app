## UCBH Mobile App – Project Index

This document indexes the project’s structure and explains how the main pieces fit together so new contributors can quickly orient themselves.

### Tech stack
- **Framework**: Expo + React Native, Expo Router (file-based navigation)
- **State**: Zustand (auth and questionnaire)
- **Backend**: Supabase (Auth, Postgres, RLS, Realtime)
- **Styling**: Tailwind (NativeWind) + global.css
- **i18n**: Custom provider with JSON translations

### App entry and navigation
- `app/_layout.tsx`: Global providers and route guards
  - Wraps app with `LanguageProvider` and theme provider
  - Initializes deep linking for Supabase password reset
  - Redirect rules:
    - First-time users → `language-selection`
    - Language chosen but unauthenticated → `(auth)/sign-in`
    - Authenticated users → `(tabs)`
- `app/(auth)/_layout.tsx`: Auth stack shell; redirects authenticated users to `(tabs)`
- `app/(tabs)/_layout.tsx`: App tab navigator
  - Tabs: `index` (Home), `explore`, `theme-demo` (Settings)
  - Uses `LanguageProvider` translation keys for tab titles
- Other routes
  - `app/language-selection.tsx`: First-time language setup screen
  - `app/questionnaire.tsx`: Questionnaire flow screen
  - `app/+not-found.tsx`: Fallback

### Authentication
- Store: `features/auth/auth.ts`
  - Zustand store managing `user`, `session`, `loading`, `error`
  - Actions: `initialize`, `register`, `login`, `logout`, profile update, password update, OTP verification/resend, password reset helpers
  - Listens to Supabase `onAuthStateChange` to keep state in sync
  - Handles edge case of missing `profiles` row by creating it and retrying user fetch
- Service: `services/supabase.ts`
  - Initializes Supabase client with `AsyncStorage`, `autoRefreshToken`, `persistSession`
  - Exposes helper functions: `signUp`, `signIn`, `signOut`, `getCurrentUser`, profile/password updates, password reset helpers
- Deep links: `hooks/useSupabaseDeepLinks.ts`
  - Handles `ucbh://reset-password` links and navigates to `/(auth)/forgot-screen` when a valid recovery session is detected
- Auth screens (under `app/(auth)/`): `sign-in.tsx`, `sign-up.tsx`, `otp-screen.tsx`, `forgot-screen.tsx`

### Internationalization (i18n)
- Provider: `lib/i18n/LanguageProvider.tsx`
- Initialization: `lib/i18n/index.ts` (imported in `app/_layout.tsx`)
- Data: `lib/i18n/translations/{en.json, fr.json}`
- Hook usage: `useLanguage()` provides `t()` and state like `isFirstTime`, used in navigation guards and UI labels

### UI components
- Themed primitives
  - `components/themed/ThemedText.tsx`, `components/themed/ThemedView.tsx`
  - Aliases: `components/ThemedText.tsx`, `components/ThemedView.tsx`
- Generic UI
  - `components/ui/{Button.tsx, Card.tsx, IconSymbol*.tsx, TabBarBackground*.tsx}`
  - `components/HapticTab.tsx`
- Layout helpers
  - `components/layout/{ResponsiveScreenWrapper.tsx, ScreenWrapper.tsx}`
- Home screen widgets
  - `components/home/{HomeHeader.tsx, QuickActions.tsx, ProgressCard.tsx, CareerMatches.tsx, RecentActivity.tsx}`
- Questionnaire widgets
  - `components/questionnaire/{QuestionCard.tsx, ProgressTracker.tsx, QuestionnaireNavigation.tsx, CompletionCelebration.tsx}`
- Misc
  - `components/ParallaxScrollView.tsx`, `components/Collapsible.tsx`, `components/ExternalLink.tsx`, `components/realtime/RealtimeIndicator.tsx`

### Screens
- Tabs
  - `app/(tabs)/index.tsx`: Home
  - `app/(tabs)/explore.tsx`: Discover content
  - `app/(tabs)/theme-demo.tsx`: Settings/theme demo
- Auth
  - `app/(auth)/{sign-in.tsx, sign-up.tsx, otp-screen.tsx, forgot-screen.tsx}`
- Onboarding
  - `app/language-selection.tsx`
- Questionnaire
  - `app/questionnaire.tsx`

### State management
- Auth: `features/auth/auth.ts` (see Authentication)
- Questionnaire: `stores/questionnaireStore.ts`
  - Persists progress via `zustand/middleware/persist`
  - Core state: questions, current index, responses (Map), session metadata
  - Actions: initialize, answer/skip, navigation (next/prev/jump), session lifecycle (start/update/pause/resume), complete/reset
  - Computed: current question, progress, navigation, completion status

### Hooks
- `hooks/useColorScheme.ts`, `hooks/useColorScheme.web.ts`: theme detection
- `hooks/useHomeData.ts`: data aggregation for home UI
- `hooks/useQuestionnaire.ts`: high-level questionnaire logic over the store
- `hooks/useRealtimeStatus.ts`: realtime connection indicator support
- `hooks/useSupabaseDeepLinks.ts`: deep link handling for auth flows
- `hooks/useThemeColor.ts`: color helpers tied to theme

### Constants and theming
- `constants/Colors.ts`, `constants/Theme.ts`: color palette and theme constants
- `THEME_SETUP_SUMMARY.md`, `THEME_GUIDE.md`: theme system docs

### Types
- `types/index.ts`: shared app types (includes `AuthState` consumed by auth store)
- `types/questionnaire.ts`: `Question`, `QuestionCategory`, `Questionnaire*` types
- `types/supabase.ts`: generated Supabase types for typed queries

### Supabase and data
- Client and helpers: `services/supabase.ts`
- Config: `supabase/config.toml`
- SQL migrations: `supabase/migrations/*.sql`
  - `*_initial_schema.sql`: base tables
  - `*_functions_and_triggers.sql`: DB functions and triggers
  - `*_row_level_security.sql`: RLS policies
  - `*_otp_functionality.sql`: OTP support
  - `*_fix_existing_users.sql`: Maint/repair
- Seeds: `supabase/seed.sql`, `docs/seed.sql`, and `docs/db.sql`
- Dev scripts: `scripts/supabase-dev.js`, `scripts/check-database.sql`, `scripts/fix-rls-policies.sql`, `scripts/reset-project.js`

### Documentation
- Execution flow: `docs/APP_EXECUTION_FLOW_CORRECTED.md`, `docs/app execution flow.md`
- Architecture: `docs/Architecture.md`, `README.md`, `Project Brief.md`, `Product Requirements Document.md`
- Feature docs: `AUTHENTICATION_REVIEW_COMPLETE.md`, `REALTIME_IMPLEMENTATION_COMPLETE.md`, `PERFORMANCE_OPTIMIZATION_COMPLETE.md`, `SCREEN_WRAPPER_IMPLEMENTATION.md`, `QUESTIONNAIRE_IMPLEMENTATION.md`, `LOCALIZATION_IMPLEMENTATION.md`, `SUPABASE_SETUP.md`, `SUPABASE_QUICK_START.md`, `TRANSLATION_IMPLEMENTATION_SUMMARY.md`, `SCHEMA_COLUMN_ERROR_FIXED.md`, `FIXING_RLS_ERROR.md`, `HOME_SCREEN_IMPLEMENTATION.md`, `THEME_SETUP_SUMMARY.md`

### Configuration and tooling
- `app.json`: Expo config
- `babel.config.js`, `metro.config.js`, `tsconfig.json`
- `eslint.config.js`
- `tailwind.config.js`, `nativewind-env.d.ts`
- `env.example`: required environment variables

### Getting started essentials
- Copy environment variables
  - Set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` (see `env.example`)
- Run Supabase locally or point to remote; apply migrations under `supabase/migrations/`
- Start app: `npx expo start`

### High-level flows
- First run / onboarding
  1) `LanguageProvider` determines `isFirstTime`
  2) `AuthContextProvider` in `app/_layout.tsx` routes to `language-selection`
  3) After language selection, unauthenticated users get routed to `(auth)/sign-in`
- Authentication
  - Actions live in `features/auth/auth.ts`, UI under `app/(auth)/`
  - Store listens to Supabase auth state changes and populates app user/session
  - Redirects on successful sign-in to `(tabs)`
- Deep links (password reset)
  - `useSupabaseDeepLinks` listens to `reset-password` URLs
  - On valid recovery session, navigates to `/(auth)/forgot-screen`
- Questionnaire
  - Store in `stores/questionnaireStore.ts` manages questions, responses, and progress
  - Screen `app/questionnaire.tsx` composes questionnaire UI components

### Directory-by-directory index
- `app/`: Route files and layout shells
  - `(auth)/`: Auth stack screens and layout
  - `(tabs)/`: Tabbed app screens and layout
  - `language-selection.tsx`, `questionnaire.tsx`, `+not-found.tsx`
- `components/`: Reusable UI and feature components
  - `home/`, `questionnaire/`, `layout/`, `navigation/`, `realtime/`, `themed/`, `ui/`
- `constants/`: Theme and color constants
- `features/`: Feature-level state and logic (`auth/`)
- `hooks/`: Reusable hooks (theme, data, questionnaire, realtime, deep links)
- `lib/i18n/`: i18n setup and translations
- `services/`: External service clients (Supabase)
- `stores/`: App-level stores (questionnaire)
- `supabase/`: DB migrations, config, and seed
- `types/`: TypeScript type definitions shared across app
- `scripts/`: Dev and DB utility scripts
- `docs/`: Architecture, feature summaries, and this index

---
This index should be kept up to date as routes, stores, or services evolve.


