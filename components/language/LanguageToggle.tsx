import React, { useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  size?: "small" | "medium" | "large";
  showDeviceIndicator?: boolean;
  className?: string;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  size = "medium",
  showDeviceIndicator = true,
  className,
}) => {
  const { language, deviceLanguage, changeLanguage, t } = useLanguage();
  const [isChanging, setIsChanging] = useState(false);

  // Check if current language matches device language
  const isDeviceMatch =
    (language === "EN" && deviceLanguage === "en") ||
    (language === "FR" && deviceLanguage === "fr");

  const handleToggle = async () => {
    if (isChanging) return;

    try {
      setIsChanging(true);
      const newLanguage = language === "EN" ? "FR" : "EN";
      await changeLanguage(newLanguage, "toggle");
    } catch (error) {
      console.error("Error toggling language:", error);
      Alert.alert(
        language === "FR" ? "Erreur" : "Error",
        language === "FR"
          ? "Impossible de changer la langue. Veuillez réessayer."
          : "Failed to change language. Please try again."
      );
    } finally {
      setIsChanging(false);
    }
  };

  // Size configurations
  const sizeConfig = {
    small: {
      container: "px-2 py-1",
      text: "text-xs",
      indicator: "w-1.5 h-1.5",
    },
    medium: {
      container: "px-3 py-1.5",
      text: "text-sm",
      indicator: "w-2 h-2",
    },
    large: {
      container: "px-4 py-2",
      text: "text-base",
      indicator: "w-2.5 h-2.5",
    },
  };

  const config = sizeConfig[size];

  return (
    <TouchableOpacity
      onPress={handleToggle}
      disabled={isChanging}
      className={cn(
        "flex-row items-center bg-surface border border-neutral-200 rounded-lg",
        config.container,
        isChanging && "opacity-50",
        className
      )}
      activeOpacity={0.7}
    >
      {/* Current Language */}
      <Text
        className={cn(
          "font-semibold",
          config.text,
          isChanging ? "text-muted" : "text-text"
        )}
      >
        {language}
      </Text>

      {/* Device Match Indicator */}
      {showDeviceIndicator && isDeviceMatch && (
        <View
          className={cn("bg-success rounded-full ml-1", config.indicator)}
        />
      )}

      {/* Loading Indicator */}
      {isChanging && (
        <View className="ml-1">
          <View
            className={cn(
              "animate-spin rounded-full border-2 border-primary-300 border-t-primary-600",
              config.indicator
            )}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};

// Compact version for headers
export const CompactLanguageToggle: React.FC<{ className?: string }> = ({
  className,
}) => {
  return (
    <LanguageToggle
      size="small"
      showDeviceIndicator={false}
      className={className}
    />
  );
};

// Full version for settings
export const FullLanguageToggle: React.FC<{ className?: string }> = ({
  className,
}) => {
  const { language, t } = useLanguage();

  return (
    <View className={cn("flex-row items-center justify-between", className)}>
      <View>
        <Text className="font-medium">{t("settings.language")}</Text>
        <Text className="text-muted">{t("settings.languageDescription")}</Text>
      </View>

      <View className="flex-row items-center">
        <Text className="text-muted mr-2">
          {language === "EN" ? "English" : "Français"}
        </Text>
        <LanguageToggle size="medium" />
      </View>
    </View>
  );
};

export default LanguageToggle;
