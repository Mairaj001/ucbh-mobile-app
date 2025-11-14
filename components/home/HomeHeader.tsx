import { LanguageToggle } from "@/components/language/LanguageToggle";

import useAuthStore from "@/features/auth/auth";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface HomeHeaderProps {
  onProfilePress?: () => void;
}

export const HomeHeader: React.FC<HomeHeaderProps> = ({ onProfilePress }) => {
  const { user } = useAuthStore();
  const { t } = useLanguage();

  // Get time-based greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t("home.greeting.morning") || "Good morning";
    if (hour < 17) return t("home.greeting.afternoon") || "Good afternoon";
    return t("home.greeting.evening") || "Good evening";
  };

  // Get user's first name or fallback
  const getUserName = () => {
    if (!user?.username && !user?.email) return t("home.guest") || "Guest";
    if (user.username) return user.username.split(" ")[0];
    return user.email?.split("@")[0] || t("home.guest") || "Guest";
  };

  // Get user initials for avatar
  const getUserInitials = () => {
    const name = getUserName();
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <View className="px-6 pt-4 pb-6">
      {/* Top Row - Language Toggle & Profile */}
      <View className="flex-row justify-between items-center mb-6">
        <LanguageToggle />

        <TouchableOpacity
          onPress={onProfilePress}
          className="w-10 h-10 bg-primary-500 rounded-full items-center justify-center"
          activeOpacity={0.7}
        >
          <Text className="text-white font-bold text-sm">
            {getUserInitials()}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Greeting Section */}
      <View className="space-y-2">
        <Text className="text-text-light text-3xl font-bold">
          {getGreeting()}, {getUserName()}! 👋
        </Text>

        <Text className="text-text-muted text-base leading-relaxed">
          {t("home.subtitle") || "Ready to discover your ideal career path?"}
        </Text>
      </View>
    </View>
  );
};
