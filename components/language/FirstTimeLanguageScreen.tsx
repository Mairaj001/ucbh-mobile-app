import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { SupportedLanguage, useLanguage } from "@/lib/i18n/LanguageProvider";
import { CenteredResponsiveScreen } from "../layout/ResponsiveScreenWrapper";

interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  nativeLabel: string;
  flag: string;
}

const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: "EN",
    label: "English",
    nativeLabel: "English",
    flag: "🇨🇦",
  },
  {
    code: "FR",
    label: "French",
    nativeLabel: "Français",
    flag: "🇨🇦",
  },
];

export const FirstTimeLanguageScreen: React.FC = () => {
  const {
    deviceLanguage,
    deviceLocale,
    changeLanguage,
    setFirstTimeComplete,
    t,
  } = useLanguage();

  const [selectedLanguage, setSelectedLanguage] = useState<SupportedLanguage>(
    () => (deviceLanguage === "fr" ? "FR" : "EN")
  );

  const [isLoading, setIsLoading] = useState(false);

  const handleLanguageSelect = (language: SupportedLanguage) => {
    console.log("Selected language:", language);
    setSelectedLanguage(language);
  };

  const handleContinue = async () => {
    if (isLoading) return;

    try {
      setIsLoading(true);

      await changeLanguage(selectedLanguage, "first-time");
      await setFirstTimeComplete();

      router.replace("/(auth)/sign-in");
    } catch (error) {
      console.error("Error setting up language:", error);
      router.replace("/(auth)/sign-in");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CenteredResponsiveScreen
      backgroundColor="#F6F6F6"
      padding="medium"
      keyboardShouldPersistTaps="handled"
      maxWidth={380}
      enableAutomaticScrolling={true}
    >
      <View className="w-full justify-center py-8 min-h-screen">
        {/* Header Section */}
        <View className="items-center mb-16">
          <Text className="text-center mb-3 text-neutral-950 text-4xl font-black tracking-tight">
            {t("onboarding.welcome") || "Welcome"}
          </Text>

          <Text className="text-center text-neutral-500 text-base leading-relaxed px-6">
            {t("onboarding.subtitle") ||
              "Choose your preferred language to continue"}
          </Text>
        </View>

        {/* Device Detection Info */}
        {deviceLocale && (
          <View className="bg-amber-50 border-l-4 border-amber-400 rounded-r-xl p-4 mb-12 mx-6">
            <View className="flex-row items-center">
              <View className="w-8 h-8 bg-amber-400 rounded-full items-center justify-center mr-3">
                <Text className="text-white text-sm">📱</Text>
              </View>
              <View className="flex-1">
                <Text className="text-amber-700 font-semibold text-sm">
                  {t("onboarding.deviceLanguageDetected") ||
                    "Device language detected"}
                </Text>
                <Text className="text-amber-600 text-xs mt-0.5">
                  {deviceLocale.languageTag} ({deviceLocale.regionCode})
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Language Selection */}
        <View className="px-6 mb-12">
          <View className="space-y-3">
            {LANGUAGE_OPTIONS.map((option) => {
              const isSelected = selectedLanguage === option.code;

              return (
                <TouchableOpacity
                  key={option.code}
                  onPress={() => handleLanguageSelect(option.code)}
                  activeOpacity={0.7}
                  className="rounded-3xl overflow-hidden"
                >
                  {isSelected ? (
                    <LinearGradient
                      colors={["#FFFBEB", "#FEF3C7"]} // amber-50 → amber-100
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={{
                        borderRadius: 24,
                        padding: 24,
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderWidth: 2,
                        borderColor: "#FBBF24", // amber-400
                      }}
                    >
                      {/* Content */}
                      <View className="flex-row items-center flex-1">
                        <View className="w-14 h-14 bg-neutral-100 rounded-2xl items-center justify-center mr-5">
                          <Text className="text-3xl">{option.flag}</Text>
                        </View>
                        <View className="flex-1">
                          <Text className="font-bold text-xl text-amber-800">
                            {option.nativeLabel}
                          </Text>
                          <Text className="text-sm mt-0.5 text-amber-600">
                            {option.label}
                          </Text>
                        </View>
                      </View>

                      {/* Selection indicator */}
                      <View className="w-7 h-7 bg-amber-400 rounded-full items-center justify-center">
                        <Text className="text-white text-sm font-bold">✓</Text>
                      </View>
                    </LinearGradient>
                  ) : (
                    <View className="border border-neutral-200 bg-white rounded-3xl p-6 flex-row items-center justify-between">
                      <View className="flex-row items-center flex-1">
                        <View className="w-14 h-14 bg-neutral-100 rounded-2xl items-center justify-center mr-5">
                          <Text className="text-3xl">{option.flag}</Text>
                        </View>
                        <View className="flex-1">
                          <Text className="font-bold text-xl text-neutral-900">
                            {option.nativeLabel}
                          </Text>
                          <Text className="text-sm mt-0.5 text-neutral-400">
                            {option.label}
                          </Text>
                        </View>
                      </View>
                      <View className="w-7 h-7 border-2 border-neutral-300 rounded-full" />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Continue Button */}
        <View className="px-6 mt-auto">
          <Button
            title={t("common.continue") || "Continue"}
            onPress={handleContinue}
            isLoading={isLoading}
            variant="primary"
            size="large"
            className="w-full bg-amber-400 border-amber-400 rounded-3xl py-5"
          />

          <Text className="text-center text-neutral-400 mt-6 text-sm leading-5 px-4">
            {selectedLanguage === "FR"
              ? "Vous pourrez modifier ce choix dans les paramètres"
              : "You can change this anytime in settings"}
          </Text>
        </View>
      </View>
    </CenteredResponsiveScreen>
  );
};

export default FirstTimeLanguageScreen;
