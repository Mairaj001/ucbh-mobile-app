import { ScrollableScreen } from "@/components/layout/ScreenWrapper";
import React, { useState } from "react";
import { Alert, TouchableOpacity, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { SupportedLanguage, useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  nativeLabel: string;
  description: string;
  flag: string;
}

export const LanguageSettings: React.FC = () => {
  const { language, deviceLanguage, deviceLocale, changeLanguage, t } =
    useLanguage();
  const [selectedLanguage, setSelectedLanguage] =
    useState<SupportedLanguage>(language);
  const [isLoading, setIsLoading] = useState(false);

  const languageOptions: LanguageOption[] = [
    {
      code: "EN",
      label: "English",
      nativeLabel: "English",
      description: "English (Canada)",
      flag: "🇨🇦",
    },
    {
      code: "FR",
      label: "French",
      nativeLabel: "Français",
      description: "Français (Canada)",
      flag: "🇨🇦",
    },
  ];

  const hasChanges = selectedLanguage !== language;

  const handleLanguageSelect = (languageCode: SupportedLanguage) => {
    setSelectedLanguage(languageCode);
  };

  const handleSaveChanges = async () => {
    if (!hasChanges || isLoading) return;

    try {
      setIsLoading(true);
      await changeLanguage(selectedLanguage, "settings");

      // Show success message
      Alert.alert(
        selectedLanguage === "FR" ? "Succès" : "Success",
        selectedLanguage === "FR"
          ? "Langue mise à jour avec succès"
          : "Language updated successfully"
      );
    } catch (error) {
      console.error("Error updating language:", error);
      Alert.alert(
        selectedLanguage === "FR" ? "Erreur" : "Error",
        selectedLanguage === "FR"
          ? "Impossible de mettre à jour la langue. Veuillez réessayer."
          : "Failed to update language. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedLanguage(language);
  };

  return (
    <ScrollableScreen padding="none" showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View className="p-6 border-b border-neutral-200">
        <View className="mb-2">{t("settings.language")}</View>
        <View className="text-muted">{t("settings.languageDescription")}</View>
      </View>

      {/* Device Information */}
      {deviceLocale && (
        <View className="p-6 bg-neutral-50 border-b border-neutral-200">
          <View className="mb-2">
            {language === "FR"
              ? "Informations de l'appareil"
              : "Device Information"}
          </View>
          <View className="space-y-1">
            <View className="text-muted">
              {language === "FR" ? "Langue détectée : " : "Detected Language: "}
              <View className="font-medium">{deviceLocale.languageTag}</View>
            </View>
            <View className="text-muted">
              {language === "FR" ? "Région : " : "Region: "}
              <View className="font-medium">{deviceLocale.regionCode}</View>
            </View>
          </View>
        </View>
      )}

      {/* Language Options */}
      <View className="flex-1 p-6">
        <View className="mb-4">
          {language === "FR" ? "Langues disponibles" : "Available Languages"}
        </View>

        <View className="space-y-3">
          {languageOptions.map((option) => {
            const isSelected = selectedLanguage === option.code;
            const isCurrent = language === option.code;
            const isDeviceMatch =
              (option.code === "EN" && deviceLanguage === "en") ||
              (option.code === "FR" && deviceLanguage === "fr");

            return (
              <TouchableOpacity
                key={option.code}
                onPress={() => handleLanguageSelect(option.code)}
                className={cn(
                  "border-2 rounded-xl p-4",
                  isSelected
                    ? "border-primary-500 bg-primary-50"
                    : "border-neutral-200 bg-surface"
                )}
                activeOpacity={0.7}
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center flex-1">
                    <View className="text-2xl mr-3">{option.flag}</View>

                    <View className="flex-1">
                      <View className="flex-row items-center">
                        <View
                          className={cn(
                            "font-semibold",
                            isSelected ? "text-primary-700" : "text-text"
                          )}
                        >
                          {option.nativeLabel}
                        </View>

                        {/* Current language indicator */}
                        {isCurrent && (
                          <View className="ml-2 px-2 py-0.5 bg-success-100 rounded-full">
                            <View className="text-success-700 font-medium">
                              {language === "FR" ? "Actuel" : "Current"}
                            </View>
                          </View>
                        )}

                        {/* Device match indicator */}
                        {isDeviceMatch && (
                          <View className="ml-2 px-2 py-0.5 bg-info-100 rounded-full">
                            <View className="text-info-700 font-medium">
                              {language === "FR" ? "Appareil" : "Device"}
                            </View>
                          </View>
                        )}
                      </View>

                      <View
                        className={cn(
                          isSelected ? "text-primary-600" : "text-muted"
                        )}
                      >
                        {option.description}
                      </View>
                    </View>
                  </View>

                  {/* Selection Radio */}
                  <View
                    className={cn(
                      "w-6 h-6 rounded-full border-2",
                      isSelected
                        ? "border-primary-500 bg-primary-500"
                        : "border-neutral-300 bg-transparent"
                    )}
                  >
                    {isSelected && (
                      <View className="flex-1 items-center justify-center">
                        <View className="w-2 h-2 bg-white rounded-full" />
                      </View>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Action Buttons */}
      {hasChanges && (
        <View className="p-6 border-t border-neutral-200 bg-surface">
          <View className="flex-row space-x-3">
            <Button
              title={language === "FR" ? "Annuler" : "Cancel"}
              variant="outline"
              onPress={handleReset}
              className="flex-1"
              disabled={isLoading}
            />
            <Button
              title={language === "FR" ? "Enregistrer" : "Save Changes"}
              variant="primary"
              onPress={handleSaveChanges}
              isLoading={isLoading}
              className="flex-1"
            />
          </View>

          <View className="text-center text-muted mt-3">
            {language === "FR"
              ? "L'interface sera mise à jour immédiatement"
              : "The interface will update immediately"}
          </View>
        </View>
      )}
    </ScrollableScreen>
  );
};

export default LanguageSettings;
