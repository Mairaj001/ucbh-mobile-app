import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { View } from "react-native";

interface LanguageNavigationHandlerProps {
  children: React.ReactNode;
}

/**
 * Handles automatic navigation based on language setup status
 */
export const LanguageNavigationHandler: React.FC<
  LanguageNavigationHandlerProps
> = ({ children }) => {
  const { isInitialized, isFirstTime } = useLanguage();

  useEffect(() => {
    if (!isInitialized) return;

    // Navigate to language selection for first-time users
    if (isFirstTime) {
      router.replace("/language-selection");
    }
  }, [isInitialized, isFirstTime]);

  // Don't render children until language system is initialized
  if (!isInitialized) {
    return <View style={{ flex: 1, backgroundColor: "#fff" }} />; // Full screen blank while loading
  }

  return <View style={{ flex: 1, height: "100%" }}>{children}</View>;
};

export default LanguageNavigationHandler;
