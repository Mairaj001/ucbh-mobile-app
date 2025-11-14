import AsyncStorage from "@react-native-async-storage/async-storage";
import { getLocales } from "expo-localization";
import React, {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { useTranslation } from "react-i18next";

import { supabase } from "@/services/supabase";
import {
  I18nLanguage,
  SupportedLanguage,
  changeI18nLanguage,
  convertToDbLanguage,
  convertToI18nLanguage,
  getDeviceLanguage,
} from "./index";

// Storage keys
const STORAGE_KEYS = {
  LANGUAGE_PREFERENCE: "language_preference",
  FIRST_TIME_USER: "first_time_user",
} as const;

// Context types
interface LanguageContextType {
  // Current language states
  language: SupportedLanguage;
  i18nLanguage: I18nLanguage;
  isInitialized: boolean;
  isFirstTime: boolean;

  // Device information
  deviceLanguage: I18nLanguage;
  deviceLocale: any;

  // Language change methods
  changeLanguage: (
    language: SupportedLanguage,
    source?: "first-time" | "toggle" | "settings"
  ) => Promise<void>;
  setFirstTimeComplete: () => Promise<void>;

  // Translation function
  t: (key: string, options?: any) => string;

  // Helper methods
  getLocalizedText: (textEn: string, textFr: string) => string;
  isLanguageSupported: (languageCode: string) => boolean;
}

// Create context
const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

// Provider props
interface LanguageProviderProps {
  children: ReactNode;
}

// Main provider component
export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
}) => {
  // State
  const [language, setLanguage] = useState<SupportedLanguage>("EN");
  const [isInitialized, setIsInitialized] = useState(false);
  const [isFirstTime, setIsFirstTime] = useState(true);

  // i18next hook
  const { t, i18n } = useTranslation();

  // Device locale information
  const deviceLocale = getLocales()[0];
  const deviceLanguage = getDeviceLanguage();

  /**
   * Initialize language system
   */
  const initializeLanguage = async () => {
    try {
      // Check if this is first time user
      const firstTimeFlag = await AsyncStorage.getItem(
        STORAGE_KEYS.FIRST_TIME_USER
      );
      const isFirstTimeUser = firstTimeFlag === null;
      setIsFirstTime(isFirstTimeUser);

      // Get saved language preference
      const savedLanguage = await AsyncStorage.getItem(
        STORAGE_KEYS.LANGUAGE_PREFERENCE
      );

      let selectedLanguage: SupportedLanguage;

      if (savedLanguage && (savedLanguage === "EN" || savedLanguage === "FR")) {
        // Use saved preference
        selectedLanguage = savedLanguage as SupportedLanguage;
      } else {
        // Use smart default based on device
        selectedLanguage = convertToDbLanguage(deviceLanguage);

        // Save the smart default for non-first-time users
        if (!isFirstTimeUser) {
          await AsyncStorage.setItem(
            STORAGE_KEYS.LANGUAGE_PREFERENCE,
            selectedLanguage
          );
        }
      }

      // Update states
      setLanguage(selectedLanguage);

      // Update i18next
      const i18nLang = convertToI18nLanguage(selectedLanguage);
      if (i18n.language !== i18nLang) {
        await changeI18nLanguage(i18nLang);
      }

      // Sync with database if user is authenticated
      await syncLanguageWithDatabase(selectedLanguage);
    } catch (error) {
      console.error("Error initializing language:", error);
      // Fallback to English
      setLanguage("EN");
      await changeI18nLanguage("en");
    } finally {
      setIsInitialized(true);
    }
  };

  /**
   * Sync language preference with Supabase database
   */
  const syncLanguageWithDatabase = async (lang: SupportedLanguage) => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        // Check if profile exists
        const { data: profile } = await supabase
          .from("profiles")
          .select("language_preference")
          .eq("id", user.id)
          .single();

        if (profile) {
          // Update existing profile
          if (profile.language_preference !== lang) {
            await supabase
              .from("profiles")
              .update({ language_preference: lang })
              .eq("id", user.id);
          }
        } else {
          // Create profile if it doesn't exist
          await supabase.from("profiles").insert({
            id: user.id,
            language_preference: lang,
          });
        }
      }
    } catch (error) {
      console.warn("Failed to sync language with database:", error);
      // Don't throw - this is not critical for app functionality
    }
  };

  /**
   * Change language with source tracking
   */
  const changeLanguage = async (
    newLanguage: SupportedLanguage,
    source: "first-time" | "toggle" | "settings" = "settings"
  ) => {
    try {
      // Update local state
      setLanguage(newLanguage);

      // Update i18next
      const i18nLang = convertToI18nLanguage(newLanguage);
      await changeI18nLanguage(i18nLang);

      // Save to AsyncStorage
      await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE_PREFERENCE, newLanguage);

      // Sync with database
      await syncLanguageWithDatabase(newLanguage);

      // Analytics tracking (optional)
      if (__DEV__) {
        console.log(`Language changed to ${newLanguage} via ${source}`);
      }
    } catch (error) {
      console.error("Error changing language:", error);
      throw error;
    }
  };

  /**
   * Mark first time setup as complete
   */
  const setFirstTimeComplete = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.FIRST_TIME_USER, "false");
      setIsFirstTime(false);
    } catch (error) {
      console.error("Error setting first time complete:", error);
    }
  };

  /**
   * Get localized text helper
   */
  const getLocalizedText = (textEn: string, textFr: string): string => {
    return language === "FR" ? textFr : textEn;
  };

  /**
   * Check if language is supported
   */
  const isLanguageSupported = (languageCode: string): boolean => {
    return languageCode === "en" || languageCode === "fr";
  };

  // Initialize on mount
  useEffect(() => {
    initializeLanguage();
  }, []);

  // Listen for auth state changes to sync language
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_IN" && session?.user) {
        // Sync current language preference when user signs in
        await syncLanguageWithDatabase(language);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [language]);

  // Context value
  const contextValue: LanguageContextType = {
    // States
    language,
    i18nLanguage: i18n.language as I18nLanguage,
    isInitialized,
    isFirstTime,

    // Device info
    deviceLanguage,
    deviceLocale,

    // Methods
    changeLanguage,
    setFirstTimeComplete,

    // Translation
    t,

    // Helpers
    getLocalizedText,
    isLanguageSupported,
  };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use language context
export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
};

// Hook for database content localization
export const useLocalizedContent = () => {
  const { language, getLocalizedText } = useLanguage();

  return {
    language,
    getLocalizedText,
    localizeQuestion: (questionEn: string, questionFr: string) =>
      getLocalizedText(questionEn, questionFr),
    localizeCareer: (
      titleEn: string,
      titleFr: string,
      descEn: string,
      descFr: string
    ) => ({
      title: getLocalizedText(titleEn, titleFr),
      description: getLocalizedText(descEn, descFr),
    }),
  };
};

// Export types
export type { I18nLanguage, LanguageContextType, SupportedLanguage };
