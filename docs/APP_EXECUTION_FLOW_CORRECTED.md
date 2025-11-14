# 🔄 **UCBH App Execution Flow - CORRECTED VERSION**

## **Overview**
This document outlines the **corrected app execution flow** where language selection happens **BEFORE** authentication, ensuring users see the app in their preferred language from the very beginning.

## **🚀 App Launch Sequence**

### **1. App Initialization**
```
Splash Screen → Language System Initialization → Language Selection
```

### **2. Language Selection (FIRST STEP)**
- **When**: Immediately after app launch for new users
- **Purpose**: Set user's preferred language for entire app experience
- **Options**: English (EN) / Français (FR)
- **Result**: Language preference stored locally and applied to all subsequent screens

### **3. Authentication Flow (Post-Language)**
```
Language Selection → Auth Screens (in selected language) → Main App
```

- **Sign In/Sign Up**: All text, placeholders, and buttons in selected language
- **Language Persistence**: Selected language maintained throughout auth process
- **Database Sync**: Language preference saved to user profile upon authentication

## **📱 Screen-by-Screen Flow**

### **Phase 1: Language & Authentication**
1. **Language Selection Screen**
   - Bilingual welcome message
   - Language options with flags
   - Device language detection
   - Continue button in selected language

2. **Authentication Screens**
   - **Sign In**: Email/password fields in selected language
   - **Sign Up**: Registration form in selected language
   - **Language**: All UI elements localized

### **Phase 2: Main Application**
3. **Main App Tabs** (all content in selected language)
   - **Home**: Welcome message, quick actions, progress
   - **Discover**: Career browsing, search, categories
   - **Dashboard**: Results, saved careers, exports
   - **Settings**: Account management, language switching

### **Phase 3: Core Features**
4. **Questionnaire Flow**
   - Questions displayed in selected language
   - Progress indicators localized
   - Results summary in user's language

5. **Career Exploration**
   - Career titles and descriptions localized
   - TEER classifications with local language
   - Education pathways in selected language

## **🔧 Technical Implementation**

### **Navigation Structure**
```
app/
├── _layout.tsx                 # Root with language provider
├── language-selection.tsx      # First screen for new users
├── (auth)/                     # Auth screens (localized)
│   ├── sign-in.tsx            # Login in selected language
│   └── sign-up.tsx            # Registration in selected language
└── (tabs)/                     # Main app (localized)
    ├── index.tsx              # Home screen
    ├── explore.tsx            # Career discovery
    └── theme-demo.tsx         # Settings
```

### **Language Provider Flow**
1. **Initialize**: Check if first-time user
2. **Language Selection**: User chooses EN/FR
3. **Store Preference**: Save to AsyncStorage
4. **Apply Language**: Update i18next and UI
5. **Navigate**: Redirect to auth screens
6. **Persist**: Maintain language across app sessions

### **State Management**
- **Language Context**: Global language state
- **AsyncStorage**: Persistent language preference
- **Supabase Sync**: Language preference in user profile
- **Real-time Updates**: Language changes reflect immediately

## **🎯 Key Benefits of Corrected Flow**

### **User Experience**
- ✅ **Immediate Localization**: Users see app in their language from start
- ✅ **Consistent Experience**: Language maintained throughout entire journey
- ✅ **No Language Confusion**: Auth screens match selected language
- ✅ **Accessibility**: Better experience for non-English speakers

### **Technical Benefits**
- ✅ **Cleaner Architecture**: Language set before any complex flows
- ✅ **Easier Testing**: Language state predictable from start
- ✅ **Better Performance**: No language switching during auth
- ✅ **Simplified Logic**: Clear separation of concerns

## **🔄 Language Switching**

### **When Can Users Change Language?**
- **Settings Tab**: Anytime after authentication
- **Immediate Effect**: Changes apply to all screens instantly
- **Persistent**: New preference saved and maintained

### **Language Change Process**
1. User navigates to Settings
2. Selects new language option
3. Language context updates immediately
4. All screens re-render with new language
5. Preference saved to storage and database

## **📋 Implementation Checklist**

### **✅ Completed**
- [x] Language provider with context
- [x] Language selection screen
- [x] Auth screens localization
- [x] Navigation flow correction
- [x] Language persistence

### **🚧 In Progress**
- [ ] Main app screens localization
- [ ] Questionnaire content localization
- [ ] Career data localization
- [ ] Export functionality localization

### **📝 Next Steps**
1. **Test Language Flow**: Verify language selection → auth → main app
2. **Localize Content**: Update remaining screens with language support
3. **Database Content**: Ensure career data supports both languages
4. **User Testing**: Validate bilingual experience end-to-end

## **🔍 Testing Scenarios**

### **New User Flow**
1. App launch → Language selection
2. Select French → Auth screens in French
3. Sign up → Main app in French
4. Verify all content in French

### **Returning User Flow**
1. App launch → Skip language selection
2. Direct to auth (in saved language)
3. Sign in → Main app in saved language
4. Verify language persistence

### **Language Switching**
1. In main app → Settings tab
2. Change language → Verify immediate update
3. Navigate between tabs → Confirm language consistency
4. Restart app → Verify language preference saved

---

**This corrected flow ensures a seamless, localized experience from the moment users first open the app, making the UCBH Career Guide truly accessible to both English and French speakers in Canada.**
