import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';

// Import translation resources
import en from './translations/en.json';
import fr from './translations/fr.json';

// Language configuration
export const SUPPORTED_LANGUAGES = {
  EN: 'en',
  FR: 'fr',
} as const;

export type SupportedLanguage = keyof typeof SUPPORTED_LANGUAGES;
export type I18nLanguage = typeof SUPPORTED_LANGUAGES[SupportedLanguage];

// Translation resources
const resources = {
  en: {
    translation: en,
  },
  fr: {
    translation: fr,
  },
};

// Get device locale with fallback
const getDeviceLanguage = (): I18nLanguage => {
  try {
    const deviceLocale = getLocales()[0];
    const languageCode = deviceLocale.languageCode;
    
    // Check if device language is supported
    if (languageCode === 'fr') {
      return SUPPORTED_LANGUAGES.FR;
    }
    
    // Default to English for all other languages
    return SUPPORTED_LANGUAGES.EN;
  } catch (error) {
    console.warn('Error getting device locale:', error);
    return SUPPORTED_LANGUAGES.EN;
  }
};

// Initialize i18next
const initI18n = async () => {
  const deviceLanguage = getDeviceLanguage();
  
  return i18n.use(initReactI18next).init({
    resources,
    lng: deviceLanguage,
    fallbackLng: SUPPORTED_LANGUAGES.EN,
    
    // Interpolation options
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    
    // React options
    react: {
      useSuspense: false,
    },
    
    // Debug mode (disable in production)
    debug: __DEV__,
    
    // Key separator
    keySeparator: '.',
    
    // Namespace separator
    nsSeparator: ':',
    
    // Default namespace
    defaultNS: 'translation',
    
    // Pluralization
    pluralSeparator: '_',
    contextSeparator: '_',
  });
};

// Initialize on import
initI18n().catch((error) => {
  console.error('Failed to initialize i18n:', error);
});

// Helper functions
export const getI18nLanguage = (): I18nLanguage => i18n.language as I18nLanguage;

export const changeI18nLanguage = async (language: I18nLanguage): Promise<void> => {
  try {
    await i18n.changeLanguage(language);
  } catch (error) {
    console.error('Error changing i18n language:', error);
    throw error;
  }
};

export const convertToI18nLanguage = (dbLanguage: SupportedLanguage): I18nLanguage => {
  return SUPPORTED_LANGUAGES[dbLanguage];
};

export const convertToDbLanguage = (i18nLanguage: I18nLanguage): SupportedLanguage => {
  return i18nLanguage === 'fr' ? 'FR' : 'EN';
};

export { getDeviceLanguage };
export default i18n;
